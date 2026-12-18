// Q.19) Create async function to simulate loading animation with “Loading .” → “Loading ..” → “Loading …” using delays.

function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function loadingAnimation() {
    console.log("Loading .");
    await delay(1000);

    console.log("Loading ..");
    await delay(1000);

    console.log("Loading ...");
    await delay(1000);

    console.log("Loading Complete!");
}

loadingAnimation();