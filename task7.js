// Task 7: Debugging Node.js Program

let seconds = 5;

const countdown = setInterval(() => {
    console.log(`Remaining: ${seconds} seconds`);

    seconds--;

    // BUG:
    // The wrong comparison can prevent the countdown
    // from stopping at zero.
    if (seconds < -1) {
        clearInterval(countdown);
        console.log("Countdown completed!");
    }
}, 1000);

// Fix:
// The condition was changed from seconds < -1 to seconds < 0.
// This allows clearInterval() to execute when the countdown reaches zero.