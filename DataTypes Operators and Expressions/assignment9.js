const prompt = require("prompt-sync")();

let num = parseInt(prompt("Enter a number: "));

if (num % 2 === 0) { 

console.log("The number is even.");
10
} else {

console.log("The number is odd.");
}