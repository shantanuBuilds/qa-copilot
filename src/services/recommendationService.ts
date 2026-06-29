export function getRecommendations(errorType: string): string[] {

    if (errorType === "Timeout Error") {
        return [
            "Check page load performance",
            "Verify API response times",
            "Review wait strategy in the test"
        ];
    }

    if (errorType === "Locator Error") {
        return [
            "Verify locator uniqueness",
            "Check if DOM structure changed",
            "Use more specific selectors"
        ];
    }

    if (errorType === "Assertion Error") {
        return [
            "Verify expected test data",
            "Check UI content changes",
            "Validate backend response"
        ];
    }

    return [
        "No recommendations available"
    ];
}