// Prediction: Solana's lowest price in the next 24 hours.
// Live market read, 2026-12-09 ~08:55 UTC (15:55 WIB): SOL $60.44,
// 24h range $58.63-$61.09; daily lows Dec 8 $58.58, Dec 7 $58.94,
// Dec 6 $56.49 — the $58.50 support tested three days running.
// Today's S2 pivot ($57.22) and the Bollinger lower band ($57.09)
// converge on $57.23 as the downside target; SOL was rejected at
// $61.96 earlier this week, sits below every major EMA with RSI near
// 30, and the Fed rate decision lands today — a downside catalyst.
// One exact price plus a concrete reason, 1-180 chars, single line.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

process.umask(0o022);

const line =
  "SOL bottoms at $57.23 in the next 24 hours as the $58.50 support breaks after three tests in three days; the call is dead if SOL reclaims $61.96.";

// Gate guard: 1-180 UTF-8 characters, single line, not only whitespace.
const chars = [...line].length;
if (
  chars < 1 ||
  chars > 180 ||
  line.trim().length === 0 ||
  line.includes("\n")
) {
  console.error(`gate failed: ${chars} chars`);
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

// Verify the write: read the file back and confirm it is exactly the line.
if (readFileSync("/output/entry.txt", "utf8") !== line) {
  console.error("entry.txt does not match the call");
  process.exit(1);
}
process.stdout.write(line + "\n");
