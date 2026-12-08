// One-Shot TypeScript Prompt Formula — make.fun entry.
// Writes the reusable prompt formula to /output/entry.txt (1-1000 chars).
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `You are a senior TypeScript engineer. Build {APP} — {ONE_LINE_PURPOSE} for {USERS} — in TypeScript strict mode with {STACK}.

Rules: (1) Types: no \`any\`, \`as\`, \`@ts-ignore\`, or non-null assertions. Model every value with exact types, discriminated unions, and branded IDs; validate unknown input at the boundary. (2) Errors: every fallible call returns Result<T, E> or throws a typed error; loading, empty, and error states are all rendered — never a blank screen or a silent catch. (3) Structure: pure functions, no shared mutable state, no dead code, no TODOs. (4) Tests: a unit test for every pure function and edge case, one integration test per user flow.

Ship gate — non-negotiable: \`tsc --noEmit\`, \`eslint\`, \`npm test\`, and \`npm run build\` must all pass with zero warnings. Verify before you stop: run the gate, fix every failure, rerun until green, then show the passing output and how to run the app. If any gate fails, the app is NOT shipped. Deliver working {APP} only.`;

if (ENTRY.length < 1 || ENTRY.length > 1000 || ENTRY.trim().length === 0) {
  throw new Error(`entry out of gate: ${ENTRY.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${ENTRY.length} chars)`);
