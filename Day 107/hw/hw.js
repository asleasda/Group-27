// 1)
const errei = [1, "hello", true, "world", 42,];

const resultt = arr.map(item => {
  return typeof item === "string";
});

console.log(resultt);

// 2)

const array = [20.30, 50, 74, 50, 100, 76]

const total = array.filter(score => score > 70)

console.log(total)



// 3)

// const arr = ["apple", "banana", "apple", "orange", "banana", "apple"];

// const count = arr.reduce((acc, item) => {
//   if (acc[item]) {
//     acc[item]++;
//   } else {
//     acc[item] = 1;
//   }
//   return acc;
// }, {});

// console.log(count);