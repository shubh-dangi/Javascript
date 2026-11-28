// ==========================================
// 3. PRIMITIVE DATA TYPES
// ==========================================
// Topics Covered:
// 1. Primitive Data Types Definition & Characteristics
// 2. 7 Primitive Types: String, Number, BigInt, Boolean, Undefined, Null, Symbol
// 3. Special Number Values: NaN (Not-a-Number) & Infinity
// 4. String Immutability & Common Methods (length, toUpperCase, toLowerCase, slice, trim)
// 5. Primitive vs Non-Primitive: Pass by Value vs Pass by Reference
// ==========================================

// Primitive Data Types :- Aisi basic value jo JavaScript mein ek single, fundamental value represent karti hai.

// JavaScript ke 7 primitive data types:

// 1. String
// 2. Number
// 3. BigInt
// 4. Boolean
// 5. Undefined
// 6. Null
// 7. Symbol

// 1. String :- Text/data ko represent karta hai.

// let name = "Shubham";
// let city = 'Ahmedabad';
// let message = `Hello World`;

// All are strings.

// console.log("Hello");
// console.log("123");

// Important:

// 123     // Number
// "123"   // String

// String concatenation
// let firstName = "Shubham";
// let lastName = "Dangi";

// console.log(firstName + " " + lastName);

// Output:  Shubham Dangi

// Remember
// "Hello" → String
// "500"   → String
// 'India' → String

// 2. Number :- JavaScript mein normal numeric values ke liye Number use hota hai.

// Integer :-
// let age = 22;
// let score = 100;

// Decimal :-
// let price = 99.99;
// let rating = 4.5;

// Negative :-
// let temperature = -10;

// Special Number values :-
// let result = NaN;
// let value = Infinity;
// let negative = -Infinity;

// NaN ka meaning: Not-a-Number

// Example:
// console.log("hello" / 2);
// Output: NaN

// Infinity:
// console.log(10 / 0);
// Output: Infinity

// 3. BigInt :- Jab bahut bade integers ko represent karna ho, BigInt use kar sakte hain.

// Example:

// let bigNumber = 123456789012345678901234567890n;

// Notice last mein n Hai. Ye BigInt literal ko indicate karta hai.

// console.log(bigNumber);

// Output:- 123456789012345678901234567890n

// Number vs BigInt
// let a = 100;
// let b = 100n;
// 100  → Number
// 100n → BigInt

// ⚠️ Number aur BigInt ko normally directly mix nahi karna:

// 10 + 10n

// ❌ TypeError :- Pehle same type mein convert/handle karna padta hai.

// 4. Boolean :- Boolean ke sirf 2 possible values hote hain true or false.

// Example:
// let isLoggedIn = true;
// let isAdmin = false;

// Boolean mostly conditions/state represent karne ke liye use hota hai.

// let isOnline = true;

// if (isOnline) {
//     console.log("User is online");
// }

// Output: User is online

// 5. Undefined :- undefined ka matlab roughly Variable exist karta hai, lekin usko abhi koi value assign nahi hui.

// Example:-
// let username;
// console.log(username);

// Output:undefined

// Yahan:
// username → undefined //Explicitly bhi ho sakta hai
// let value = undefined; //But normally unnecessary hai.

// 6. Null :- Intentionally no value / empty value.

// Example:
// let selectedUser = null;

// Meaning: selectedUser → currently no user

// Baad mein: selectedUser = "Shubham";

// 7. Symbol :-Symbol unique value create karne ke liye use hota hai.

// const id = Symbol("id");

// Har Symbol unique hota hai.

// const id1 = Symbol("id");
// const id2 = Symbol("id");

// console.log(id1 === id2);

// Output:false

// Even though description same hai:

// Symbol("id")
// Symbol("id")

// dono different unique symbols hain.

// Basic use

// Objects ke unique property keys ke liye Symbol use kiya ja sakta hai:

// const userId = Symbol("userId");

// const user = {
//     name: "Shubham",
//     [userId]: 101
// };

// Symbol advanced topic hai, so abhi main thing yaad rakho: Symbol → unique identifier/value.


// ==========================================
// 8. STRING IMMUTABILITY & COMMON METHODS
// ==========================================
// String immutable hoti hai: Ek baar string ban gayi, to uske individual characters change nahi ho sakte.

let greeting = "hello";
greeting[0] = "H"; // ❌ Ye kaam nahi karega, error bhi nahi dega (silent fail)
console.log(greeting); // Output: "hello" (change nahi hua!)

// Agar change karna ho, to nayi string re-assign karni padti hai:
greeting = "H" + greeting.slice(1);
console.log(greeting); // Output: "Hello"

// Common String Properties & Methods:
let msg = "  JavaScript Rocks!  ";
console.log("Length:", msg.length); // 21
console.log("Index 2:", msg[2]); // J
console.log("Trimmed:", msg.trim()); // "JavaScript Rocks!" (extra spaces removed)
console.log("Uppercase:", msg.toUpperCase()); // "  JAVASCRIPT ROCKS!  "
console.log("Lowercase:", msg.toLowerCase()); // "  javascript rocks!  "
console.log("Includes 'Script':", msg.includes("Script")); // true
console.log("Slice (2, 12):", msg.trim().slice(0, 10)); // "JavaScript"


// ========================================================
// 9. PRIMITIVE VS NON-PRIMITIVE (PASS BY VALUE VS REFERENCE)
// ========================================================
// Primitives (Stack Memory) -> "Pass by Value" (Original copy safe rehti hai)
let x = 10;
let y = x; // y ko x ki VALUE ki copy mili
y = 20;    // y change kiya, x par koi asar nahi padega
console.log("x:", x); // 10
console.log("y:", y); // 20

// Non-Primitives / Reference Types (Heap Memory) -> "Pass by Reference" (Same memory address share karte hain)
let person1 = { name: "Shubham" };
let person2 = person1; // person2 ko memory ADDRESS ka reference mila
person2.name = "Rahul"; // person2 me change kiya toh person1 bhi change ho gaya!
console.log("person1:", person1.name); // "Rahul"
console.log("person2:", person2.name); // "Rahul"

