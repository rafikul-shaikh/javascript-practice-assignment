// Q.13 Write two async functions (fetchData and processData) and call them sequentially

// First async function
async function fetchData() {

    console.log("Fetching data...");

    // simulate fetching data
    return "Data fetched successfully";

}

// Second async function
async function processData(data) {

    console.log("Processing data...");

    // process the received data
    const result = data + " and processed successfully";

    return result;

}

// Calling the functions sequentially
async function main() {

    // wait for fetchData() to complete
    const fetchedData = await fetchData();

    // call processData() after fetchData() completes
    const processedData = await processData(fetchedData);

    console.log("Final Result:", processedData);

}

main();