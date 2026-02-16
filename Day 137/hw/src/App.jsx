import { useState } from 'react'


function App() {

function sumEvenOdd(numbers) {
  let evenSum = 0;
  let oddSum = 0;
 
  for (let num of numbers) {
    if (num % 2 === 0) {
      evenSum += num;
    } else {
      oddSum += num;
    }
  }

  return {
    evenSum,
    oddSum
  };
}


console.log(sumEvenOdd([1, 2, 3, 4, 5, 6, "blablableeeasdasdasda"]));



function countUniqueWords(text) {
  const words = text
    .toLowerCase()
    .split(/\s+/);

  const uniqueWords = new Set(words);

  return uniqueWords.size;
}


console.log(countUniqueWords("Hello world to"));



function getLongestWord(text) {
  const words = text.split(/\s+/);

  let longest = "";

  for (let word of words) {
    if (word.length > longest.length) {
      longest = word;
    }
  }

  return longest;
}


console.log(getLongestWord("JavaScript is lowk ass"));


}
export default App
