import { mkdirSync, writeFileSync } from "node:fs";

const verifyFirst = "Verify the API in the installed code before calling it";
const testSecond = "run the test before saying done";
const honestFallback = "and if you skipped either, say 'unverified'.";
const entry = [verifyFirst, testSecond, honestFallback].join(", ");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
