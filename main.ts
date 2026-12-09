import { mkdirSync, writeFileSync } from "node:fs";

// Describe Your Cat in One Line — retry version.
// Keeps the exact look and the full nightly loop, adds "only" to sharpen
// the left-sock specificity, and ends on the owner's verdict in two words
// instead of explaining the joke: the wet evidence is her bed.
const entry =
  "Pepper, black except one white toe, drags only my left sock to her water bowl nightly, guards it till I fish it out, then sleeps on the wet evidence.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
