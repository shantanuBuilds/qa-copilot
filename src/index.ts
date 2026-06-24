import { readLogFile } from "./services/fileReader";
import { detectErrorType } from "./parser/logParser";

const logContent = readLogFile(
    "src/sample-logs/locator-error.txt"
);

const errorType = detectErrorType(logContent);

console.log("Detected Error Type:", errorType);