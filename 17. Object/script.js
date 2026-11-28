// ==========================================
// 17. OBJECT
// ==========================================
// Topics Covered:
// 1. What is an Object (Key-Value Pairs, Entity Representation)
// 2. Property Access: Dot Notation vs Bracket Notation
// 3. Adding, Modifying, and Deleting Properties
// 4. Object Methods & 'this' Keyword
// 5. Built-in Object Methods: Object.keys(), Object.values(), Object.entries()
// 6. Object Protection & Copying: Object.freeze(), Object.assign(), Spread Operator (...)
// 7. Iteration: for...in Loop & Object.hasOwn()
// 8. Array of Objects (Real-world API Dataset Shape & Manipulation)
// 9. Optional Chaining (?.) Basics
// ==========================================

// Object :- Object JavaScript mein key-value pairs ka ek collection hota hai. Array mein hum index (0, 1, 2) se data access karte hain, lekin Object mein hum meaningful "keys" (names) se data access karte hain.

// Hamein Object ki zaroorat kyu hai :-
// Agar kisi user ka real-world data represent karna ho:
// let name = "Shubham";
// let age = 22;
// let city = "Indore";
// Ye alag-alag variables relate nahi kar pate.

// Object ke sath :- Ek single entity banti hai:
let user = {
    name: "Shubham",
    age: 22,
    city: "Indore",
    isStudent: true
};
console.log(user);


// Object declare karne ke tareeqe :-
// 1. Object Literal { } (Sabse popular aur best tareeqa)
// 2. new Object() Constructor


// 1. Object Literal :-
// Syntax :-
// let objName = {
//     key1: value1,
//     key2: value2
// };
let student = {
    firstName: "Rahul",
    lastName: "Sharma",
    rollNo: 101,
    marks: 85
};
console.log(student);


// Data Access karne ke do tareeqe :-
// (A) Dot Notation (.)
// (B) Bracket Notation (['key'])

// (A) Dot Notation :-
console.log(student.firstName); // Rahul
console.log(student.marks);     // 85

// (B) Bracket Notation :-
console.log(student["lastName"]); // Sharma
console.log(student["rollNo"]);   // 101

// Bracket notation tab zaroori hota hai jab key mein space ho ya dynamic variable se access karna ho:
let specialObj = { "user address": "Vijay Nagar, Indore" };
console.log(specialObj["user address"]); // Dot notation se error aayega!

let propertyName = "marks";
console.log(student[propertyName]); // 85


// Updating & Adding Properties :-
// Value update karna:
student.marks = 92;

// New property add karna:
student.grade = "A+";
console.log(student);


// Deleting Property :-
// delete keyword se object ki koi bhi property remove kar sakte hain:
delete student.lastName;
console.log(student);


// Nested Object :- Ek object ke andar doosra object:
let employee = {
    id: 101,
    name: "Aman",
    salary: 45000,
    address: {
        city: "Bhopal",
        state: "MP",
        pincode: 462001
    },
    skills: ["HTML", "CSS", "JavaScript"]
};

console.log(employee.address.city); // Bhopal
console.log(employee.skills[2]);     // JavaScript


// Methods inside Object :- Jab kisi function ko object ke andar define karte hain to use "Method" kehte hain.
let person = {
    name: "Pooja",
    greet: function () {
        console.log("Hello, good morning!");
    },
    // this keyword: current object ko refer karta hai
    introduce: function () {
        console.log(`My name is ${this.name}`);
    }
};
person.greet();
person.introduce();


// Important Object Methods :-
let car = {
    brand: "Tata",
    model: "Harrier",
    year: 2024,
    color: "Black"
};

// 1. Object.keys() :- Saari keys ka array return karta hai
console.log(Object.keys(car));
// [ 'brand', 'model', 'year', 'color' ]

// 2. Object.values() :- Saari values ka array return karta hai
console.log(Object.values(car));
// [ 'Tata', 'Harrier', 2024, 'Black' ]

// 3. Object.entries() :- [key, value] pairs ka array return karta hai
console.log(Object.entries(car));

// 4. Object.freeze() :- Object ko completely lock kar deta hai (na add, na delete, na update)
let settings = {
    theme: "dark"
};
Object.freeze(settings);
settings.theme = "light"; // Change nahi hoga!
console.log(settings.theme); // dark

// 5. Object.assign() ya Spread Operator (...) se copy karna:
let carCopy = { ...car, price: "20 Lakh" };
console.log(carCopy);


// ==========================================
// 6. for...in LOOP & Object.hasOwn()
// ==========================================
// Object ki keys iterate karne ke liye for...in loop use hota hai:
let laptop = {
    brand: "Apple",
    model: "MacBook Air",
    processor: "M2"
};

console.log("\n--- Iterating Object Keys with for...in ---");
for (let key in laptop) {
    // Object.hasOwn(obj, key) verify karta hai ki key object ki apni hai, prototype ki nahi:
    if (Object.hasOwn(laptop, key)) {
        console.log(`${key} : ${laptop[key]}`);
    }
}


// ==========================================
// 7. ARRAY OF OBJECTS (REAL API DATASET SHAPE)
// ==========================================
// Real world web apps & APIs me data hamesha Array of Objects format me hota hai:
const products = [
    { id: 101, title: "Laptop", price: 60000, category: "Electronics" },
    { id: 102, title: "Shoes", price: 2500, category: "Fashion" },
    { id: 103, title: "Headphones", price: 1500, category: "Electronics" }
];

console.log("\n--- Array of Objects Practice ---");
// 1. Filter expensive electronics (price > 2000):
let filteredProducts = products.filter(p => p.price > 2000);
console.log("Expensive Products:", filteredProducts);

// 2. Extract product names using map():
let productNames = products.map(p => p.title);
console.log("Product Names:", productNames);

// 3. Find specific item:
let foundProduct = products.find(p => p.id === 102);
console.log("Found ID 102:", foundProduct.title);


// ==========================================
// 8. OPTIONAL CHAINING (?.)
// ==========================================
// Agar koi nested property missing ho, to application crash hone se bachata hai aur safe undefined return karta hai:
let customer = {
    name: "Aman",
    contact: {
        email: "aman@example.com"
        // address missing hai
    }
};

// Without Optional Chaining: customer.address.city -> ❌ TypeError: Cannot read properties of undefined!
// With Optional Chaining:
console.log("\n--- Optional Chaining ---");
console.log("City:", customer?.address?.city); // undefined (Safe! No crash)
console.log("Email:", customer?.contact?.email); // aman@example.com