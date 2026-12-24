// console.log(process.version);
// console.log(process.platform);
// console.log("JavaScript Environment Check");

// console.log("Node Version:", process.version);

// console.log("Platform:", process.platform);

// console.log("Is window available?", typeof window);

// console.log("Is document available?", typeof document);

// console.log("Is process available?", typeof process);

const os = require("os");

console.log("Operating System:", os.platform());
console.log("Architecture:", os.arch());
console.log("Free Memory:", os.freemem());
