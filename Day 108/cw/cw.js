const arr = ["Goa", "novatori", "step", "step"];

const result = arr.map(word => {
  if (word[0] === word[0].toUpperCase()) {
    return "Good";
  } else {
    return "Bad";
  }
});

console.log(result);