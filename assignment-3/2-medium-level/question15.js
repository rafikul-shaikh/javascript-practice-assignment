// Q.15) Demonstrate error propagation where child async function throws and parent catches.

async function childFunction() {
    throw new Error("Something went wrong in child function");
}

async function parentFunction() {
    try {
        const result = await childFunction();
        console.log(result);
    } catch (error) {
        console.log("Error caught in parent:", error.message);
    }
}

parentFunction();