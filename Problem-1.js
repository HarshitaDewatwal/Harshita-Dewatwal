const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

class Calculator {
  constructor(a, b, operation) {
    this.a = a;
    this.b = b;
    this.operation = operation.toLowerCase();
  }

  calculate() {
    switch (this.operation) {
      case "add":
        return this.a + this.b;
      case "sub":
        return this.a - this.b;
      case "mul":
        return this.a * this.b;
      case "div":
        return this.b !== 0 ? this.a / this.b : "Division by zero not allowed";
      default:
        return "Invalid operation";
    }
  }
}

rl.question("Enter a: ", (a) => {
  rl.question("Enter b: ", (b) => {
    rl.question("Enter operation (add/sub/mul/div): ", (operation) => {
      const calc = new Calculator(parseFloat(a), parseFloat(b), operation);
      console.log("Result:", calc.calculate());
      rl.close();
    });
  });
});
