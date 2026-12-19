import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const translationsPath = path.resolve(__dirname, "../src/lib/i18n/translations.ts");
const source = fs.readFileSync(translationsPath, "utf8");

function extractDictKeys(src, lang) {
  const startMarker = new RegExp(`\\n  ${lang}: \\{`);
  const startMatch = src.match(startMarker);
  if (!startMatch) {
    throw new Error(`Could not locate '${lang}' dictionary in translations.ts`);
  }
  const rest = src.slice(startMatch.index);
  const endIdx = rest.search(/\n  \},/);
  if (endIdx === -1) {
    throw new Error(`Could not locate end of '${lang}' dictionary in translations.ts`);
  }
  const block = rest.slice(0, endIdx);
  const entryRegex = /^\s*"([^"]+)":\s*"([^"]*)",?/gm;
  const map = new Map();
  let match;
  while ((match = entryRegex.exec(block)) !== null) {
    map.set(match[1], match[2]);
  }
  return map;
}

const te = extractDictKeys(source, "te");
const hi = extractDictKeys(source, "hi");
const allKeys = Array.from(new Set([...te.keys(), ...hi.keys()]));

const missingTe = allKeys.filter((k) => !te.has(k));
const missingHi = allKeys.filter((k) => !hi.has(k));
const emptyTe = Array.from(te.entries()).filter(([, v]) => !v.trim()).map(([k]) => k);
const emptyHi = Array.from(hi.entries()).filter(([, v]) => !v.trim()).map(([k]) => k);

const requiredR5Keys = [
  "Quick Start Guide",
  "Replay Guide",
  "Skip",
  "Next",
  "Back",
  "Start Screening",
  "Voice Status Readout",
  "Speak Status",
  "Stop Speech",
  "Mute Audio",
  "Unmute Audio",
  "Audio Volume",
  "Skip to main content",
  "Switch language",
  "SUCCESS",
  "WARNING",
  "ERROR",
  "INFO",
  "CRITICAL",
];

const missingRequiredTe = requiredR5Keys.filter((k) => !te.has(k));
const missingRequiredHi = requiredR5Keys.filter((k) => !hi.has(k));

const summary = {
  totalKeys: allKeys.length,
  teCount: te.size,
  hiCount: hi.size,
  missingTe,
  missingHi,
  emptyTe,
  emptyHi,
  missingRequiredTe,
  missingRequiredHi,
};

console.log(JSON.stringify(summary, null, 2));

if (
  missingTe.length ||
  missingHi.length ||
  emptyTe.length ||
  emptyHi.length ||
  missingRequiredTe.length ||
  missingRequiredHi.length
) {
  process.exit(1);
}
console.log("Translation parity check PASSED.");
