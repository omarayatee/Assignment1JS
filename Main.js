// Q1
let str = "123";
let num = Number(str);
let output = num + 7;
console.log(output);

// Q2
let value = 0;
if (!value) {
  console.log("Invalid");
}

// Q3
for (let i = 0; i <= 10; i++) {
  if (i % 2 === 1) {
    console.log(i);
  }
}

// Q4
let x = [1, 2, 3, 4, 5];
let evenNumbers = x.filter((x) => x % 2 === 0);
console.log(evenNumbers);

// Q5
let arr1 = [1, 2, 3];
let arr2 = [4, 5, 6];
let merged = [...arr1, ...arr2];
console.log(merged);

// Q6
let day = 2;
switch (day) {
  case 1:
    console.log("Sunday");
    break;
  case 2:
    console.log("Monday");
    break;
  case 3:
    console.log("Tuesday");
    break;
  case 4:
    console.log("Wednesday");
    break;
  case 5:
    console.log("Thursday");
    break;
  case 6:
    console.log("Friday");
    break;
  case 7:
    console.log("Saturday");
    break;
  default:
    console.log("Invalid day");
}

// Q7
let strings = ["a", "ab", "abc"];
let lengths = strings.map((item) => item.length);
console.log(lengths);

// Q8
function checkNumber(num) {
  if (num % 3 === 0 && num % 5 === 0) {
    return "Divisible by both";
  } else {
    return "Not divisible by both";
  }
}

console.log(checkNumber(15));

// Q9
const square = (num) => num * num;
console.log(square(5));

// Q10
const person = { name: "john", age: 25 };
function getPersonInf(person) {
  const { name, age } = person;
  return `${name} is ${age} years old`;
}

console.log(getPersonInf(person));

// Q11
function sum(...numbers) {
  let total = 0;

  for (let i = 0; i < numbers.length; i++) {
    total += numbers[i];
  }

  return total;
}

console.log(sum(1, 2, 3, 4, 5));

// Q12
function getMessage() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Success");
    }, 3000);
  });
}

getMessage().then((result) => {
  console.log(result);
});

// Q13
function findLargest(arr) {
  let largest = arr[0];

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > largest) {
      largest = arr[i];
    }
  }

  return largest;
}

console.log(findLargest([1, 3, 7, 2, 4]));

// Q14
const personInfo = { name: "John", age: 30 };
function getKeys(obj) {
  return Object.keys(obj);
}
console.log(getKeys(personInfo));

// Q15
function splitWords(str) {
  return str.split(" ");
}

console.log(splitWords("The quick brown fox"));

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////





//Part 2: Essay Questions

/*

1- What is the difference between forEach and for...of? When would you use each ?
**forEach: A built-in array method that executes a callback function for each element.
When to use : Best when you want to quickly iterate over an array without modifying the loop flow.

**for_of: A modern loop syntax introduced in ES6 that can iterate over any iterable object (like Arrays, Strings, Maps, Sets).
When to use : Best when you need full control over the loop, as it supports break, continue, and await (for for await...of).


2-What is hoisting and what is the Temporal Dead Zone (TDZ)? Explain with examples.
**Hoisting : JavaScript's default behavior of moving declarations to the top of their current scope during the compilation phase.
console.log(x); // outputs: undefined
var x = 5;

**Temporal Dead Zone (TDZ): The period between the entering of a scope and the actual line where a variable is declared. Variables declared with let and const are hoisted but not initialized, meaning accessing them in the TDZ throws a ReferenceError.
console.log(y); // Throws ReferenceError (TDZ)
let y = 10;


3-What are the main differences between == and ===?
** == (Loose/Abstract Equality): Compares two values for equality after performing type coercion (converting both values to a common type if they are different).
Example: 5 == "5" returns true.
** === (Strict Equality): Compares both the value and the type without performing type coercion. If the types are different, it immediately returns false.
Example: 5 === "5" returns false.


4-Explain how try-catch works and why it is important in async operations. 
** The try block contains the code that might throw an error. If an error occurs,
 JavaScript stops executing the try block and immediately jumps to the catch block, which handles or logs the error without crashing the script.
** Importance in Async Operations: In asynchronous operations (like fetching data with async/await), runtime errors (like network failures or bad server responses) can happen unexpectedly. 
Wrapping await calls inside a try-catch block ensures that these external failures are caught and handled gracefully instead of resulting in unhandled promise rejections that could crash your application.

5-What’s the difference between type conversion and coercion? Provide examples of each.
** Type Conversion (Explicit): When a developer intentionally converts a value from one type to another using built-in functions like Number(), String(), or Boolean().
let value = Number("123");

**Type Coercion (Implicit): When JavaScript automatically converts a value from one type to another behind the scenes during an operation. 
let result = "5" + 2; // Returns "52" (number 2 is implicitly coerced into a string)

*/
