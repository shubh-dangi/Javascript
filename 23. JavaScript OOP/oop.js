// ==========================================
// 23. JAVASCRIPT OOP (OBJECT-ORIENTED PROGRAMMING)
// ==========================================
// Topics Covered:
// 1. 'this' Keyword (Object Method, Standalone Function, 'new', Arrow Function)
// 2. call(), apply(), and bind() (Explicit 'this' Binding)
// 3. Constructor Functions (Syntax, 'new' Keyword, Initializing Properties)
// 4. Prototypes (.prototype, Shared Methods, Memory Efficiency)
// 5. Prototype Chain ([[Prototype]], Lookup, Object.prototype, null)
// 6. Classes (ES6 Class Syntax, Prototype-based, Private Fields #)
// 7. constructor Method (Initializing Class Instance Properties)
// 8. Inheritance (extends, Child Class, Reusing Parent Behavior)
// 9. super Keyword (super() Constructor, super.method() Calls)
// 10. Static Methods (static Keyword, Class-level Utility Methods)
// ==========================================

// =============== 1. `this` KEYWORD ================
// `this` :- JavaScript mein `this` ek special keyword hai jo current execution context (kis object ne function ko call kiya hai) ko refer karta hai.
// (A) `this` inside an Object Method :- Jab kisi object ke method ko call kiya jata hai, to `this` us object ko refer karta hai.
const student = {
    name: "Shubham",
    course: "JavaScript",
    introduce: function () {
        console.log(`Hi, I am ${this.name} learning ${this.course}.`);
    }
};
student.introduce(); // Hi, I am Shubham learning JavaScript.


// (B) `this` in a Standalone Function :- Normal function mein (non-strict mode mein) `this` global object (`window` browser mein / `global` Node.js mein) ko refer karta hai.Strict mode ("use strict") mein standalone function ke andar `this` `undefined` hota hai.
function showThis() {
    console.log("Standalone function this type:", typeof this);
}
showThis();


// (C) `this` with `new` :-Jab function ko `new` keyword ke sath call karte hain, to `this` naye create hue empty object `{}` ko refer karta hai.
function Car(brand) {
    this.brand = brand;
}
const myCar = new Car("Tata");
console.log("this with new:", myCar.brand); // Tata


// (D) Lexical `this` in Arrow Functions :- Arrow functions ka apna khud ka `this` nahi hota! Wo apne surrounding (lexical/parent) scope ka `this` inherit karte hain.
const team = {
    teamName: "Alpha",
    members: ["Aman", "Rohan"],
    showMembers: function () {
        // Yahan `this` team object hai. Arrow function wahi `this` use karega:
        this.members.forEach((member) => {
            console.log(`${member} is in Team ${this.teamName}`);
        });
    }
};
team.showMembers();



// =============== 2. call(), apply(), AND bind() ===============
// Kabhi-kabhi hum kisi function ko kisi specific object ke sath explicitly bind/call karna chahte hain. Iske liye call, apply aur bind use hote hain.
function printDetails(city, country) {
    console.log(`${this.name} lives in ${city}, ${country}.`);
}

const person1 = { name: "Pooja" };
const person2 = { name: "Vikram" };

// (A) call() :-
// Function ko turant invoke karta hai. Pehla argument `this` object hota hai, aur baki arguments comma (,) se pass hote hain.
printDetails.call(person1, "Indore", "India"); // Pooja lives in Indore, India.

// (B) apply() :-
// Bilkul `call()` jaisa hai, bas difference ye hai ki extra arguments ek Array `[ ]` mein pass kiye jate hain.
printDetails.apply(person2, ["Bhopal", "India"]); // Vikram lives in Bhopal, India.

// (C) bind() :-
// Function ko turant call NAHI karta! Ye ek NAYA function return karta hai jisme `this` permanently bind hota hai.
// Aap us bound function ko baad mein kabhi bhi call kar sakte hain.
const boundPerson1 = printDetails.bind(person1, "Pune", "India");
boundPerson1(); // Pooja lives in Pune, India.



// ==========================================
// 3. CONSTRUCTOR FUNCTIONS
// ==========================================
// Constructor Function :- Ek blueprint (template) function hota hai jisse hum ek jaise multiple objects bana sakte hain.
// Convention: Constructor function ka naam Capital letter se start hota hai (e.g., User, Product).

console.log("\n--- 3. Constructor Functions ---");

function User(username, email) {
    // `new` lagane par JS automatically:
    // 1. Ek naya empty object `{}` banata hai (`this = {}`).
    // 2. Us object ko constructor ke prototype se link karta hai.
    // 3. Properties initialize karta hai.
    // 4. `this` ko automatically return karta hai.
    this.username = username;
    this.email = email;
}

const user1 = new User("shubham_d", "shubham@example.com");
const user2 = new User("aman_k", "aman@example.com");

console.log("User 1:", user1.username, "|", user1.email);
console.log("User 2:", user2.username, "|", user2.email);



// ==========================================
// 4. PROTOTYPES
// ==========================================
// Prototype :- Har constructor function ke paas ek `prototype` property hoti hai (jo ek object hai).
// Agar hum methods ko constructor ke andar `this.method = ...` likhein, to har naye object ke liye us method ki ek alag copy memory mein banegi.
// Lekin agar hum method ko `Constructor.prototype` par add karein, to saare objects sirf EK hi shared method ko use karte hain -> Memory save hoti hai!

console.log("\n--- 4. Prototypes ---");

function Product(name, price) {
    this.name = name;
    this.price = price;
}

// Shared method prototype par add karna (Memory Efficient!):
Product.prototype.getInfo = function () {
    return `${this.name} costs ₹${this.price}`;
};

const laptop = new Product("Laptop", 55000);
const mouse = new Product("Mouse", 800);

console.log(laptop.getInfo()); // Laptop costs ₹55000
console.log(mouse.getInfo());  // Mouse costs ₹800

// Proof ki dono objects ek hi shared method use kar rahe hain:
console.log("Same method reference?", laptop.getInfo === mouse.getInfo); // true



// ==========================================
// 5. PROTOTYPE CHAIN
// ==========================================
// Prototype Chain :- Har JavaScript object ke paas ek hidden internal link `[[Prototype]]` (jise `Object.getPrototypeOf(obj)` se dekh sakte hain) hota hai.
// Jab hum kisi object par koi property ya method access karte hain:
// 1. JS pehle object ke andar khud check karta hai.
// 2. Agar wahan nahi milta, to uske `[[Prototype]]` (e.g., Product.prototype) mein dekhta hai.
// 3. Wahan bhi nahi milta, to `Object.prototype` mein dekhta hai (jahan `toString()`, `hasOwnProperty()` hote hain).
// 4. `Object.prototype` ke baad chain `null` par khatam ho jaati hai. Agar tab bhi na mile, to `undefined` milta hai.

console.log("\n--- 5. Prototype Chain ---");

console.log("laptop has 'name'?", laptop.hasOwnProperty("name")); // true (hasOwnProperty Object.prototype se mila!)
console.log("laptop.__proto__ === Product.prototype?", Object.getPrototypeOf(laptop) === Product.prototype); // true
console.log("Product.prototype.__proto__ === Object.prototype?", Object.getPrototypeOf(Product.prototype) === Object.prototype); // true
console.log("Object.prototype.__proto__:", Object.getPrototypeOf(Object.prototype)); // null (Chain ends at null!)



// ==========================================
// 6. CLASSES (ES6) & 7. `constructor`
// ==========================================
// Class :- ES6 mein `class` keyword introduce hua jo objects aur inheritance banane ka clean aur modern syntax deta hai.
// Important: Behind the scenes, JavaScript classes bhi Prototype system par hi kaam karti hain (Syntactic Sugar).

console.log("\n--- 6. Classes & 7. constructor ---");

class BankAccount {
    // Private field (`#` se start hota hai): Class ke bahar se directly access ya modify nahi kiya ja sakta.
    #balance;

    // `constructor` method :- Jab `new BankAccount(...)` call hota hai, ye automatically run hota hai aur properties initialize karta hai.
    constructor(ownerName, initialBalance) {
        this.ownerName = ownerName;   // Public property
        this.#balance = initialBalance; // Private property
    }

    // Class Method (Automatically BankAccount.prototype par store hota hai):
    deposit(amount) {
        if (amount > 0) {
            this.#balance += amount;
            console.log(`₹${amount} deposited. New Balance: ₹${this.#balance}`);
        }
    }

    getBalance() {
        return `${this.ownerName}'s Balance: ₹${this.#balance}`;
    }
}

const account1 = new BankAccount("Shubham", 5000);
account1.deposit(1500); // ₹1500 deposited. New Balance: ₹6500
console.log(account1.getBalance()); // Shubham's Balance: ₹6500
// console.log(account1.#balance); // SyntaxError: Private field '#balance' must be declared in an enclosing class



// ==========================================
// 8. INHERITANCE (`extends`) & 9. `super`
// ==========================================
// Inheritance :- Ek class (Child Class) doosri class (Parent Class) ki properties aur methods ko reuse (inherit) kar sakti hai `extends` keyword ke through.
// `super` :-
// - `super()` : Child class ke constructor ke andar parent class ke constructor ko call karne ke liye use hota hai (`this` use karne se pehle `super()` call karna zaroori hai).
// - `super.method()` : Parent class ke kisi method ko child class ke andar call karne ke liye use hota hai.

console.log("\n--- 8. Inheritance & 9. super ---");

// Parent Class:
class Animal {
    constructor(name) {
        this.name = name;
    }

    speak() {
        console.log(`${this.name} makes a sound.`);
    }
}

// Child Class:
class Dog extends Animal {
    constructor(name, breed) {
        super(name); // Parent class (Animal) ka constructor call kiya
        this.breed = breed;
    }

    // Method Overriding + super.method() use:
    speak() {
        super.speak(); // Parent ka speak() bhi run kiya
        console.log(`${this.name} (${this.breed}) barks: Woof!`);
    }
}

const dog1 = new Dog("Bruno", "Labrador");
dog1.speak();
// Output:
// Bruno makes a sound.
// Bruno (Labrador) barks: Woof!



// ==========================================
// 10. STATIC METHODS
// ==========================================
// Static Method :- `static` keyword se banaya gaya method directly Class se attach hota hai, na ki uske instances (objects) se.
// Ise `ClassName.methodName()` se call kiya jata hai. Objects par ise call nahi kar sakte.
// Utility / helper functions banane ke liye best hota hai.

console.log("\n--- 10. Static Methods ---");

class MathHelper {
    static add(a, b) {
        return a + b;
    }

    static isEven(num) {
        return num % 2 === 0;
    }
}

// Class ke naam se call karna:
console.log("Static add(10, 20):", MathHelper.add(10, 20)); // 30
console.log("Static isEven(8) :", MathHelper.isEven(8));   // true

// Instance bana kar call karne par error aayega:
const helperObj = new MathHelper();
// console.log(helperObj.add(5, 5)); // TypeError: helperObj.add is not a function

console.log("\n========================================");
