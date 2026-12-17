import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const program = `import { readFileSync } from "node:fs";

// Keep the first record for each id, then sort by ascending numeric id.
const records = JSON.parse(readFileSync(0, "utf8"));
const firstById = new Map();
for (const record of records) {
  if (!firstById.has(record.id)) firstById.set(record.id, record);
}
// Compare ids directly so large safe integers order exactly.
const cleaned = [...firstById.values()].sort((a, b) =>
  a.id < b.id ? -1 : a.id > b.id ? 1 : 0);
process.stdout.write(JSON.stringify(cleaned));
`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), program);
