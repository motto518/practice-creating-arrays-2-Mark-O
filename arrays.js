//Task 1: Initialize the Array
let greetArray = Array(7).fill("Hello");
console.log(greetArray);
// ['Hello', 'Hello', 'Hello', 'Hello', 'Hello', 'Hello', 'Hello']

//Task 2: Update the Array
greetArray.fill("Hi", 4, 7);
console.log(greetArray);
// ['Hello', 'Hello', 'Hello', 'Hello', 'Hi', 'Hi', 'Hi']

//Task 3: Populate the Array with a for Loop
let numArray = Array(5);

for (let i = 0; i < numArray.length; i++) {
  numArray[i] = i * 10;
}

console.log(numArray);
// [0, 10, 20, 30, 40]