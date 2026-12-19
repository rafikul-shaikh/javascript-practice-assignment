// Q.8) Write async function that fetches from two fake databases (Mongo + SQL) in parallel.

function fetchMongoData() {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve({ database: "MongoDB", user: "Rafikul", age: 27 });
        }, 2000);
    });
}

function fetchSQLData() {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve({ database: "SQL", email: "rafikul@gmail.com", role: "Developer" });
        }, 1000);
    });
}

async function fetchBothDatabases() {
    const [mongoData, sqlData] = await Promise.all([
        fetchMongoData(),
        fetchSQLData()
    ]);

    console.log("MongoDB Data:", mongoData);
    console.log("SQL Data:", sqlData);
}

fetchBothDatabases();