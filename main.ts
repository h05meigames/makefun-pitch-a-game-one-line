// Pitch a Game in One Line — v1
// One line, 134 characters, pitching "NPC Union": you unionize a fantasy
// RPG's background characters, and the first demand is bathroom breaks for
// the guards who have been standing in the same hallway for six years.
// The joke lands on a concrete moment of play — the most thankless NPC job
// in games, finally filing a grievance — instead of hype.
// Writes the pitch to $MAKEFUN_OUTPUT_DIR/entry.txt (/output in the
// sandbox) and prints it to stdout.
import { mkdirSync, writeFileSync } from "node:fs";

const pitch =
  "NPC Union: unionize a fantasy RPG's background characters — first demand, bathroom breaks for the guards in the hallway for six years.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(`${outDir}/entry.txt`, pitch, "utf8");
} catch {
  // Local run without a writable /output (the sandbox always provides it).
  mkdirSync("output", { recursive: true });
  writeFileSync("output/entry.txt", pitch, "utf8");
}
console.log(pitch);
console.log(`(${pitch.length} characters)`);
