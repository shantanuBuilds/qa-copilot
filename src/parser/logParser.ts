//Parser understands the logs

export function detectErrorType(logContent: string): string {

    if(logContent.includes("TimeoutError")){

        return "Timeout Error";
    }

    if(logContent.includes("strict mode violation")){

        return "Locator Error";
    }

    if(logContent.includes("expect(") || logContent.includes("Expected:"))
    {

        return "Assertion Error";
    }

    return "Unknown Error";
}