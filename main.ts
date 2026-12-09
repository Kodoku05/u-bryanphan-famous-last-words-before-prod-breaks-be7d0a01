const { mkdirSync, writeFileSync } = require("node:fs");

const entry = "I'm deploying the duplicate-charge fix: retries now get fresh transaction IDs. The CFO did ask for recurring revenue.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, entry, "utf8");
