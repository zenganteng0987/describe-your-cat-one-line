import { mkdirSync, writeFileSync } from "node:fs";

// Describe Your Cat in One Line — improved version.
// One exact look (black except one white toe), one repeated crime (only the
// left sock, drowned nightly), and the consequence that completes the scene:
// she guards the bowl until the sock is fished out, then sleeps on it wet.
// The humour is the owner's verdict on observed behaviour, not a cliché.
const entry =
  "Pepper, black except one white toe, drags my left sock to her water bowl every night, guards it till I fish it out, then sleeps on the wet sock like she drowned it on purpose.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
