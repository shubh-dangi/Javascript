// ==========================================
// 23. JAVASCRIPT OOP PRACTICE
// ==========================================
// Topics Covered in Practice Set:
// Topic 1: 'this' Keyword (Q1 - Q4)
// Topic 2: Constructor Functions (Q5 - Q7)
// Topic 3: Prototypes (Q8 - Q10)
// Topic 4: Prototype Chain (Q11 - Q13)
// Topic 5: Classes & Private Fields # (Q14 - Q17)
// Topic 6: constructor Method (Q18 - Q19)
// Topic 7: Inheritance (extends) (Q20 - Q22)
// Topic 8: super Keyword (Q23 - Q25)
// Topic 9: Static Methods (Q26 - Q27)
// Total Questions: 27 (Arranged Easy to Hard)
// ==========================================
// Instructions:
// - Har question ke niche apna code ya output prediction likhein.
// - Solutions include nahi hain, khud attempt karein.

// ==========================================
// TOPIC 1: `this` KEYWORD (Q1 - Q4)
// ==========================================

// Q1 (Easy):
// Ek `book` object banao jisme `title`, `author`, aur ek method `getSummary()` ho jo `this` keyword use karke `"<title> by <author>"` print kare.
// Write your code here:
const book = {
    title: "The Art Of Man",
    author: "Luis Ant",
    getsumr: function () {
        console.log("Hello, From Book Author :- ", this.author, " And Title is :- ", this.title);
    }
}
console.log(book.getsumr());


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
// undefined
// dell


// Q3 (Medium):
// Ek `timer` object banao jisme `name: "Countdown"` aur `start()` method ho.
// `start()` ke andar ek arrow function use karke `this.name` print karo aur dekho arrow function lexical `this` kaise preserve karta hai.
// Write your code here:
const timer = {
    name: "Countdown",
    start: function () {
        let namenik = () => {
            console.log(this.name);
        };
        return namenik;
    }
}
const result = timer.start();
result();


// Q4 (Hard):
// // Output predict karo (Regular function vs Arrow function as object method):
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
// "Shubham"
// undefined


// ==========================================
// TOPIC 2: CONSTRUCTOR FUNCTIONS (Q5 - Q7)
// ==========================================

// Q5 (Easy):
// Ek `Mobile(brand, price)` constructor function banao aur `new` keyword use karke 2 mobile objects create aur print karo.
// Write your code here:
function Mobile(brand, price) {
    this.brand = brand;
    this.price = price;
}
const mob1 = new Mobile("Ramma", 30000);
const mob2 = new Mobile("Arav", 450000);
console.log("Brand :- ", mob1.brand, " Price :- ", mob1.price);
console.log("Brand :- ", mob2.brand, " Price :- ", mob2.price);
new Employee("Aman", 20000)


// Q6 (Medium):
// Ek `Employee(name, salary)` constructor function banao jisme ek method `getAnnualSalary()` bhi ho jo `salary * 12` return kare.
// Write your code here:
function Employee(name, salary) {
    this.name = name;
    this.salary = salary;
    this.getAnnualSalary = () => {
        console.log("Your Salary Is :- ", salary * 12);
    }
}
const sal = new Employee("Aman", 20000);
sal.getAnnualSalary();


// Q7 (Medium):
// Output predict karo (Agar constructor function ko bina `new` keyword ke call kiya jaye to kya hoga?):
// function Person(name) {
//     this.name = name;
// }
// const p1 = new Person("Rahul");
// const p2 = Person("Vikram");
// console.log(p1);
// console.log(p2);
// Write your answer here:
//function:{person:rahul}
// undefined



// ==========================================
// TOPIC 3: PROTOTYPES (Q8 - Q10)
// ==========================================

// Q8 (Easy):
// Ek `Student(name, marks)` constructor function banao aur uske `prototype` par `isPassed()` method add karo jo `marks >= 40` hone par `true` return kare.
// Write your code here:
function Student(name, marks) {
    this.name = name;
    this.marks = marks;
}
Student.prototype.isPassed = function () {
    if (this.marks >= 40) {
        return console.log(`${this.name}'s Marks is ${this.marks} Ans ${this.name} is passed out`);
    }
    else {
        return console.log(`${this.name}'s Marks is ${this.marks} Ans ${this.name} is failed out`);
    }
};
const aman = new Student("Aman", 41);
const Ram = new Student("Ram", 20);
aman.isPassed();
Ram.isPassed();


// Q9 (Medium):
// Do `Student` instances `s1` aur `s2` banao aur verify karo (`===`) ki dono `Student.prototype.isPassed` ki same memory reference share karte hain.
// Write your code here:
const s1 = new Student("Riya", 85);
const s2 = new Student("Karan", 35);
console.log(s1.isPassed === s2.isPassed);
console.log(s1.isPassed === Student.prototype.isPassed);



// Q10 (Hard):
// Array ke built-in prototype (`Array.prototype`) ke baare mein check karo:
// `const nums = [1, 2, 3];` mein `nums.push` kahan se aata hai? `Object.getPrototypeOf(nums) === Array.prototype` check karke print karo.
// Write your code here:
const nums = [1, 2, 3];
console.log(Object.getPrototypeOf(nums) === Array.prototype);
console.log(nums.push === Array.prototype.push);




// ==========================================
// TOPIC 4: PROTOTYPE CHAIN (Q11 - Q13)
// ==========================================

// Q11 (Easy):
// Ek object `item = { title: "Pen" }` banao aur verify karo ki `item.toString()` kaise kaam karta hai jabki `toString` `item` ke andar define nahi hai.
// Write your code here:
const item = { title: "Pen" };
console.log(item.hasOwnProperty("toString"));
console.log(Object.getPrototypeOf(item) === Object.prototype);
console.log(item.toString === Object.prototype.toString);
console.log(item.toString());



// Q12 (Medium):
// Prototype chain verify karo:
// Ek `Course(title)` constructor se `c1` object banao aur `Object.getPrototypeOf()` use karke step-by-step check karo:
// 1. `c1` ka prototype (`Course.prototype`)
// 2. `Course.prototype` ka prototype (`Object.prototype`)
// 3. `Object.prototype` ka prototype (`null`)
// Write your code here:
function Course(title) {
    this.title = title;
}
const c1 = new Course("JavaScript");
const proto1 = Object.getPrototypeOf(c1);
const proto2 = Object.getPrototypeOf(proto1);
const proto3 = Object.getPrototypeOf(proto2);
console.log(proto1 === Course.prototype);
console.log(proto2 === Object.prototype);
console.log(proto3);



// Q13 (Hard):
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
// 3 2




// ==========================================
// TOPIC 5: CLASSES & PRIVATE FIELDS # (Q14 - Q17)
// ==========================================

// Q14 (Easy):
// ES6 `class` syntax use karke ek `Rectangle` class banao jisme `width` aur `height` ho, aur ek `getArea()` method ho.
// Write your code here:
class Rectangle {
    constructor(width, height) {
        this.width = width;
        this.height = height;
    }
    getArea() {
        return this.width * this.height;
    }
}
const rect = new Rectangle(10, 5);
console.log(rect.getArea());



// Q15 (Medium):
// Ek `Wallet` class banao jisme ek private field `#money` ho.
// `addMoney(amount)` aur `checkBalance()` methods banao. Verify karo ki `#money` class ke bahar se directly access nahi ho sakta.
// Write your code here:
class Wallet {
    #money = 0;
    addMoney(amount) {
        if (amount > 0) {
            this.#money += amount;
        }
    }
    checkBalance() {
        return this.#money;
    }
}
const myWallet = new Wallet();
myWallet.addMoney(500);
console.log(myWallet.checkBalance());
// console.log(myWallet.#money); // SyntaxError: Private field '#money' must be declared in an enclosing class



// Q16 (Medium):
// Prove karo ki JavaScript classes prototype system par hi built hoti hain:
// `typeof Rectangle` print karo aur `Rectangle.prototype.getArea` exist karta hai ya nahi check karo.
// Write your code here:
console.log(typeof Rectangle);
console.log(typeof Rectangle.prototype.getArea === "function");
console.log(rect.getArea === Rectangle.prototype.getArea);



// Q17 (Hard):
// Ek `UserAccount` class banao jisme private `#password` field ho, aur ek `changePassword(oldPass, newPass)` method ho jo sirf purana password match hone par hi password update kare.
// Write your code here:
class UserAccount {
    #password;
    constructor(username, password) {
        this.username = username;
        this.#password = password;
    }
    changePassword(oldPass, newPass) {
        if (this.#password === oldPass) {
            this.#password = newPass;
            console.log("Password updated successfully.");
        } else {
            console.log("Incorrect old password.");
        }
    }
}
const acc = new UserAccount("shubham", "1234");
acc.changePassword("0000", "5678");
acc.changePassword("1234", "5678");




// ==========================================
// TOPIC 6: `constructor` METHOD (Q18 - Q19)
// ==========================================

// Q18 (Easy):
// Ek `Order` class banao jiske `constructor(orderId, amount)` mein default value `status = "Pending"` initialize ho, aur `markDelivered()` method status ko `"Delivered"` kare.
// Write your code here:
class Order {
    constructor(orderId, amount) {
        this.orderId = orderId;
        this.amount = amount;
        this.status = "Pending";
    }
    markDelivered() {
        this.status = "Delivered";
    }
}
const order1 = new Order(101, 499);
console.log(order1.status);
order1.markDelivered();
console.log(order1.status);



// Q19 (Medium):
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
// 10 25




// ==========================================
// TOPIC 7: INHERITANCE (`extends`) (Q20 - Q22)
// ==========================================

// Q20 (Easy):
// Ek parent class `Vehicle` (`brand`, `start()`) aur ek child class `ElectricCar extends Vehicle` (`batteryRange`, `charge()`) banao.
// `ElectricCar` object se dono `start()` aur `charge()` call karo.
// Write your code here:
class Vehicle {
    constructor(brand) {
        this.brand = brand;
    }
    start() {
        console.log(`${this.brand} is starting...`);
    }
}
class ElectricCar extends Vehicle {
    constructor(brand, batteryRange) {
        super(brand);
        this.batteryRange = batteryRange;
    }
    charge() {
        console.log(`${this.brand} is charging (Range: ${this.batteryRange} km).`);
    }
}
const ev = new ElectricCar("Tata", 450);
ev.start();
ev.charge();



// Q21 (Medium):
// Ek `Person` class (`name`, `age`) aur usse inherit karne wali `Teacher` class (`subject`, `teach()`) banao.
// `instanceof` operator se check karo ki `teacherObj instanceof Teacher` aur `teacherObj instanceof Person` kya return karte hain.
// Write your code here:
class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
}
class Teacher extends Person {
    constructor(name, age, subject) {
        super(name, age);
        this.subject = subject;
    }
    teach() {
        console.log(`${this.name} is teaching ${this.subject}.`);
    }
}
const teacherObj = new Teacher("Meera", 32, "JavaScript");
teacherObj.teach();
console.log(teacherObj instanceof Teacher);
console.log(teacherObj instanceof Person);



// Q22 (Hard):
// Multi-level inheritance: `LivingThing` -> `Animal` -> `Bird` classes banao jahan har level par ek method ho (`breathe()`, `eat()`, `fly()`).
// `Bird` ka instance banakar teeno methods call karo.
// Write your code here:
class LivingThing {
    breathe() {
        console.log("Breathing...");
    }
}
class Animal extends LivingThing {
    eat() {
        console.log("Eating...");
    }
}
class Bird extends Animal {
    fly() {
        console.log("Flying...");
    }
}
const sparrow = new Bird();
sparrow.breathe();
sparrow.eat();
sparrow.fly();




// ==========================================
// TOPIC 8: `super` KEYWORD (Q23 - Q25)
// ==========================================

// Q23 (Easy):
// Ek `Shape` class (`color`) aur child class `Circle extends Shape` (`radius`) banao.
// `Circle` ke constructor mein `super(color)` call karke `color` initialize karo.
// Write your code here:
class Shape {
    constructor(color) {
        this.color = color;
    }
}
class Circle extends Shape {
    constructor(color, radius) {
        super(color);
        this.radius = radius;
    }
}
const circle1 = new Circle("Red", 7);
console.log(circle1.color, circle1.radius);



// Q24 (Medium):
// Parent class `Employee` mein `getDetails()` method banao jo name return kare.
// Child class `Manager extends Employee` mein `getDetails()` ko override karo aur `super.getDetails()` call karke usme department bhi add karo.
// Write your code here:
{
    class Employee {
        constructor(name) {
            this.name = name;
        }
        getDetails() {
            return `Name: ${this.name}`;
        }
    }
    class Manager extends Employee {
        constructor(name, department) {
            super(name);
            this.department = department;
        }
        getDetails() {
            return `${super.getDetails()}, Department: ${this.department}`;
        }
    }
    const mgr = new Manager("Ankit", "Engineering");
    console.log(mgr.getDetails());
}



// Q25 (Hard):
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
// ReferenceError: Must call super constructor in derived class before accessing 'this' or returning from derived constructor




// ==========================================
// TOPIC 9: STATIC METHODS (Q26 - Q27)
// ==========================================

// Q26 (Easy):
// Ek `TemperatureConverter` class banao jisme static method `celsiusToFahrenheit(c)` ho (`(c * 9/5) + 32`).
// Bina object banaye class name se call karke print karo.
// Write your code here:
class TemperatureConverter {
    static celsiusToFahrenheit(c) {
        return (c * 9 / 5) + 32;
    }
}
console.log(TemperatureConverter.celsiusToFahrenheit(25));



// Q27 (Hard):
// Ek `IDGenerator` class banao jisme ek static property `currentId = 100` aur static method `generateNextId()` ho jo har call par incremented ID (`"ID-101"`, `"ID-102"`, ...) return kare.
// Write your code here:
class IDGenerator {
    static currentId = 100;
    static generateNextId() {
        this.currentId += 1;
        return `ID-${this.currentId}`;
    }
}
console.log(IDGenerator.generateNextId());
console.log(IDGenerator.generateNextId());
