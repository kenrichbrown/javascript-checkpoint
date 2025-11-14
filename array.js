// Array Functions

// 1. Find Maximum and Minimum: Write functions to find the maximum and minimum values in an array of numbers.

function minMax(array) {
  let min = array[0];
  let max = array[0];

  // If array is empty return null
  if (array.length === 0) {
    return null;
  }

  for (let i = 1; i < array.length; i++) {
    if (array[i] < min) {
      min = array[i];
    }
    if (array[i] > max) {
      max = array[i];
    }
  }

  return [min, max];
}
console.log(minMax([1, 39, 49, 25, 3, 4, 5, 76]));

// 2. Sum of Array: Create a function that calculates the sum of all elements in an array.

function arraySum(array) {
  let sum = 0;
  for (let i = 0; i < array.length; i++) {
    sum += array[i];
  }
  return sum;
}
console.log(arraySum([1, 2, 3]));

// 3. Filter Array: Implement a function that filters out elements from an array based on a given condition.

function filterArray(array, condition) {
  let result = [];

  for (let i = 0; i < array.length; i++) {
    if (condition(array[i])) {
      result.push(array[i]);
    }
  }
  return result;
}

let numbers = [1, 2, 3, 4, 5, 6];

let evens = filterArray(numbers, function (num) {
  return num % 2 === 0;
});
console.log(evens);

let nums = [5, 10, 30, 55, 25, 105, 32];

let greaterThan = filterArray(nums, function (num) {
  return num > 25;
});
console.log(greaterThan);
