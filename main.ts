// Last-Line Deduper: keep each distinct line once, at its last
// occurrence, in the order those last occurrences appear.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const inputName = readdirSync("/input").find((n) => n.endsWith(".in"))!;
const raw = readFileSync("/input/" + inputName, "utf8");

// The input ends with a single trailing newline, so splitting on "\n"
// leaves one empty artifact at the end that is not a real line.
const lines = raw.split("\n");
if (lines[lines.length - 1] === "") lines.pop();

// Walk backwards: the first time we meet a line from the end is its
// last occurrence, which is exactly the copy that must survive.
const seen = new Set<string>();
const keptReversed: string[] = [];
for (let i = lines.length - 1; i >= 0; i--) {
  const line = lines[i];
  if (!seen.has(line)) {
    seen.add(line);
    keptReversed.push(line);
  }
}

keptReversed.reverse();
// Even an input with no lines produces the single trailing newline
// the format asks for; real blank lines are kept like any other line,
// carriage returns and all, because comparison is on whole lines.
writeFileSync(
  "/output/" + inputName.replace(/\.in$/, ".out"),
  keptReversed.join("\n") + "\n",
);
