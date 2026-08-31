const duration = parseInt(process.argv[2]);

if (isNaN(duration) || duration <= 0) {
    console.log("Please provide a valid positive duration.");
    process.exit();
}

let seconds = duration;

console.log(`Countdown started for ${duration} seconds.`);
console.log('Type "cancel" and press Enter to stop the countdown.');

const timer = setInterval(() => {
    console.log(`Remaining: ${seconds} seconds`);

    seconds--;

    if (seconds < 0) {
        clearInterval(timer);
        console.log("Countdown completed!");
        process.exit();
    }
}, 1000);

process.stdin.setEncoding("utf8");

process.stdin.on("data", (input) => {
    const command = input.trim().toLowerCase();

    if (command === "cancel") {
        clearInterval(timer);
        console.log("Countdown cancelled.");
        process.exit();
    }
});