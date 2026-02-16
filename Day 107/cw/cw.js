// // 1)
const arr = ["Goa", "novatori", "step", "step"];
const result = arr.map(item => {
  if (item[0] === item[0].toUpperCase()) {
    return "Good";
  } else {
    return "Bad";
  }
});
console.log(result); 


// // 2)
// const numbers = [11, 3, 1, 5, 6, 2, 0, 13];
// const filtered = numbers.filter(num => num > 5);
// console.log(filtered); 


3
const words = ["Me", " ", "miyvars", "!", " Shaurma", " da", " GOA"];
const sentence = words.reduce((acc, curr) => acc + curr);
console.log(sentence); 
