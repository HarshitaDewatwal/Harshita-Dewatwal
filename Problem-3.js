const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Enter a number: ", (a) => {
  const numInput = parseInt(a);
  let count = numInput % 2 !== 0 ? numInput : numInput - 1;

  let oddNumbers = [];
  let num = 1;

  while (oddNumbers.length < count) {
    oddNumbers.push(num);
    num += 2;
  }

  console.log(oddNumbers.join(", "));
  rl.close();
});
