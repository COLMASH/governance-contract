function greet(name: string): string {
  return `Hello, ${name}!`;
}

const message: string = greet("World");
console.log(message);

console.log(`Running on Node.js version: ${process.version}`);
