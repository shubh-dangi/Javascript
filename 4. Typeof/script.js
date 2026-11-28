// ==========================================
// 4. TYPEOF
// ==========================================
// Topics Covered:
// 1. What is typeof Operator (Unary Operator)
// 2. Type Checking for: String, Number, Boolean, Undefined, BigInt, Symbol, Function
// 3. JavaScript Quirk: typeof null === "object"
// 4. Practical use cases of typeof in conditional checks
// ==========================================

// typeof :- typeof JavaScript ka unary operator hai jo kisi value ka data type batata hai.

console.log(typeof "Hello"); //string
console.log(typeof 100); //number
console.log(typeof 10.5); //number
console.log(typeof true); //boolean
console.log(typeof undefined); //undefined
console.log(typeof null); //object
console.log(typeof 10n); //bigint
console.log(typeof Symbol("id")); //symbol
console.log(typeof {}); //object
console.log(typeof []); //object
console.log(typeof function () {}); //function
console.log(typeof NaN); //number
console.log(typeof Infinity); //number
