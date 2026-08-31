function checkTimeLeftPromise(seconds) {
    return new Promise((resolve, reject) => {
        if (seconds < 0) {
            reject(new Error("Duration cannot be negative"));
            return;
        }

        setTimeout(() => {
            const remainingTime = seconds - 1;
            resolve(remainingTime);
        }, 1000);
    });
}

async function runCountdownAsync(seconds) {
    try {
        const remainingTime = await checkTimeLeftPromise(seconds);
        console.log(`Time remaining: ${remainingTime} seconds`);
    } catch (error) {
        console.log("Error:", error.message);
    }
}

// Passing a negative duration to demonstrate catch
runCountdownAsync(-5);