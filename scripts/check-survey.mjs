/** Data-integrity test for the community survey. Runs before every build (npm "prebuild"). */
import { readFileSync } from "node:fs";
import { checkSurvey } from "../content/survey-derivations.mjs";

const data = JSON.parse(readFileSync(new URL("../content/survey-results.json", import.meta.url), "utf8"));
const errors = checkSurvey(data);
if (errors.length) {
  console.error("[survey] DATA INTEGRITY FAILED:\n - " + errors.join("\n - "));
  process.exit(1);
}
console.log(`[survey] OK: n=${data.meta.n}, ${Object.keys(data.questions).length} questions, ${data.headlines.length} headlines verified`);
