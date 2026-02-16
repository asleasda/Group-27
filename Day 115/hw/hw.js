class Temperature {
  constructor(celsius = 0) {
    this._celsius = celsius;
  }

  get celsius() {
    return this._celsius;
  }

  set celsius(value) {
    this._celsius = value;
    this.render();
  }

  get fahrenheit() {
    return this._celsius * 9/5 + 32;
  }

  set fahrenheit(value) {
    this._celsius = (value - 32) * 5/9;
    this.render();
  }

  render() {
    document.getElementById('temperature').innerHTML = `
      <div class="title">Temperature</div>
      <div class="value">Celsius: ${this.celsius.toFixed(1)}°C</div>
      <div class="value">Fahrenheit: ${this.fahrenheit.toFixed(1)}°F</div>
    `;
  }
}

class Rectangle {
  constructor(width = 0, height = 0) {
    this._width = width;
    this._height = height;
  }

  get area() {
    return this._width * this._height;
  }

  set size({width, height}) {
    this._width = width;
    this._height = height;
    this.render();
  }

  render() {
    document.getElementById('rectangle').innerHTML = `
      <div class="title">Rectangle</div>
      <div class="value">Width: ${this._width}</div>
      <div class="value">Height: ${this._height}</div>
      <div class="value">Area: ${this.area}</div>
    `;
  }
}

class User {
  constructor(firstName = '', lastName = '') {
    this._firstName = firstName;
    this._lastName = lastName;
  }

  get fullName() {
    return `${this._firstName} ${this._lastName}`;
  }

  set firstName(value) {
    this._firstName = value;
    this.render();
  }

  set lastName(value) {
    this._lastName = value;
    this.render();
  }

  render() {
    document.getElementById('user').innerHTML = `
      <div class="title">User</div>
      <div class="value">Full Name: ${this.fullName}</div>
    `;
  }
}

const temp = new Temperature(25);
temp.render();

const rect = new Rectangle(10, 5);
rect.render();

const user = new User('Ana', 'Beridze');
user.render();