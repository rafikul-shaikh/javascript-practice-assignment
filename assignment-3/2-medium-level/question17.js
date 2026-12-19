// Q.21) Write async function that handles both resolved and rejected Promises in a loop.

function checkPromise(number) {
    return new Promise((resolve, reject) => {
        if (number % 2 === 0) {
            resolve(`Rafikul: ${number} is resolved successfully`);
        } else {
            reject(`Rafikul: ${number} is rejected`);
        }
    });
}

async function handlePromises() {
    const numbers = [1, 2, 3, 4, 5];

    for (const number of numbers) {
        try {
            const result = await checkPromise(number);
            console.log(result);
        } catch (error) {
            console.log(error);
        }
    }
}

handlePromises();