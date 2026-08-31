// V8 executes JavaScript code.
// libuv handles asynchronous operations such as timers and I/O.
// Because of this, Node.js can continue executing other code
// while a timer is running in the background.

console.log("Starting countdown...");

setTimeout(() => {
    console.log("Timer finished");
}, 3000);

console.log("Node.js continues running...");