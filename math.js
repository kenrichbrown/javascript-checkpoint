// Mathematical Functions

// 1. Factorial: Write a function to calculate the factorial of a given number.

function factorial(n) {
  let result = 1;

  for (let i = n; i > 1; i--) {
    result *= i;
  }

  return result;
}
console.log(factorial(5));

// 2. Prime Number Check: Create a function to check if a number is prime or not.

function even(num) {
  if (num % 2 === 0) {
    return true;
  } else {
    return false;
  }
}
console.log(even(135));

function evenNumbers(array) {
  let result = [];

  for (let i = 0; i < array.length; i++) {
    if (array[i] % 2 === 0) {
      result.push(array[i]);
    }
  }

  return result;
}
console.log(evenNumbers([3, 5, 7, 9, 15, 12, 4, 8, 25, 36]));

// 3. Fibonacci Sequence: Implement a function to generate the Fibonacci sequence up to a given number of terms.

// Method 1
function fibonacciGenerator(n) {
  let output = [];

  if (n === 1) {
    output = [0];
  } else if (n === 2) {
    output = [0, 1];
  } else {
    output = [0, 1];
  }

  for (i = 2; i < n; i++) {
    output.push(output[output.length - 2] + output[output.length - 1]);
  }

  return output;
}
console.log(fibonacciGenerator(5));

// Method 2
function fibGen(num) {
  let result = [];

  let first = 0;
  let second = 1;

  if (num >= 1) {
    result.push(first);
  }
  if (num >= 2) {
    result.push(second);
  }

  for (i = 3; i <= num; i++) {
    let next = first + second;
    result.push(next);

    first = second;
    second = next;
  }

  return result;
}
console.log(fibGen(10));
