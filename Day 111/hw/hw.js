const colors = ["red", "green", "blue", "yellow", "purple"];

const [firstColor, secondColor, ...otherColors] = colors;

console.log(firstColor);  
console.log(secondColor);  
console.log(otherColors);  


const user = {
  name: "Ana",
  age: 24,
  country: "Georgia"}

  const { name, country } = user;

console.log(name);     
console.log(country);  
