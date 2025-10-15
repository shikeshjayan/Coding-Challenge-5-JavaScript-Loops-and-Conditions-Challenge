//Multiplication Table of a Number

let number = 7;
console.log(`Multiplication Table of ${number}`);
for (let i = 1; i <= 10; i++) {
  sum = number * i;
  console.log(`${number} * ${i} = ${sum}`);
}

//Reverse Counting using While Loop

let num = 5;
while (num >= 1) {
  console.log(num);
  num -= 1;
}

//Print Even Numbers 1 to N

let n = 10;
for (i = 1; i <= n; i++) {
    if(i % 2 == 0) {
        console.log(i)
    }
}