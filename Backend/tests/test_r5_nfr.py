"""
Deterministic tests for R5 & NFR infrastructure:
- Performance benchmark statistics & target evaluation
- .env.example placeholder hygiene (no committed secrets)
- docker-compose.yml health checks & safe defaults
- Speech privacy-by-default & audio interaction gating
- Accessibility CSS rules (reduced-motion, focus-visible, skip link)
"""

from pathlib import Path
import importlib.util
import sys

REPO_ROOT = Path(__file__).resolve().parents[2]
BACKEND_DIR = REPO_ROOT / "Backend"
FRONTEND_DIR = REPO_ROOT / "Frontend"


def _load_benchmark_module():
    path = BACKEND_DIR / "scripts" / "benchmark_inference.py"
    spec = importlib.util.spec_from_file_location("benchmark_inference", path)
    assert spec and spec.loader
    mod = importlib.util.module_from_spec(spec)
    sys.modules["benchmark_inference"] = mod
    spec.loader.exec_module(mod)
    return mod


def test_benchmark_percentiles_and_targets_pass():
    mod = _load_benchmark_module()
    assert mod.percentile([], 50) is None
    assert mod.percentile([0.1, 0.2, 0.3, 0.4, 0.5], 50) == 0.3
    assert abs(mod.percentile([0.1, 0.2, 0.3, 0.4, 0.5], 95) - 0.48) < 1e-9

    latencies = [0.05] * 100
    summary = mod.summarize_latencies(latencies, wall_time_s=5.0, failures=0, sample_count=100)
    assert summary["succeeded"] == 100
    assert summary["failures"] == 0
    assert summary["p50_s"] == 0.05
    assert summary["p95_s"] == 0.05
    assert summary["batch_100_effective_s"] == 5.0
    assert summary["targets"]["single_pass"] is True
    assert summary["targets"]["batch_100_pass"] is True


def test_benchmark_targets_fail_on_slow_or_failed_runs():
    mod = _load_benchmark_module()
    slow = mod.summarize_latencies([2.5] * 10, wall_time_s=25.0, failures=0, sample_count=10)
    assert slow["targets"]["single_pass"] is False
    assert slow["targets"]["batch_100_pass"] is False

    flaky = mod.summarize_latencies([0.05] * 9, wall_time_s=1.0, failures=1, sample_count=10)
    assert flaky["targets"]["single_pass"] is False
    assert flaky["targets"]["batch_100_pass"] is False


def test_env_example_contains_placeholders_only():
    env_example = REPO_ROOT / ".env.example"
    assert env_example.exists(), ".env.example must exist at repository root"
    content = env_example.read_text(encoding="utf-8")
    assert "JWT_SECRET_KEY=replace_with_" in content
    assert "DATABASE_URL=" in content
    assert "NEXT_PUBLIC_API_URL=" in content
    # Ensure no hardcoded Google OAuth app credentials or real secret tokens leaked
    assert "apps.googleusercontent.com" not in content
    assert "quresight_super_secret" not in content


def test_docker_compose_has_healthchecks_and_service_healthy():
    compose = (REPO_ROOT / "docker-compose.yml").read_text(encoding="utf-8")
    assert "healthcheck:" in compose
    assert "service_healthy" in compose
    assert "http://127.0.0.1:8000/health" in compose
    assert "quresight_super_secret_development_jwt_key" not in compose


def test_speech_privacy_and_locales():
    speech_ts = (FRONTEND_DIR / "src" / "lib" / "speech.ts").read_text(encoding="utf-8")
    assert "getSpeechLocale" in speech_ts
    assert "getNonSensitiveStatusKey" in speech_ts
    assert "speechSynthesis" in speech_ts

    voice_ctrl = (FRONTEND_DIR / "src" / "components" / "common" / "VoiceAlertControl.tsx").read_text(
        encoding="utf-8"
    )
    # Sensitive readout must be opt-in (starts false)
    assert "useState(false)" in voice_ctrl
    assert "includeSensitive" in voice_ctrl
    assert 'aria-live="polite"' in voice_ctrl
    assert "voice-fallback-notice" in voice_ctrl


def test_sound_prevents_autoplay_before_interaction():
    sound_ts = (FRONTEND_DIR / "src" / "lib" / "sound.ts").read_text(encoding="utf-8")
    assert "userHasInteracted" in sound_ts
    assert "prefers-reduced-motion: reduce" in sound_ts
    assert "playHighPriorityAlertCue" in sound_ts
    assert "setAudioVolume" in sound_ts


def test_accessibility_css_rules_present():
    css = (FRONTEND_DIR / "src" / "app" / "globals.css").read_text(encoding="utf-8")
    assert "prefers-reduced-motion: reduce" in css
    assert ":focus-visible" in css
    assert ".skip-to-content" in css
    assert "overflow-x: clip" in css
