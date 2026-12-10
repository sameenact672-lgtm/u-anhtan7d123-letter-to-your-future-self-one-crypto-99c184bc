import { mkdirSync, writeFileSync } from "node:fs";

const futureSelfLetter =
  "Dear future me, remember that 2 a.m. FOMO buy: it cost a month's rent, but taught us never to chase green candles—and that patience, not panic, is what finally paid.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", futureSelfLetter + "\n", "utf8");
console.log(futureSelfLetter);
