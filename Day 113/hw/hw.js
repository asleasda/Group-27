class Student {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
  getName() {
    return this.name;
  }

  setName(name) {
    this.name = name;
  }
  getAge() {
    return this.age;
  }
  setAge(age) {
    this.age = age;
  }
}
const student1 = new Student("Nika", 20);
console.log(student1.getName()); 
    student1.setAge(21);
console.log(student1.getAge());  




class Book {
  constructor(title, author, pages) {
    this.title = title;
    this.author = author;
    this.pages = pages;
  }

  getTitle() {
    return this.title;
  }

  setTitle(title) {
    this.title = title;
  }

  getAuthor() {
    return this.author;
  }

  setAuthor(author) {
    this.author = author;
  }

  getPages() {
    return this.pages;
  }

  setPages(pages) {
    this.pages = pages;
  }
}


const book1 = new Book("1984", "George Orwell", 328);
console.log(book1.getAuthor()); 