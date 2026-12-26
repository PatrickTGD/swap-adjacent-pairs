import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";

// Swap the characters at positions 1 and 2, 3 and 4, and so on, on
// every line. A character is a Unicode code point, so spreading a
// line into an array keeps characters past U+FFFF whole.
function swapLine(line: string): string {
  const chars = [...line];
  for (let i = 0; i + 1 < chars.length; i += 2) {
    const first = chars[i];
    chars[i] = chars[i + 1];
    chars[i + 1] = first;
  }
  return chars.join("");
}

function main(): void {
  const inputName = readdirSync("/input").find((name) => name.endsWith(".in"));
  if (!inputName) {
    throw new Error("no input file in /input");
  }
  const text = readFileSync("/input/" + inputName, "utf-8");
  const lines = text.split("\n");
  // Every text ends with a line feed, so the split leaves one empty
  // tail piece that is not a line of its own.
  if (lines[lines.length - 1] === "") {
    lines.pop();
  }
  const answer = lines.map(swapLine).join("\n") + "\n";
  mkdirSync("/output", { recursive: true });
  const outputName = inputName.replace(/\.in$/, ".out");
  writeFileSync("/output/" + outputName, answer, "utf-8");
}

main();
