// 1) რა არის TypeScript?
// TypeScript არის JavaScript-ის გაფართოება,
// რომელიც დამატებით გვაძლევს ტიპებს (number, string, boolean და ა.შ.)
// იგი შექმნილია Microsoft-ის მიერ და საბოლოოდ კომპილირდება JavaScript-ში.

// 2) განსხვავება JavaScript-სა და TypeScript-ს შორის
// JavaScript - დინამიური ტიპიზაცია (ტიპები არ მოწმდება წინასწარ)
// TypeScript - სტატიკური ტიპიზაცია (ტიპები მოწმდება კომპილაციის დროს)


// 3) ძირითადი ტიპები

let age: number = 25;        // number -> რიცხვითი მნიშვნელობა
let name: string = "Giga";   // string -> ტექსტი
let isActive: boolean = true; // boolean -> true ან false

let anything: any = 10;      // any -> შეიძლება იყოს ნებისმიერი ტიპი
anything = "Hello";          // არ გამოიწვევს შეცდომას

let numbers: number[] = [1, 2, 3]; // array -> ერთნაირი ტიპის მნიშვნელობების მასივი

let user: object = {         // object -> ობიექტი
  name: "Nino",
  age: 22
};

let id: number | string = 5; // union type -> შეიძლება იყოს number ან string
id = "ABC123";               // ორივე დაშვებულია


// 4) როგორ ვქმნით ცვლადს TypeScript-ში
// სინტაქსი: let ცვლადი: ტიპი = მნიშვნელობა;

let city: string = "Tbilisi";


// 5) ორი რიცხვის ჯამი

let num1: number = 10;
let num2: number = 20;

console.log(num1 + num2); // 30


// 6) string ტიპის ცვლადი და არასწორი მნიშვნელობა

let message: string = "Hello";

// message = 10;
// ზემოთ მოცემული კოდი გამოიწვევს შეცდომას,
// რადგან message არის string ტიპის,
// ხოლო 10 არის number.
// TypeScript კომპილაციის დროს არ დაუშვებს ამას.


// 7) ფუნქციის შექმნა TypeScript-ში
// სინტაქსი:
// function სახელი(პარამეტრი: ტიპი): დაბრუნებისტიპი { ... }

function add(a: number, b: number): number {
  return a + b;
}

console.log(add(5, 3)); // 8

// აქ:
// a და b არის number ტიპის პარამეტრები
// :number ნიშნავს, რომ ფუნქცია აბრუნებს number ტიპს
// თუ
