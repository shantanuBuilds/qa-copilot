import { detectErrorType } from "./parser/logParser";

const sampleLog = `
TimeoutError:
locator.click()

waiting for element

Timeout 30000ms exceeded
`;

const errorType = detectErrorType(sampleLog);

console.log("Detected Error Type:", errorType);