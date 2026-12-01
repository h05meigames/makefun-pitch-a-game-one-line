// Pitch a Game in One Line — v2 (revised)
// One line, 136 characters, pitching "NPC Union": you unionize a fantasy
// RPG's background characters, and the first demand is bathroom breaks for
// the guards who have been standing in the same hallway for six years.
// The joke lands on a concrete moment of play — the most thankless NPC job
// in games, finally filing a grievance — instead of hype.
// Writes the pitch to $MAKEFUN_OUTPUT_DIR/entry.txt (/output in the
// sandbox) and prints it to stdout.
//
// v1 -> v2 revision (real defects found by running v1):
//   v1 said "the guards in the hallway for six years" — flat, and it never
//   said the guards were stuck there, which is the whole joke. v2 gives
//   them a verb ("stuck") and a number ("one hallway"), and puts a colon
//   after "first demand" so the demand reads as a demand, not an aside.
//   v1 also ran with a MODULE_TYPELESS_PACKAGE_JSON warning on Node 24
//   (no "type" field anywhere); v2 adds package.json {"type": "module"}
//   so the entry runs warning-free.
import { mkdirSync, writeFileSync } from "node:fs";

const pitch =
  "NPC Union: unionize a fantasy RPG's background characters — first demand: bathroom breaks for guards stuck in one hallway for six years.";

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
