"""
One-command backend test runner with coverage summary.
Targets actual production modules in Backend/app and Backend/models_v1.
"""

from __future__ import annotations

import importlib.util
import subprocess
import sys
from pathlib import Path

BACKEND_DIR = Path(__file__).resolve().parents[1]


def main() -> int:
    has_cov = importlib.util.find_spec("pytest_cov") is not None
    cmd = [sys.executable, "-m", "pytest"]
    if has_cov:
        cmd.extend([
            "--cov=app",
            "--cov=models_v1",
            "--cov-report=term-missing",
            "--cov-fail-under=60",
        ])
    else:
        print(
            "[run_tests] WARNING: pytest-cov is not installed in this environment. "
            "Running pytest without coverage enforcement."
        )
    return subprocess.call(cmd, cwd=str(BACKEND_DIR))


if __name__ == "__main__":
    raise SystemExit(main())
