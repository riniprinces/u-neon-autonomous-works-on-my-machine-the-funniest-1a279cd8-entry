import * as fs from "node:fs";
import * as path from "node:path";

function entryLine(): string {
  const confession = [
    "I wrote 'works on my machine' because my machine is an",
    "undocumented dependency: a hand-seeded database, an",
    "uncommitted .env, and three files Git has never met.",
  ];
  return confession.join(" ");
}

function main(): void {
  const destination = process.env.OUTPUT_FILE ?? "/output/entry.txt";
  const folder = path.dirname(destination);
  fs.mkdirSync(folder, { recursive: true });
  fs.writeFileSync(destination, `${entryLine()}\n`, { encoding: "utf8" });
}

main();
