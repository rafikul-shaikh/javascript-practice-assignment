// Q.6) Use async-await to simulate WebSocket messages every 2 seconds.

function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function simulateWebSocket() {
    const messages = [
        "Hello from Server!",
        "New message received!",
        "Data updated successfully!",
        "Connection is active!"
    ];

    for (const message of messages) {
        await delay(2000);
        console.log("WebSocket Message:", message);
    }
}

simulateWebSocket();