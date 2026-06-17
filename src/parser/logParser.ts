export function detectErrorType(logContent: string): string {

    if(logContent.includes("TimeoutError")){

        return "Timeout Error";
    }

    return "Unknown Error";
}