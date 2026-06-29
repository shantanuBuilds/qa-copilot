import { readLogFile } from "./services/fileReader";
import { detectErrorType } from "./parser/logParser";
import { getRecommendations } from "./services/recommendationService";

const logContent = readLogFile(
    "src/sample-logs/timeout-error.txt"
);

const errorType = detectErrorType(logContent);

const recommendations = getRecommendations(errorType);

console.log("\n========== QA Copilot ==========\n");

console.log("Detected Error Type:");
console.log(errorType);

console.log("\nPossible Recommendations:");

recommendations.forEach((recommendation, index) => {
    console.log(`${index + 1}. ${recommendation}`);
});