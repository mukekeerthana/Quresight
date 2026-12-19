"""
Reproducible Inference Performance Benchmark for QureSight.

Measures actual prediction latency and batch throughput on the real backend
or model pipeline path. Never hard-codes or fabricates passing numbers.

Targets:
  - Single-patient latency: < 2.0s (p95)
  - Batch of 100 patients: < 30.0s total wall time

Usage:
  # Direct pipeline mode (uses real models_v1 pipelines)
  python Backend/scripts/benchmark_inference.py --mode pipeline --samples 100 --warmup 3

  # Live HTTP API mode (exercises FastAPI /inference/breast-cancer)
  python Backend/scripts/benchmark_inference.py --mode http --base-url http://localhost:8000 --samples 100 --concurrency 4
"""

from __future__ import annotations

import argparse
import concurrent.futures
import importlib.util
import json
import math
import os
import platform
import sys
import time
from pathlib import Path
from typing import Any, Callable, Dict, List, Optional, Tuple

BACKEND_DIR = Path(__file__).resolve().parents[1]
if str(BACKEND_DIR) not in sys.path:
    sys.path.insert(0, str(BACKEND_DIR))

TARGET_SINGLE_LATENCY_S = 2.0
TARGET_BATCH_100_WALL_S = 30.0

SAMPLE_PAYLOAD: Dict[str, Any] = {
    "model_name": "cx_01",
    "biomarkers": {
        "radius_mean": 12.20,
        "texture_mean": 17.39,
        "perimeter_mean": 78.18,
        "area_mean": 458.70,
        "smoothness_mean": 0.0908,
        "compactness_mean": 0.0645,
        "concavity_mean": 0.0371,
        "concave_points_mean": 0.0234,
    },
}


def percentile(values: List[float], pct: float) -> Optional[float]:
    """Compute linear-interpolated percentile without external dependencies."""
    if not values:
        return None
    if pct <= 0:
        return min(values)
    if pct >= 100:
        return max(values)
    ordered = sorted(values)
    k = (len(ordered) - 1) * (pct / 100.0)
    f = math.floor(k)
    c = math.ceil(k)
    if f == c:
        return ordered[int(k)]
    return ordered[f] + (ordered[c] - ordered[f]) * (k - f)


def summarize_latencies(
    latencies_s: List[float],
    wall_time_s: float,
    failures: int,
    sample_count: int,
    batch_size: int = 100,
) -> Dict[str, Any]:
    """Summarize measured latencies and evaluate acceptance targets."""
    p50 = percentile(latencies_s, 50.0)
    p95 = percentile(latencies_s, 95.0)
    p99 = percentile(latencies_s, 99.0)
    mean_s = (sum(latencies_s) / len(latencies_s)) if latencies_s else None

    projected_batch_100_s: Optional[float] = None
    if sample_count > 0 and failures < sample_count:
        throughput = len(latencies_s) / max(wall_time_s, 1e-9)
        projected_batch_100_s = batch_size / max(throughput, 1e-9)

    single_pass = (
        p95 is not None
        and failures == 0
        and p95 < TARGET_SINGLE_LATENCY_S
    )
    batch_pass = (
        projected_batch_100_s is not None
        and failures == 0
        and projected_batch_100_s < TARGET_BATCH_100_WALL_S
    )

    return {
        "sample_count": sample_count,
        "succeeded": len(latencies_s),
        "failures": failures,
        "wall_time_s": round(wall_time_s, 4),
        "min_s": round(min(latencies_s), 4) if latencies_s else None,
        "max_s": round(max(latencies_s), 4) if latencies_s else None,
        "mean_s": round(mean_s, 4) if mean_s is not None else None,
        "p50_s": round(p50, 4) if p50 is not None else None,
        "p95_s": round(p95, 4) if p95 is not None else None,
        "p99_s": round(p99, 4) if p99 is not None else None,
        "throughput_per_s": (
            round(len(latencies_s) / max(wall_time_s, 1e-9), 2)
            if latencies_s
            else 0.0
        ),
        "batch_100_effective_s": (
            round(projected_batch_100_s, 4)
            if projected_batch_100_s is not None
            else None
        ),
        "targets": {
            "single_latency_p95_lt_s": TARGET_SINGLE_LATENCY_S,
            "batch_100_lt_s": TARGET_BATCH_100_WALL_S,
            "single_pass": single_pass,
            "batch_100_pass": batch_pass,
        },
    }


def collect_environment() -> Dict[str, Any]:
    packages = ["fastapi", "uvicorn", "sklearn", "xgboost", "pennylane", "torch", "numpy", "pandas", "joblib", "httpx"]
    installed = {pkg: (importlib.util.find_spec(pkg) is not None) for pkg in packages}
    return {
        "os": platform.platform(),
        "python": platform.python_version(),
        "machine": platform.machine(),
        "cpu_count": os.cpu_count(),
        "packages": installed,
    }


def _get_memory_mb() -> Optional[float]:
    try:
        import resource  # POSIX only

        rss = resource.getrusage(resource.RUSAGE_SELF).ru_maxrss
        # Linux reports KB, macOS reports bytes
        return round(rss / 1024.0 if sys.platform.startswith("linux") else rss / (1024.0 * 1024.0), 2)
    except Exception:
        pass
    try:
        import psutil  # type: ignore

        return round(psutil.Process().memory_info().rss / (1024.0 * 1024.0), 2)
    except Exception:
        return None


def _run_benchmark_loop(
    invoke_fn: Callable[[int], Any],
    samples: int,
    warmup: int,
    concurrency: int,
) -> Tuple[List[float], List[float], float, int, List[str]]:
    warmup_latencies: List[float] = []
    for i in range(warmup):
        t0 = time.perf_counter()
        invoke_fn(i)
        warmup_latencies.append(round(time.perf_counter() - t0, 4))

    latencies: List[float] = []
    errors: List[str] = []
    failures = 0

    wall_start = time.perf_counter()
    if concurrency <= 1:
        for i in range(samples):
            t0 = time.perf_counter()
            try:
                invoke_fn(i)
                latencies.append(time.perf_counter() - t0)
            except Exception as exc:
                failures += 1
                if len(errors) < 5:
                    errors.append(str(exc))
    else:
        with concurrent.futures.ThreadPoolExecutor(max_workers=concurrency) as pool:
            futs = []
            for i in range(samples):
                def _call(idx: int) -> float:
                    t0 = time.perf_counter()
                    invoke_fn(idx)
                    return time.perf_counter() - t0
                futs.append(pool.submit(_call, i))

            for fut in concurrent.futures.as_completed(futs):
                try:
                    latencies.append(fut.result())
                except Exception as exc:
                    failures += 1
                    if len(errors) < 5:
                        errors.append(str(exc))

    wall_time = time.perf_counter() - wall_start
    return warmup_latencies, latencies, wall_time, failures, errors


def build_pipeline_invoker(model_name: str) -> Callable[[int], Any]:
    if model_name == "transfinite_1":
        from models_v1.transfinite_1_pipeline import transfinite_1_pipeline

        return lambda _: transfinite_1_pipeline.predict(SAMPLE_PAYLOAD["biomarkers"])
    from models_v1.cx_01_pipeline import cx_01_pipeline

    return lambda _: cx_01_pipeline.predict(SAMPLE_PAYLOAD["biomarkers"])


def build_http_invoker(base_url: str, endpoint: str, model_name: str, timeout_s: float) -> Callable[[int], Any]:
    import httpx

    url = f"{base_url.rstrip('/')}/{endpoint.lstrip('/')}"
    payload = dict(SAMPLE_PAYLOAD)
    payload["model_name"] = model_name
    client = httpx.Client(timeout=timeout_s)

    def _invoke(_: int) -> Any:
        resp = client.post(url, json=payload)
        resp.raise_for_status()
        return resp.json()

    return _invoke


def main() -> int:
    parser = argparse.ArgumentParser(description="Measure QureSight real inference latency & throughput.")
    parser.add_argument("--mode", choices=["pipeline", "http"], default="pipeline")
    parser.add_argument("--model", choices=["cx_01", "transfinite_1"], default="cx_01")
    parser.add_argument("--base-url", default="http://localhost:8000")
    parser.add_argument("--endpoint", default="/inference/breast-cancer")
    parser.add_argument("--samples", type=int, default=100)
    parser.add_argument("--warmup", type=int, default=3)
    parser.add_argument("--concurrency", type=int, default=1)
    parser.add_argument("--timeout", type=float, default=10.0)
    parser.add_argument("--output", default="", help="Optional JSON file path to save report.")
    args = parser.parse_args()

    env = collect_environment()
    report: Dict[str, Any] = {
        "mode": args.mode,
        "model": args.model,
        "concurrency": args.concurrency,
        "warmup_runs": args.warmup,
        "environment": env,
        "memory_mb_before": _get_memory_mb(),
    }

    try:
        if args.mode == "pipeline":
            invoker = build_pipeline_invoker(args.model)
        else:
            invoker = build_http_invoker(args.base_url, args.endpoint, args.model, args.timeout)

        warmup_lat, latencies, wall_s, failures, errors = _run_benchmark_loop(
            invoker, samples=args.samples, warmup=args.warmup, concurrency=args.concurrency
        )
        summary = summarize_latencies(latencies, wall_s, failures, args.samples, batch_size=100)
        report["status"] = "completed"
        report["warmup_latencies_s"] = warmup_lat
        report["summary"] = summary
        report["errors_sample"] = errors
        report["memory_mb_after"] = _get_memory_mb()
        exit_code = 0 if (summary["targets"]["single_pass"] and summary["targets"]["batch_100_pass"]) else 1
    except Exception as exc:
        report["status"] = "blocked"
        report["error"] = f"{type(exc).__name__}: {exc}"
        report["memory_mb_after"] = _get_memory_mb()
        exit_code = 2

    rendered = json.dumps(report, indent=2)
    print(rendered)
    if args.output:
        Path(args.output).write_text(rendered, encoding="utf-8")
    return exit_code


if __name__ == "__main__":
    raise SystemExit(main())
