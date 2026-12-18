// Q.18) Write an async function to simulate login (user=admin, pass=123) → resolve "Success" else reject "Invalid".

async function login(username, password) {
    if (username === "admin" && password === "123") {
        return "Success";
    } else {
        throw new Error("Invalid");
    }
}

async function main() {
    try {
        const result = await login("admin", "123");
        console.log(result);
    } catch (error) {
        console.log(error.message);
    }
}

main();