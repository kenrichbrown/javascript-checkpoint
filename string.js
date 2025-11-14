// String Manipulation Functions

// 1. Count Characters: Create a function that counts the number of characters in a string.
function characterCount(string) {
  console.log(string.length);
}
characterCount("Precious");

// Using loop
function charCount(str) {
  let count = 0;

  for (let i = 0; i < str.length; i++) {
    count++;
  }

  return count;
}
console.log(charCount("This is a sentence in a string"));

// 2. Reverse a String: Write a function that reverses a given string.
function reverseString(string) {
  // Convert the string into an array of characters
  let array = string.split("");

  // Reverse the array
  let reversedArray = array.reverse();

  // Join it back to the string
  let reversedString = reversedArray.join("");

  return reversedString;
}
console.log(reverseString("This is a reversed string"));

// Using loop
function reversingAString(string) {
  let reversed = "";
  for (let i = string.length - 1; i >= 0; i--) {
    reversed += string[i];
  }
  return reversed;
}
console.log(reversingAString("Another reversed string using loop"));

// 3. Capitalize Words: Implement a function that capitalizes the first letter of each word in a sentence.

function capitalizeWords(sentence) {
  // Split the sentence into words
  let words = sentence.split(" ");

  // Loop through each word and capitalize the first letter
  for (let i = 0; i < words.length; i++) {
    /* Checks that the word is not empty*/
    if (words[i].length > 0) {
      words[i] = words[i][0].toUpperCase() + words[i].slice(1);
    }
  }

  return words.join(" ");
}
console.log(
  capitalizeWords(
    "in this sentence, the first letter of each word will be capitalized"
  )
);
