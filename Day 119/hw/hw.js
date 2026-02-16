const users = [
  { name: "Nika", age: 20 },
  { name: "Ana", age: 22 },
  { name: "Gio", age: 19 }
];

function createUserMap(usersArray) {
  return new Map(
    usersArray.map(user => [user.name, user.age])
  );
}

const userMap = createUserMap(users);

console.log(userMap);



const numbers = [1, 2, 2, 3, 4, 4, 5];

const uniqueNumbers = [...new Set(numbers)];

console.log(uniqueNumbers);
