class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  introduce() {
    console.log(`მე ვარ ${this.name}, ${this.age} წლის.`);
  }

  
}

const person1 = new Person("გიორგი", 25);
person1.introduce();




class Calculator {
  add(a, b) {
    return a + b;
  }

  subtract(a, b) {
    return a - b;
  }

  multiply(a, b) {
    return a * b;
  }

  divide(a, b) {
    if (b === 0) {
      return "ნულზე გაყოფა არ შეიძლება";
    }
    return a / b;
  }
}


const calc = new Calculator();
console.log(calc.add(5, 3));       
console.log(calc.subtract(10, 4)); 
console.log(calc.multiply(2, 6)); 
console.log(calc.divide(10, 0));  