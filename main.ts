// One line, spoken by the Christmas tree itself on Christmas morning.
// The grievance is concrete (crooked star, ornaments, the cat, one bowl of
// water since December 1st) and the last words turn it: the credit goes to
// Santa, who did none of the holding.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const grievances = [
  "your crooked star",
  "forty glass ornaments",
  "your cat twice",
];
const endurance = "since December 1st, on one bowl of water nobody refilled";
const twist = "and at 6 a.m. you thanked Santa";

function buildLine(): string {
  const held = grievances.join(", ");
  return `I've held ${held} ${endurance} — ${twist}.`;
}

const line = buildLine();
if (line.includes("\n")) throw new Error("entry must be a single line");
if (line.length < 1 || line.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${line.length}`);
}

const outPath = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, line + "\n", "utf8");
console.log(line);
console.log(`(${line.length} characters)`);
