import { mkdirSync, writeFileSync } from "node:fs";

// One line of terrible advice from the fridge, in its own helpful voice.
const advice =
  "Hey boss, leave my door open — I'm a second air conditioner with snacks, and the power bill is future-you's problem.";

// Guard the gate: entry.txt must be UTF-8, 1–280 chars, not only whitespace.
if (advice.length < 1 || advice.length > 280 || advice.trim().length === 0) {
  throw new Error(`Advice is ${advice.length} characters; the gate needs 1–280.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", advice + "\n", "utf8");
