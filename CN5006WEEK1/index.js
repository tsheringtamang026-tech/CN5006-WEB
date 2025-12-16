const prompt = require('prompt-sync')(); 
console.log("Basic Arithmetic Operations Program");
const name = prompt("Enter your name: ");
console.log(`Hello, ${name}! Welcome to the Arithmetic Program.`);
// Input two numbers
const num1 = parseFloat(prompt("Enter the first number: "));
const num2 = parseFloat(prompt("Enter the second number: "));
// Perform arithmetic operations
const sum = num1 + num2;
const difference = num1 - num2;
const product = num1 * num2;
const quotient = num2 !== 0 ? num1 / num2 : "undefined (cannot divide by zero)";
// Display results
console.log("\nResults:");
console.log(`Addition: ${num1} + ${num2} = ${sum}`);
console.log(`Subtraction: ${num1} - ${num2} = ${difference}`);
console.log(`Multiplication: ${num1} * ${num2} = ${product}`);
console.log(`Division: ${num1} / ${num2} = ${quotient}`);

console.log("\nProgram completed successfully.");