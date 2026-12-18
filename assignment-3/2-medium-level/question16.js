// Q.16) Create async function to fetch multiple APIs and log the first result using Promise.race.

function fetchAPI1() {
    return new Promise(resolve => {
        setTimeout(() => resolve("Hello Rafikul! Response from API 1"), 3000);
    });
}

function fetchAPI2() {
    return new Promise(resolve => {
        setTimeout(() => resolve("Hello Rafikul! Response from API 2"), 1000);
    });
}

function fetchAPI3() {
    return new Promise(resolve => {
        setTimeout(() => resolve("Hello Rafikul! Response from API 3"), 2000);
    });
}

async function fetchMultipleAPIs() {
    const result = await Promise.race([
        fetchAPI1(),
        fetchAPI2(),
        fetchAPI3()
    ]);

    console.log("First API Response for Rafikul:", result);
}

fetchMultipleAPIs();