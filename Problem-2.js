const readline = require("readline");
const rl = readline.createInterface({ 
    input: process.stdin, 
    output: process.stdout 
});

rl.question("Enter a number: ", (a) => {
  let odd = [];
  let num = 1;

  while (odd.length < parseInt(a)) {
    odd.push(num);
    num += 2;
  }

  console.log(odd.join(", "));
  rl.close();
});
