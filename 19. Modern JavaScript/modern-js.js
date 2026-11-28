// ==========================================
// 19. MODERN JAVASCRIPT (ES6+)
// ==========================================
// Topics Covered:
// 1. Destructuring (Array & Object Destructuring, Default Values, Renaming)
// 2. Spread Operator (...) (Array Copy, Array Merge, Object Copy, Object Merge)
// 3. Rest Parameters (...args) (Variable Arguments, Rest vs Spread Difference)
// 4. Optional Chaining (?.) (Safe Nested Property, Array & Method Access)
// 5. Nullish Coalescing Operator (??) (Nullish Coalescing vs Logical OR ||)
// 6. Default Parameters (Function Parameters with Fallback Values)
// 7. for...of Loop (Iterating over Values of Iterables: Arrays, Strings, Sets, Maps)
// 8. for...in Loop (Iterating over Keys/Properties of Objects)
// 9. Map (Key-Value Data Structure, Any Key Types, set, get, has, delete, size, forEach)
// 10. Set (Unique Values Collection, add, has, delete, size, Deduplication)
// 11. ES Modules (Named Export/Import, Default Export/Import, Modular Architecture)
// ==========================================

// 1. DESTRUCTURING :-JavaScript (ES6) ka ek feature hai jisse hum Array ya Object se values ko nikal kar (unpack karke) direct alag-alag variables mein store kar sakte hain. Isse code chhota aur readable banta hai.

// (A) Array Destructuring :- Array ke elements ko unke index position ke according variables mein assign karta hai.
const numbers = [10, 20, 30, 40];

// Purana tareeqa:
// let first = numbers[0];
// let second = numbers[1];

// Modern tareeqa (Destructuring):
const [first, second, third, fourth] = numbers;
console.log("--- 1. Array Destructuring ---");
console.log("First  :", first);  // 10
console.log("Second :", second); // 20
console.log("Third  :", third);  // 30
console.log("Fourth :", fourth); // 40

// Kisi index ko skip karna (comma lagakar):
const [item1, , item3] = ["Apple", "Banana", "Cherry"];
console.log("Skipped element :", item1, item3); // Apple Cherry


// (B) Object Destructuring :- Object se key ke name ke base par values extract karta hai (order matter nahi karta).
const user = {
    name: "Shubham",
    age: 23,
    city: "Indore"
};

// Purana tareeqa:
// let name = user.name;
// let age = user.age;

// Modern tareeqa:
const { name, age, city } = user;
console.log("\n--- Object Destructuring ---");
console.log(`User: ${name}, Age: ${age}, City: ${city}`);


// (C) Default Values :- Agar kisi property ya array element ki value undefined ho, to hum default value set kar sakte hain:
const [x = 5, y = 10] = [100]; // y ki value nahi hai, to default 10 lega
console.log("\n--- Default Values in Destructuring ---");
console.log("x :", x); // 100
console.log("y :", y); // 10

const student = { rollNo: 101, studentName: "Rahul" };
const { rollNo, studentName, grade = "Pending" } = student;
console.log(`Student: ${studentName}, Grade: ${grade}`); // Grade: Pending


// (D) Renaming Variables :- Object destructure karte time property ka naam naye variable name mein change karna:
const personData = {
    first_name: "Aman",
    user_email: "aman@example.com"
};

const { first_name: firstName, user_email: email } = personData;
console.log("\n--- Renaming Variables ---");
console.log("Renamed -> firstName:", firstName); // Aman
console.log("Renamed -> email    :", email);     // aman@example.com



// ==================== 2. SPREAD OPERATOR (...) ====================
// Spread Operator (...) :- Ye array ya object ke elements/properties ko "expand" ya "spread" (kholne) ke liye use hota hai.

// (A) Array Copy (Shallow Copy) :- Array ka reference copy karne ke bajay ek new independent copy banata hai:
const originalFruits = ["Apple", "Mango", "Banana"];
const fruitsCopy = [...originalFruits];

fruitsCopy.push("Orange");
console.log("\n--- 2. Spread Operator: Array Copy ---");
console.log("Original Fruits :", originalFruits); // ["Apple", "Mango", "Banana"] (unchanged)
console.log("Copy Fruits     :", fruitsCopy);     // ["Apple", "Mango", "Banana", "Orange"]


// (B) Array Merge :- Do ya do se zyada arrays ko aasaani se jodna:
const frontEnd = ["HTML", "CSS", "JavaScript"];
const backEnd = ["Node.js", "Express", "MongoDB"];
const fullStack = [...frontEnd, ...backEnd, "Git"];
console.log("\n--- Spread Operator: Array Merge ---");
console.log("Full Stack Skills:", fullStack);


// (C) Object Copy :- Object ki shallow copy banana bina original ko mutate kiye:
const originalUser = { id: 1, role: "Admin" };
const userClone = { ...originalUser };
userClone.role = "User";

console.log("\n--- Spread Operator: Object Copy ---");
console.log("Original User :", originalUser); // { id: 1, role: 'Admin' }
console.log("User Clone    :", userClone);    // { id: 1, role: 'User' }


// (D) Object Merge :- Do objects ko combine karna aur zaroorat padne par properties override karna:
const personalInfo = { name: "Pooja", city: "Bhopal" };
const jobInfo = { designation: "Developer", city: "Indore" }; // city override karegi

const employeeProfile = { ...personalInfo, ...jobInfo, status: "Active" };
console.log("\n--- Spread Operator: Object Merge ---");
console.log("Merged Employee Profile:", employeeProfile);



// ==================== 3. REST PARAMETERS (...args) ======================
// Rest Parameters :- Function ke argument list mein use hota hai. Ye function mein pass kiye gaye multiple remaining arguments ko ek single Array ke roop mein collect kar leta hai.

// (A) Function mein ...args :-
function calculateTotal(...prices) {
    // prices ek array ban jata hai: [100, 250, 400, 50]
    let total = 0;
    for (let price of prices) {
        total += price;
    }
    return total;
}

console.log("\n--- 3. Rest Parameters ---");
console.log("Total Bill 1 : ₹", calculateTotal(100, 200, 300));       // ₹ 600
console.log("Total Bill 2 : ₹", calculateTotal(50, 75, 125, 250, 500)); // ₹ 1000

// Regular parameter ke sath rest parameter (rest hamesha last parameter hona chahiye):
function createTeam(leader, ...members) {
    console.log(`Leader: ${leader}`);
    console.log(`Members: ${members.join(", ")}`);
}
createTeam("Shubham", "Aman", "Rohan", "Pooja");


// (B) Rest aur Spread ka Difference :-
// - Rest Operator: Multiple values ko bundle karke ek array banata hai (Functions params & destructuring me).
// - Spread Operator: Ek array ya object ko unpack / expand karta hai (Function call & Array/Object creation me).
const testNums = [5, 10, 15];
// Spread: Array ko alag-alag arguments mein spread kiya:
console.log("Spread in Math.max:", Math.max(...testNums)); // 15

// Rest: Alag arguments ko array mein collect kiya:
const showRest = (...all) => all;
console.log("Rest collecting items:", showRest(1, 2, 3)); // [1, 2, 3]



// =================== 4. OPTIONAL CHAINING (?.) ======================
// Optional Chaining (?.) :- Agar kisi object ke andar nested property, method ya index exist nahi karta (null ya undefined hai), to ye error throw karne ke bajay safely undefined return kar deta hai. Application crash nahi hoti.

const customer = {
    id: 101,
    name: "Vikram",
    contact: {
        phone: "9876543210"
        // address property yaha nahi hai
    },
    getDiscount: function () {
        return "10% OFF";
    }
};

console.log("\n--- 4. Optional Chaining (?.) ---");

// (A) Nested Objects :
// Purana tareeqa: customer && customer.contact && customer.contact.phone
// Modern tareeqa:
console.log("Phone   :", customer?.contact?.phone);     // 9876543210
console.log("City    :", customer?.address?.city);       // undefined (No TypeError! Safe!)

// (B) Array ke sath basic use:
const orderList = ["Order-1", "Order-2"];
console.log("First Order :", orderList?.[0]); // Order-1
console.log("Tenth Order :", orderList?.[9]); // undefined

// (C) Function / Method ke sath use:
console.log("Discount :", customer.getDiscount?.()); // 10% OFF
console.log("Cashback :", customer.getCashback?.()); // undefined (method exist nahi karta fir bhi crash nahi hua)



// ==================== 5. NULLISH COALESCING OPERATOR (??) ======================
// Nullish Coalescing (??) :- Ye ek logical operator hai jo right-hand side ki value tabhi return karta hai jab left-hand side sirf aur sirf `null` ya `undefined` ho.

// Logical OR (||) vs Nullish Coalescing (??) ka difference :-
// - `||` har falsy value (0, "", false, NaN, null, undefined) par right-hand value return karta hai.
// - `??` sirf `null` aur `undefined` par right-hand value return karta hai. 0 aur "" ko valid maanta hai!

const userSpeed = 0;       // Valid speed 0 km/h hai
const userNickName = "";    // Valid empty string hai
let userLevel;              // undefined

console.log("\n--- 5. Nullish Coalescing (??) vs OR (||) ---");

// Using OR (||) -> 0 aur "" ko bhi invalid maan leta hai:
console.log("Speed with || :", userSpeed || 50);          // 50 (Galat! kyunki 0 ek valid speed thi)
console.log("Nick with ||  :", userNickName || "Guest");  // Guest (Galat!)

// Using Nullish Coalescing (??) -> Only null aur undefined par fallback karta hai:
console.log("Speed with ?? :", userSpeed ?? 50);          // 0 (Sahi!)
console.log("Nick with ??  :", userNickName ?? "Guest");  // "" (Sahi!)
console.log("Level with ?? :", userLevel ?? 1);           // 1 (Fallback kyunki undefined tha)



// =================== 6. DEFAULT PARAMETERS ====================
// Default Parameters :- Function define karte waqt parameters ko default value set kar sakte hain. Jab function call karte time argument pass na kiya jaye ya `undefined` bheja jaye, tab ye default value use hoti hai.

function greetUser(userName = "Guest", greeting = "Namaste") {
    return `${greeting}, ${userName}!`;
}

console.log("\n--- 6. Default Parameters ---");
console.log(greetUser("Shubham", "Good Morning")); // Good Morning, Shubham!
console.log(greetUser("Aman"));                   // Namaste, Aman! (greeting default li)
console.log(greetUser());                         // Namaste, Guest! (dono default li)



// ==================== 7. for...of LOOP= =====================
// for...of Loop :- Ye loop kisi bhi iterable data structure (Array, String, Map, Set) ke har element ki "VALUE" par directly loop karne ke liye use hota hai.

const colors = ["Red", "Green", "Blue"];

console.log("\n--- 7. for...of Loop ---");
console.log("Iterating Array Values:");
for (const color of colors) {
    console.log("Color:", color);
}

// String par for...of:
const siteName = "JS";
console.log("Iterating Characters of String:");
for (const char of siteName) {
    console.log("Char:", char);
}



// =================== 8. for...in LOOP ====================
// for...in Loop :- Ye loop kisi Object ki "KEYS" (properties) ya Array ke "INDEXES" par iterate karne ke liye use hota hai. (Objects ke liye best suited hai).

const car = {
    brand: "Tata",
    model: "Nexon",
    year: 2024
};

console.log("\n--- 8. for...in Loop ---");
console.log("Iterating Object Properties:");
for (const property in car) {
    console.log(`${property} : ${car[property]}`);
}

// NOTE :-
// for...of -> Values ke liye (Arrays, Strings, Maps, Sets par use hota hai)
// for...in -> Keys / Property names ke liye (Objects par use hota hai)



// =============== 9. MAP =================
// Map :- Map JavaScript mein key-value pairs ka ek collection hota hai.
// Object vs Map:
// - Object mein keys sirf String ya Symbol ho sakti hain.
// - Map mein key kisi bhi data type ki ho sakti hai (Number, Boolean, Object, Array, Function).
// - Map insertion order maintain rakhta hai.

console.log("\n--- 9. Map ---");

// (A) Map create karna :
const userRoles = new Map();

// (B) set(key, value) :- Naya pair add karna:
userRoles.set("admin", "Full Access");
userRoles.set(101, "Editor Access");       // Number as key
userRoles.set(true, "Boolean Key Access"); // Boolean as key

// (C) get(key) :- Key se value nikalna:
console.log("Role for 101   :", userRoles.get(101));       // Editor Access
console.log("Role for admin :", userRoles.get("admin"));   // Full Access

// (D) has(key) :- Key exist karti hai ya nahi check karna:
console.log("Has 101?       :", userRoles.has(101));       // true
console.log("Has 'guest'?   :", userRoles.has("guest"));   // false

// (E) size property :- Map mein total kitne items hain:
console.log("Map Size       :", userRoles.size);           // 3

// (F) delete(key) :- Ek pair remove karna:
userRoles.delete(true);
console.log("Size after delete:", userRoles.size);         // 2

// (G) forEach() se iterate karna:
console.log("\nIterating Map with forEach:");
userRoles.forEach((value, key) => {
    console.log(`Key: ${key} -> Value: ${value}`);
});



// =============== 10. SET ===============
// Set :- Set JavaScript mein unique values ka ek collection hota hai. Set mein koi bhi duplicate value store nahi ho sakti.

console.log("\n--- 10. Set ---");

// (A) Set create karna :
const uniqueNumbers = new Set();

// (B) add(value) :- Value add karna:
uniqueNumbers.add(10);
uniqueNumbers.add(20);
uniqueNumbers.add(30);

// (C) Duplicate values ka behavior :- Duplicate value add karne par Set use ignore kar deta hai:
uniqueNumbers.add(10); // Duplicate ignored!
uniqueNumbers.add(20); // Duplicate ignored!

console.log("Set Elements :", uniqueNumbers); // Set(3) { 10, 20, 30 }

// (D) has(value) :- Check karna value exist karti hai ya nahi:
console.log("Has 20?       :", uniqueNumbers.has(20)); // true
console.log("Has 50?       :", uniqueNumbers.has(50)); // false

// (E) size property :- Unique items ka count:
console.log("Set Size      :", uniqueNumbers.size);    // 3

// (F) delete(value) :- Ek item remove karna:
uniqueNumbers.delete(30);
console.log("After deleting 30:", uniqueNumbers);

// Set ka common real-world use: Array se duplicates remove karna:
const rawArray = [1, 2, 2, 3, 4, 4, 5];
const cleanArray = [...new Set(rawArray)];
console.log("Array without duplicates:", cleanArray); // [ 1, 2, 3, 4, 5 ]



// ================== 11. ES MODULES (import / export) ==================
// ES Modules :- JavaScript mein code ko alag-alag reusable files (modules) mein split karne aur ek file se doosri file mein code share karne ka standard tareeqa hai.
// Browser mein `<script type="module" src="...">` ya Node.js mein package.json mein `"type": "module"` set karke use hota hai.

console.log("\n--- 11. ES Modules (Syntax & Concepts) ---");

// Modules ke do mukhya types hote hain:
// 1. Named Export / Import
// 2. Default Export / Import

// (A) Named Export (Ek file se multiple cheezein export karna):
// File: mathUtils.js
// ----------------------------------------
// export const add = (a, b) => a + b;
// export const multiply = (a, b) => a * b;
// export const PI = 3.14159;

// Named Import (Dusri file me):
// ----------------------------------------
// import { add, multiply, PI } from "./mathUtils.js";
// console.log(add(5, 3));      // 8
// console.log(multiply(4, 2)); // 8


// (B) Default Export (Ek file se ek main cheez export karna):
// File: logger.js
// ----------------------------------------
// export default function logMessage(msg) {
//     console.log(`[LOG]: ${msg}`);
// }

// Default Import (Dusri file me bina curly braces ke):
// ----------------------------------------
// import logMessage from "./logger.js";
// logMessage("Server started successfully!");


// (C) Named aur Default dono ek sath use karna:
// File: userModule.js
// ----------------------------------------
// export const userAge = 25;
// export default class User { ... }
//
// Import:
// import User, { userAge } from "./userModule.js";

console.log("ES Modules provide modular, maintainable, and reusable code structure.");
console.log("========================================\n");
