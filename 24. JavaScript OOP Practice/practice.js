// ==========================================
// 24. JAVASCRIPT OOP PRACTICE
// ==========================================
// Topics Covered in Practice Set:
// Topic 1: 'this' Keyword (Q1 - Q4)
// Topic 2: call(), apply(), and bind() (Q5 - Q7)
// Topic 3: Constructor Functions (Q8 - Q10)
// Topic 4: Prototypes (Q11 - Q13)
// Topic 5: Prototype Chain (Q14 - Q16)
// Topic 6: Classes & Private Fields # (Q17 - Q20)
// Topic 7: constructor Method (Q21 - Q22)
// Topic 8: Inheritance (extends) (Q23 - Q25)
// Topic 9: super Keyword (Q26 - Q28)
// Topic 10: Static Methods (Q29 - Q30)
// Total Questions: 30 (Arranged Easy to Hard)
// ==========================================
// Instructions:
// - Har question ke niche apna code ya output prediction likhein.
// - Solutions include nahi hain, khud attempt karein.

console.log("========================================");
console.log("      24. JAVASCRIPT OOP PRACTICE");
console.log("========================================\n");


// ==========================================
// TOPIC 1: `this` KEYWORD (Q1 - Q4)
// ==========================================

// Q1 (Easy):
// Ek `book` object banao jisme `title`, `author`, aur ek method `getSummary()` ho jo `this` keyword use karke `"<title> by <author>"` print kare.
// Write your code here:



// Q2 (Easy):
// Niche diye gaye code ka output predict karo:
// const laptop = {
//     brand: "Dell",
//     getBrand: function () {
//         return this.brand;
//     }
// };
// const extractBrand = laptop.getBrand;
// console.log(laptop.getBrand());
// console.log(extractBrand());
// Write your answer here:



// Q3 (Medium):
// Ek `timer` object banao jisme `name: "Countdown"` aur `start()` method ho.
// `start()` ke andar ek arrow function use karke `this.name` print karo aur dekho arrow function lexical `this` kaise preserve karta hai.
// Write your code here:



// Q4 (Hard):
// Output predict karo (Regular function vs Arrow function as object method):
// const user = {
//     username: "Shubham",
//     regularFn: function () {
//         console.log("Regular:", this.username);
//     },
//     arrowFn: () => {
//         console.log("Arrow:", this.username);
//     }
// };
// user.regularFn();
// user.arrowFn();
// Write your answer here:




// ==========================================
// TOPIC 2: call(), apply(), AND bind() (Q5 - Q7)
// ==========================================

// Q5 (Easy):
// Ek standalone function `introduce(role, city)` banao jo `this.name`, `role` aur `city` print kare.
// `call()` use karke ise `{ name: "Aman" }` object ke sath invoke karo.
// Write your code here:



// Q6 (Medium):
// Upar banaye gaye `introduce` function ko `apply()` method se `{ name: "Pooja" }` object ke sath call karo, jisme arguments array `["Developer", "Indore"]` ke form mein pass hon.
// Write your code here:



// Q7 (Medium):
// Ek `car` object `{ brand: "Hyundai", speed: 120 }` aur ek function `showSpeed()` banao.
// `bind()` use karke ek naya function `carSpeed` banao aur baad mein `carSpeed()` ko call karke output print karo.
// Write your code here:




// ==========================================
// TOPIC 3: CONSTRUCTOR FUNCTIONS (Q8 - Q10)
// ==========================================

// Q8 (Easy):
// Ek `Mobile(brand, price)` constructor function banao aur `new` keyword use karke 2 mobile objects create aur print karo.
// Write your code here:



// Q9 (Medium):
// Ek `Employee(name, salary)` constructor function banao jisme ek method `getAnnualSalary()` bhi ho jo `salary * 12` return kare.
// Write your code here:



// Q10 (Medium):
// Output predict karo (Agar constructor function ko bina `new` keyword ke call kiya jaye to kya hoga?):
// function Person(name) {
//     this.name = name;
// }
// const p1 = new Person("Rahul");
// const p2 = Person("Vikram");
// console.log(p1);
// console.log(p2);
// Write your answer here:




// ==========================================
// TOPIC 4: PROTOTYPES (Q11 - Q13)
// ==========================================

// Q11 (Easy):
// Ek `Student(name, marks)` constructor function banao aur uske `prototype` par `isPassed()` method add karo jo `marks >= 40` hone par `true` return kare.
// Write your code here:



// Q12 (Medium):
// Do `Student` instances `s1` aur `s2` banao aur verify karo (`===`) ki dono `Student.prototype.isPassed` ki same memory reference share karte hain.
// Write your code here:



// Q13 (Hard):
// Array ke built-in prototype (`Array.prototype`) ke baare mein check karo:
// `const nums = [1, 2, 3];` mein `nums.push` kahan se aata hai? `Object.getPrototypeOf(nums) === Array.prototype` check karke print karo.
// Write your code here:




// ==========================================
// TOPIC 5: PROTOTYPE CHAIN (Q14 - Q16)
// ==========================================

// Q14 (Easy):
// Ek object `item = { title: "Pen" }` banao aur verify karo ki `item.toString()` kaise kaam karta hai jabki `toString` `item` ke andar define nahi hai.
// Write your code here:



// Q15 (Medium):
// Prototype chain verify karo:
// Ek `Course(title)` constructor se `c1` object banao aur `Object.getPrototypeOf()` use karke step-by-step check karo:
// 1. `c1` ka prototype (`Course.prototype`)
// 2. `Course.prototype` ka prototype (`Object.prototype`)
// 3. `Object.prototype` ka prototype (`null`)
// Write your code here:



// Q16 (Hard):
// Output predict karo (Property Shadowing in Prototype Chain):
// function Bike(model) {
//     this.model = model;
// }
// Bike.prototype.wheels = 2;
// const b1 = new Bike("Pulsar");
// b1.wheels = 3;
// const b2 = new Bike("Apache");
// console.log(b1.wheels, b2.wheels);
// Write your answer here:




// ==========================================
// TOPIC 6: CLASSES & PRIVATE FIELDS # (Q17 - Q20)
// ==========================================

// Q17 (Easy):
// ES6 `class` syntax use karke ek `Rectangle` class banao jisme `width` aur `height` ho, aur ek `getArea()` method ho.
// Write your code here:



// Q18 (Medium):
// Ek `Wallet` class banao jisme ek private field `#money` ho.
// `addMoney(amount)` aur `checkBalance()` methods banao. Verify karo ki `#money` class ke bahar se directly access nahi ho sakta.
// Write your code here:



// Q19 (Medium):
// Prove karo ki JavaScript classes prototype system par hi built hoti hain:
// `typeof Rectangle` print karo aur `Rectangle.prototype.getArea` exist karta hai ya nahi check karo.
// Write your code here:



// Q20 (Hard):
// Ek `UserAccount` class banao jisme private `#password` field ho, aur ek `changePassword(oldPass, newPass)` method ho jo sirf purana password match hone par hi password update kare.
// Write your code here:




// ==========================================
// TOPIC 7: `constructor` METHOD (Q21 - Q22)
// ==========================================

// Q21 (Easy):
// Ek `Order` class banao jiske `constructor(orderId, amount)` mein default value `status = "Pending"` initialize ho, aur `markDelivered()` method status ko `"Delivered"` kare.
// Write your code here:



// Q22 (Medium):
// Output predict karo:
// class Box {
//     constructor(size = 10) {
//         this.size = size;
//     }
// }
// const box1 = new Box();
// const box2 = new Box(25);
// console.log(box1.size, box2.size);
// Write your answer here:




// ==========================================
// TOPIC 8: INHERITANCE (`extends`) (Q23 - Q25)
// ==========================================

// Q23 (Easy):
// Ek parent class `Vehicle` (`brand`, `start()`) aur ek child class `ElectricCar extends Vehicle` (`batteryRange`, `charge()`) banao.
// `ElectricCar` object se dono `start()` aur `charge()` call karo.
// Write your code here:



// Q24 (Medium):
// Ek `Person` class (`name`, `age`) aur usse inherit karne wali `Teacher` class (`subject`, `teach()`) banao.
// `instanceof` operator se check karo ki `teacherObj instanceof Teacher` aur `teacherObj instanceof Person` kya return karte hain.
// Write your code here:



// Q25 (Hard):
// Multi-level inheritance: `LivingThing` -> `Animal` -> `Bird` classes banao jahan har level par ek method ho (`breathe()`, `eat()`, `fly()`).
// `Bird` ka instance banakar teeno methods call karo.
// Write your code here:




// ==========================================
// TOPIC 9: `super` KEYWORD (Q26 - Q28)
// ==========================================

// Q26 (Easy):
// Ek `Shape` class (`color`) aur child class `Circle extends Shape` (`radius`) banao.
// `Circle` ke constructor mein `super(color)` call karke `color` initialize karo.
// Write your code here:



// Q27 (Medium):
// Parent class `Employee` mein `getDetails()` method banao jo name return kare.
// Child class `Manager extends Employee` mein `getDetails()` ko override karo aur `super.getDetails()` call karke usme department bhi add karo.
// Write your code here:



// Q28 (Hard):
// Output / Error predict karo:
// class Parent {
//     constructor(name) {
//         this.name = name;
//     }
// }
// class Child extends Parent {
//     constructor(name, age) {
//         this.age = age;
//         super(name);
//     }
// }
// const c = new Child("Rohan", 12);
// Write your answer here:




// ==========================================
// TOPIC 10: STATIC METHODS (Q29 - Q30)
// ==========================================

// Q29 (Easy):
// Ek `TemperatureConverter` class banao jisme static method `celsiusToFahrenheit(c)` ho (`(c * 9/5) + 32`).
// Bina object banaye class name se call karke print karo.
// Write your code here:



// Q30 (Hard):
// Ek `IDGenerator` class banao jisme ek static property `currentId = 100` aur static method `generateNextId()` ho jo har call par incremented ID (`"ID-101"`, `"ID-102"`, ...) return kare.
// Write your code here:



console.log("JavaScript OOP practice questions loaded successfully.");
console.log("========================================");
