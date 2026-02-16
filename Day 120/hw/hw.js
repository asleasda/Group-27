const peopleMap = new Map([
  ["Nika", 20],
  ["Ana", 22],
  ["Gio", 19]
]);

peopleMap.set("Luka", 25);
peopleMap.delete("Ana");

const booksMap = new Map([
  ["1984", "George Orwell"],
  ["Harry Potter", "J.K. Rowling"],
  ["The Hobbit", "J.R.R. Tolkien"]
]);

for (const [book, author] of booksMap) {
  console.log(`${book} - ${author}`);
}

class Student {
  constructor(name, grade) {
    this.name = name;
    this.grade = grade;
  }
}

const studentsMap = new Map();
studentsMap.set(1, new Student("Nika", 90));
studentsMap.set(2, new Student("Ana", 85));
studentsMap.set(3, new Student("Gio", 95));

for (const [id, student] of studentsMap) {
  console.log(`ID: ${id}, Name: ${student.name}, Grade: ${student.grade}`);
}
