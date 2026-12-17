import * as fs from "node:fs";
import * as path from "node:path";

/*
 * Entry point.
 *
 * The joke lands because every developer has shipped code that only
 * survived thanks to local state: seed data typed in by hand, secrets
 * sitting in a file that never left the disk, and untracked helpers
 * Git would not recognise. The machine was never a test environment;
 * it was part of the program.
 */

type OutputPlan = {
  readonly file: string;
  readonly folder: string;
  readonly body: string;
};

const FALLBACK_FILE = "/output/entry.txt";
const ENCODING = "utf8" as const;

const ENTRY_TEXT =
  "I wrote 'works on my machine' because my machine is an undocumented dependency: a hand-seeded database, an uncommitted .env, and three files Git has never met.";

function chooseFile(): string {
  const configured = process.env.OUTPUT_FILE?.trim();
  return configured ? configured : FALLBACK_FILE;
}

function buildPlan(): OutputPlan {
  const file = chooseFile();
  return {
    file,
    folder: path.dirname(file),
    body: ENTRY_TEXT.concat("\n"),
  };
}

function execute(plan: OutputPlan): void {
  fs.mkdirSync(plan.folder, { recursive: true });
  fs.writeFileSync(plan.file, plan.body, { encoding: ENCODING });
}

execute(buildPlan());
