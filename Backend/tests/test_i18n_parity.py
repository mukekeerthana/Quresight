"""
Automated parity & script validation for QureSight EN/TE/HI translations.
Reads Frontend/src/lib/i18n/translations.ts directly (single source of truth).
"""

from pathlib import Path
import re

REPO_ROOT = Path(__file__).resolve().parents[2]
TRANSLATIONS_FILE = REPO_ROOT / "Frontend" / "src" / "lib" / "i18n" / "translations.ts"

REQUIRED_R5_KEYS = [
    # Onboarding
    "Quick Start Guide",
    "Replay Guide",
    "Skip",
    "Next",
    "Back",
    "Step",
    "of",
    "Choose Your Language",
    "Open a Screening Studio",
    "Enter or Upload Lab Data",
    "Review Risk & Alerts",
    "Listen Safely & Export",
    "Start Screening",
    "Close guide",
    # Severity & alerts
    "SUCCESS",
    "WARNING",
    "ERROR",
    "INFO",
    "QUANTUM",
    "HIGH",
    "MODERATE",
    "LOW",
    "CRITICAL",
    "Dismiss alert",
    # Voice controls
    "Voice Status Readout",
    "Speak Status",
    "Stop Speech",
    "Mute Audio",
    "Unmute Audio",
    "Audio Volume",
    "Audio Cue",
    "Include clinical details (patient-sensitive)",
    "By default, only a non-sensitive severity status is spoken. Patient names and lab values are never read aloud automatically.",
    "Speech playback is not supported in this browser. Showing text announcement instead.",
    "Requested voice is unavailable on this device. Falling back to available voice or text announcement.",
    "Screening complete. Please review the result on screen.",
    # Accessibility
    "Skip to main content",
    "Toggle navigation sidebar",
    "Switch language",
]


def _extract_dict(source: str, lang: str) -> dict[str, str]:
    marker = re.search(rf"\n  {lang}: \{{", source)
    assert marker is not None, f"Missing '{lang}' block in translations.ts"
    rest = source[marker.start() :]
    end_match = re.search(r"\n  \},", rest)
    assert end_match is not None, f"Missing closing brace for '{lang}' block"
    block = rest[: end_match.start()]
    pairs = re.findall(r'^\s*"([^"]+)":\s*"([^"]*)",?', block, flags=re.MULTILINE)
    return {k: v for k, v in pairs}


def test_translation_keys_parity_and_non_empty():
    source = TRANSLATIONS_FILE.read_text(encoding="utf-8")
    te = _extract_dict(source, "te")
    hi = _extract_dict(source, "hi")

    assert len(te) >= 100, f"Expected substantial Telugu catalog, got {len(te)}"
    assert len(hi) >= 100, f"Expected substantial Hindi catalog, got {len(hi)}"

    all_keys = set(te.keys()) | set(hi.keys())
    missing_te = sorted(all_keys - set(te.keys()))
    missing_hi = sorted(all_keys - set(hi.keys()))
    assert not missing_te, f"Keys missing in Telugu (te): {missing_te}"
    assert not missing_hi, f"Keys missing in Hindi (hi): {missing_hi}"

    empty_te = sorted(k for k, v in te.items() if not v.strip())
    empty_hi = sorted(k for k, v in hi.items() if not v.strip())
    assert not empty_te, f"Empty Telugu translations: {empty_te}"
    assert not empty_hi, f"Empty Hindi translations: {empty_hi}"


def test_required_r5_keys_present_with_native_scripts():
    source = TRANSLATIONS_FILE.read_text(encoding="utf-8")
    te = _extract_dict(source, "te")
    hi = _extract_dict(source, "hi")

    telugu_re = re.compile(r"[\u0C00-\u0C7F]")
    devanagari_re = re.compile(r"[\u0900-\u097F]")

    for key in REQUIRED_R5_KEYS:
        assert key in te, f"Required R5 key missing in Telugu: {key}"
        assert key in hi, f"Required R5 key missing in Hindi: {key}"
        assert telugu_re.search(te[key]), f"Telugu value for '{key}' lacks Telugu script: {te[key]}"
        assert devanagari_re.search(hi[key]), f"Hindi value for '{key}' lacks Devanagari script: {hi[key]}"
