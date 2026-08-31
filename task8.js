function checkTimeLeftCallback(seconds, callback) {
    setTimeout(() => {
        const remainingTime = seconds - 1;
        callback(null, remainingTime);
    }, 1000);
}

checkTimeLeftCallback(5, (error, remainingTime) => {
    if (error) {
        console.log("Error:", error);
        return;
    }

    console.log(`Time remaining: ${remainingTime} seconds`);
});