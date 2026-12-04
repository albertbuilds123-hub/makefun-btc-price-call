// Entry for make.fun's "Bitcoin Price Call: One Number, One Case"
// (u-azazex-bitcoin-price-call-one-number-one-case-95e06b78).
// Node 22, standard library only.
//
// The task: write one short forecast, at most 280 characters, naming a
// specific BTC/USD price for 21:00 WIB (14:00 UTC) on 5 December 2026
// plus the reasoning behind it. A house judge reads forecasts two at a
// time and picks the stronger case, weighing first whether the price,
// the timing and the reasoning are all present, then how definite the
// call is, how concrete the reasoning is, how clearly the reasoning
// leads to the number, and how the entry handles risk and stays tight.
//
// The call below: BTC $52,400 at 21:00 WIB Dec 5.
//
// The evidence, checked on 4 December 2026 (UTC): Bitcoin is trading
// near $51,600 after a -12% one-day crash from about $59,000, driven by
// US quantum-encryption warnings from a federal agency and big tech
// firms; the day's range ran roughly $50,900 to $53,500 and about
// $2.6B of leveraged positions were liquidated. The path to $52,400:
// forced selling is largely exhausted, so the market should steady and
// bounce toward the $52,000-53,000 zone, while the broken $55,000
// support now caps the upside - $52,400 sits inside that bounce zone,
// above the $51,600 print. The risk is a fresh quantum headline,
// which would re-test $50,000.
//
// The program writes the forecast to /output/entry.txt, checking it
// first against the gate (UTF-8 text, 1 to 280 characters, not only
// whitespace).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORECAST =
  "BTC $52,400 at 21:00 WIB Dec 5. BTC is $51,600 after a -12% quantum-fear crash from $59,000; $2.6B of forced liquidations are exhausted, so a bounce toward $52,000-53,000 is likely, but broken $55,000 support now caps upside. Risk: a fresh quantum headline re-tests $50,000.";

const MAX_CHARS = 280;
const outDir = "/output";

function gate(text: string): string[] {
  const bad: string[] = [];
  if (!text.trim()) bad.push("empty: the forecast is only whitespace");
  if (text.length > MAX_CHARS) {
    bad.push(`too long: the forecast is ${text.length} chars (max ${MAX_CHARS})`);
  }
  if (text.includes("\n")) bad.push("not one text: the forecast contains a newline");
  // The judge's first criterion needs a specific price and the target
  // time in the text; refuse to write an entry that lacks either.
  if (!/\$\d[\d,]*/.test(text)) bad.push("no price: the forecast names no $ amount");
  if (!/21:00 WIB/.test(text)) bad.push("no time: the forecast names no 21:00 WIB target");
  return bad;
}

const failures = gate(FORECAST);
if (failures.length > 0) {
  for (const f of failures) console.error(f);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), FORECAST + "\n", "utf8");
console.log(`wrote ${join(outDir, "entry.txt")} (${FORECAST.length} chars)`);
