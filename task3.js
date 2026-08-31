// Node.js Timers methods used:
// setInterval()
// clearInterval()
// setTimeout()
// clearTimeout()

let seconds = 5;

const countdown = setInterval(() => {
    console.log(`Remaining: ${seconds} seconds`);

    seconds--;

    if (seconds < 0) {
        clearInterval(countdown);
        console.log("Countdown completed!");
    }
}, 1000);