// Q.20) Implement async function that generates 5 random numbers sequentially with 1 second delay.

function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function generateRandomNumbers() {
    for (let i = 1; i <= 5; i++) {
        await delay(1000);

        const randomNumber = Math.floor(Math.random() * 100) + 1;

        console.log(`Rafikul's Random Number ${i}:`, randomNumber);
    }
}

generateRandomNumbers();