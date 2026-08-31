let seconds = 5;

const countdown = setInterval(() => {
    console.log(`Remaining: ${seconds} seconds`);

    if (seconds === 0) {
        clearInterval(countdown);
    } else {
        seconds--;
    }
}, 1000);

setTimeout(() => {
    console.log("Time's up!");
}, 6000);