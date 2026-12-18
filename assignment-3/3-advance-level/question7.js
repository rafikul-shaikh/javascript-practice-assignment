// Q.7) Implement retry logic: try API 3 times with 1s gap before failing.

function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function fetchAPI() {
    throw new Error("API request failed");
}

async function retryAPI() {
    const maxRetries = 3;

    for (let attempt = 1; attempt <= maxRetries; attempt++) {
        try {
            const result = await fetchAPI();
            return result;
        } catch (error) {
            console.log(`Attempt ${attempt} failed:`, error.message);

            if (attempt === maxRetries) {
                throw new Error("API failed after 3 attempts");
            }

            await delay(1000);
        }
    }
}

async function main() {
    try {
        const result = await retryAPI();
        console.log("API Response:", result);
    } catch (error) {
        console.log("Final Error:", error.message);
    }
}

main();


// Explanation:
// 1. fetchAPI() simulates an API request that fails.
// 2. retryAPI() attempts the API call up to 3 times.
// 3. try...catch handles API errors.
// 4. delay(1000) waits 1 second between attempts.
// 5. After 3 failed attempts, the function throws a final error.
// 6. main() catches and displays the final error.
// Note: This code makes 3 total attempts, with a 1-second gap between attempts.