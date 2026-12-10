// Q.14 Implement an async function that fetches data, transforms string to uppercase, and returns it.

async function fetchData() {
    return "hello world";
}

async function transformData() {
    const data = await fetchData();
    return data.toUpperCase();
}

async function main() {
    const result = await transformData();
    console.log("Uppercase Data:", result);
}

main();