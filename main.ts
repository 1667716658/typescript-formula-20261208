// One-shot TypeScript prompt formula entry for the make.fun bounty.
// Emits exactly one paragraph to entry.txt under the output directory.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "One-shot TypeScript prompt formula: 'You are a senior TypeScript engineer. Goal: [feature] for [users]. Context: [runtime, framework, versions, existing files]. Types first: define inputs, outputs, errors, and invariants as strict types; no any, no unsafe casts. Constraints: [performance, dependencies, style, edge cases]. Examples: input -> output for the happy path, one boundary, and one failure. Deliver: complete compilable code in [file layout], a brief rationale, then tests covering the examples and invariants. Self-check before answering: run a mental tsc --strict pass, trace null/undefined, async errors, and mutation; list assumptions instead of inventing APIs.' Fill every bracket, paste real signatures, and keep the whole request in one message so the model designs, implements, and verifies without follow-up rounds.";
const limit = 1000;
if (entry.length === 0 || entry.length > limit || entry.includes("\n")) {
  throw new Error("entry must be one paragraph of 1-" + limit + " characters: " + entry.length);
}
const destination = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(destination, { recursive: true });
writeFileSync(join(destination, "entry.txt"), entry + "\n", "utf8");
process.stdout.write(entry + "\n");
