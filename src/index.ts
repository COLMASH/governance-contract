function greet(name: string): string {
  return `Hello, ${name}!`;
}

const message: string = greet("World");
console.log(message);

// Example of using Node.js APIs
console.log(`Running on Node.js version: ${process.version}`);
