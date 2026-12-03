// ==========================================
// 25. ERROR HANDLING & DEBUGGING PRACTICE
// ==========================================
// Topics Covered in Practice Set:
// Topic 1: Syntax, Runtime & Logical Errors (Q1 - Q7)
// Topic 2: try and catch (Q8 - Q13)
// Topic 3: finally (Q14 - Q17)
// Topic 4: throw (Q18 - Q22)
// Topic 5: Custom Errors & cause (Q23 - Q26)
// Topic 6: Debugging & Fix the Bug (Q27 - Q30)
// Total Questions: 30 (Arranged Easy to Hard)
// ==========================================
// Instructions:
// - Har question ke niche apna code, error identification, ya fixed code likhein.
// - Solutions include nahi hain, khud attempt karein.

console.log("========================================");
console.log(" 25. ERROR HANDLING & DEBUGGING PRACTICE");
console.log("========================================\n");


// ==========================================
// TOPIC 1: SYNTAX, RUNTIME & LOGICAL ERRORS (Q1 - Q7)
// ==========================================

// Q1 (Easy):
// Niche diye gaye snippets mein batayein ki kaun sa Syntax Error hai, kaun sa Runtime Error hai, aur kaun sa Logical Error hai:
// (a) `const x = 10; x();`
// (b) `if (true { console.log("Hi"); }`
// (c) `function add(a, b) { return a - b; }`
// Write your answer here:



// Q2 (Easy):
// Niche diye gaye code mein Syntax Error identify karo aur use fix karke run karo:
// const greeting = "Namaste India;
// console.log(greeting);
// Write your fixed code here:



// Q3 (Easy):
// Niche diye gaye code mein kaun sa Runtime Error aayega jab ye execute hoga?
// const student = { name: "Aman" };
// console.log(student.address.city);
// Write your answer here:



// Q4 (Medium):
// Niche diye gaye code mein koi crash nahi hoga, lekin ek Logical Error hai. Bug identify karo aur code ko fix karo:
// Goal: 1 se 10 tak sabhi even numbers ka sum print karna hai (Expected: 30).
// let sum = 0;
// for (let i = 1; i <= 10; i++) {
//     if (i % 2 === 1) {
//         sum += i;
//     }
// }
// console.log("Even Sum:", sum);
// Write your fixed code here:



// Q5 (Medium):
// Niche diye gaye `calculateAverage(marks)` function mein ek Logical Error hai. Identify karo aur fix karo:
// Expected: calculateAverage([80, 90, 100]) -> 90
// function calculateAverage(marks) {
//     let total = 0;
//     for (let i = 0; i <= marks.length; i++) {
//         total += marks[i];
//     }
//     return total / marks.length;
// }
// Write your fixed code here:



// Q6 (Medium):
// Output / Error predict karo:
// console.log("Step 1");
// const num = 50;
// num = 60;
// console.log("Step 2");
// Write your answer here:



// Q7 (Hard):
// Output predict karo:
// "Step 1" print hoga ya nahi agar line 3 par Syntax Error ho?
// console.log("Step 1");
// let a = ;
// console.log("Step 2");
// Write your answer here:




// ==========================================
// TOPIC 2: `try` AND `catch` (Q8 - Q13)
// ==========================================

// Q8 (Easy):
// Ek `try...catch` block likho jisme ek non-existent function `unknownFunction()` ko call kiya jaye, aur `catch` block mein `err.name` aur `err.message` print ho.
// Write your code here:



// Q9 (Easy):
// Ek function `parseJSONSafe(jsonString)` banao jo `JSON.parse(jsonString)` ko `try...catch` ke andar run kare.
// Agar valid JSON ho to parsed object return kare, agar invalid JSON ho to `"Invalid JSON format"` print karke `null` return kare.
// Test 1: '{"name": "Shubham"}'
// Test 2: '{name: Shubham}'
// Write your code here:



// Q10 (Medium):
// Output predict karo:
// try {
//     console.log("A");
//     let obj = null;
//     console.log(obj.name);
//     console.log("B");
// } catch (err) {
//     console.log("C");
// }
// console.log("D");
// Write your answer here:



// Q11 (Medium):
// Ek function `getUpperCaseName(user)` banao jo `user.name.toUpperCase()` return kare.
// `try...catch` use karke handle karo agar `user` `null` ya `undefined` pass ho, aur fallback mein `"GUEST"` return kare.
// Write your code here:



// Q12 (Hard):
// Output predict karo (Nested `try...catch`):
// try {
//     try {
//         throw new Error("Inner Error");
//     } catch (e) {
//         console.log("Inner Catch:", e.message);
//     }
//     console.log("After Inner Try-Catch");
// } catch (err) {
//     console.log("Outer Catch:", err.message);
// }
// Write your answer here:



// Q13 (Hard):
// Ek `try...catch` mein agar syntax error wala code likha jaye (jaise `eval` ke bina normal invalid syntax), to kya `catch` use pakad payega? Reason ke sath explain karo.
// Write your answer here:




// ==========================================
// TOPIC 3: `finally` (Q14 - Q17)
// ==========================================

// Q14 (Easy):
// Ek `try...catch...finally` example likho jahan `try` mein koi error na aaye, aur verify karo ki `finally` phir bhi run hota hai.
// Write your code here:



// Q15 (Medium):
// Ek `let isProcessing = true;` variable lo.
// `try...catch...finally` use karke simulate karo ki process ke dauran error aa gaya, lekin `finally` block mein `isProcessing = false` reset ho raha hai.
// Write your code here:



// Q16 (Medium):
// Output predict karo:
// function testFinally() {
//     try {
//         console.log("1. Try");
//         return "Returned from Try";
//     } catch (e) {
//         console.log("2. Catch");
//     } finally {
//         console.log("3. Finally");
//     }
// }
// console.log(testFinally());
// Write your answer here:



// Q17 (Hard):
// Output predict karo:
// try {
//     console.log("Start");
//     throw new Error("Boom!");
// } catch (err) {
//     console.log("Caught:", err.message);
// } finally {
//     console.log("Cleanup Complete");
// }
// console.log("End");
// Write your answer here:




// ==========================================
// TOPIC 4: `throw` (Q18 - Q22)
// ==========================================

// Q18 (Easy):
// Ek function `checkAge(age)` banao. Agar `age < 18` ho to `throw new Error("Age must be 18 or above")` throw kare, warna `"Access Granted"` return kare.
// `try...catch` mein call karke test karo.
// Write your code here:



// Q19 (Medium):
// Ek function `withdraw(balance, amount)` banao jo:
// - Agar `amount <= 0` ho to `"Invalid withdrawal amount"` error throw kare.
// - Agar `amount > balance` ho to `"Insufficient balance"` error throw kare.
// - Warna remaining balance return kare.
// Write your code here:



// Q20 (Medium):
// Ek function `login(email, password)` banao.
// Validation: Agar `email` mein `"@"` na ho ya `password.length < 6` ho, to appropriate `Error` throw karo.
// `try...catch` se dono invalid cases test karo.
// Write your code here:



// Q21 (Medium):
// Ek `findItem(arr, index)` function banao jo check kare ki `index < 0` ya `index >= arr.length` hai.
// Agar invalid index ho to `RangeError` (ya `Error`) throw kare, warna `arr[index]` return kare.
// Write your code here:



// Q22 (Hard):
// Re-throwing error: Ek inner `catch` block likho jo error message log karne ke baad usi error ko `throw err;` se dobara bahar ke `try...catch` mein bhej de.
// Write your code here:




// ==========================================
// TOPIC 5: CUSTOM ERRORS & `cause` (Q23 - Q26)
// ==========================================

// Q23 (Easy):
// `Error` class ko `extends` karke ek `AuthenticationError` class banao jiska `this.name = "AuthenticationError"` ho.
// Write your code here:



// Q24 (Medium):
// Ek `ValidationError` custom error class banao jisme `message` ke sath `statusCode` (default `400`) aur `field` property store ho.
// Ek `validateEmail(email)` function mein ise throw karke `catch` block mein `err.name`, `err.statusCode`, aur `err.field` print karo.
// Write your code here:



// Q25 (Medium):
// Ek `DatabaseError` custom class banao aur `try...catch` mein `err instanceof DatabaseError` check karke alag handling aur generic `Error` ke liye alag handling dikhao.
// Write your code here:



// Q26 (Hard):
// `cause` property use karo:
// Ek low-level error `"Network timeout"` ko catch karke ek high-level `Error("Failed to fetch profile", { cause: err })` throw karo.
// Outer `catch` mein dono high-level message aur `err.cause.message` print karo.
// Write your code here:




// ==========================================
// TOPIC 6: DEBUGGING & FIX THE BUG (Q27 - Q30)
// ==========================================

// Q27 (Medium):
// Niche diye gaye code mein bug dhundho aur fix karo:
// Goal: Array ke sabhi prices par 10% discount apply karke naya total calculate karna hai.
// Expected Output: 900 (for [500, 500])
// const prices = [500, 500];
// let total = 0;
// for (let i = 0; i < prices.length; i++) {
//     let discounted = prices[i] - (prices[i] * 10);
//     total += discounted;
// }
// console.log("Discounted Total:", total);
// Write your fixed code here:



// Q28 (Medium):
// Debugging concept question:
// VS Code ya Browser DevTools mein **Step Over** aur **Step Into** ke beech kya difference hota hai? Short mein explain karo.
// Write your answer here:



// Q29 (Hard):
// Niche diye gaye code mein ek silent bug hai (Runtime ya Logical). Identify karo aur fix karo:
// Goal: User ke cart items ke total quantity aur total price print karna hai.
// const cart = [
//     { name: "Book", price: 200, qty: 2 },
//     { name: "Pen", price: 20, qty: 5 }
// ];
// function getCartSummary(items) {
//     let totalPrice = 0;
//     for (let item of items) {
//         totalPrice = item.price * item.qty;
//     }
//     return totalPrice;
// }
// console.log("Cart Total (Expected 500):", getCartSummary(cart));
// Write your fixed code here:



// Q30 (Hard):
// Niche diye gaye code ko debug aur refactor karo taaki:
// 1. Agar `user` object missing ho ya `items` array empty ho to custom `ValidationError` throw kare.
// 2. Calculation error-free ho.
// 3. `finally` block mein `"Checkout process finished"` print ho.
//
// function checkout(user) {
//     let total = 0;
//     for (let i = 0; i <= user.items.length; i++) {
//         total += user.items[i].price;
//     }
//     return total;
// }
// Write your fixed and safe code here:



console.log("Error Handling & Debugging practice questions loaded successfully.");
console.log("========================================");
