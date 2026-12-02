// ==========================================
// 22. SCOPE, HOISTING AND CLOSURES PRACTICE
// ==========================================
// Topics Covered in Practice Set:
// Topic 1: Scope (Q1 - Q10)
// Topic 2: Hoisting (Q11 - Q20)
// Topic 3: Closures (Q21 - Q30)
// Total Questions: 30 (Arranged Easy to Hard)
// ==========================================
// Instructions:
// - Har question ke niche apna answer/code likhein.
// - Output prediction questions ke answers comment mein likhein aur run karke verify karein.
// - Solutions include nahi hain, khud attempt karein.

console.log("========================================");
console.log("  22. SCOPE, HOISTING & CLOSURES PRACTICE");
console.log("========================================\n");


// ==========================================
// TOPIC 1: SCOPE (10 Questions)
// ==========================================

// Q1 (Easy):
// Ek global variable `siteName = "CodeWithJS"` banao aur ek function `printSite()` ke andar se use print karo.
// Expected Output: "Welcome to CodeWithJS"
// Write your code here:



// Q2 (Easy):
// Niche diye gaye code ka output predict karo aur batao ki `localMsg` bahar accessible kyu nahi hai:
// function test() {
//     let localMsg = "Hello";
//     console.log(localMsg);
// }
// test();
// console.log(localMsg);
// Write your answer here:



// Q3 (Easy):
// Ek `if (true)` block ke andar `var x = 10` aur `let y = 20` declare karo.
// Block ke bahar dono ko print karne ki koshish karo aur dekho kaun sa print hota hai aur kaun sa error deta hai.
// Write your code here:



// Q4 (Easy):
// Niche diye gaye code mein har variable (`a`, `b`, `c`) ka scope identify karo (Global, Function, ya Block):
// let a = 1;
// function demo() {
//     var b = 2;
//     if (true) {
//         const c = 3;
//     }
// }
// Write your answer here:



// Q5 (Medium):
// Output predict karo (Variable Shadowing):
// let name = "Global Aman";
// function showName() {
//     let name = "Local Shubham";
//     console.log(name);
// }
// showName();
// console.log(name);
// Write your answer here:



// Q6 (Medium):
// Output predict karo (`var` inside `for` loop vs `let` inside `for` loop):
// for (var i = 0; i < 3; i++) {}
// console.log("var i:", i);
//
// for (let j = 0; j < 3; j++) {}
// console.log("let j:", j);
// Write your answer here:



// Q7 (Medium):
// Ek nested function example likho (Lexical Scope):
// `parent()` function ke andar `let city = "Indore"` rakho, aur uske andar `child()` function banao jo `city` ko print kare.
// Write your code here:



// Q8 (Medium):
// Niche diye gaye code ka output predict karo:
// let x = 10;
// function one() {
//     console.log(x);
// }
// function two() {
//     let x = 20;
//     one();
// }
// two();
// Hint: Lexical scope ke hisab se `one()` kahan define hua hai?
// Write your answer here:



// Q9 (Hard):
// Output predict karo aur reason likho:
// var num = 50;
// function check() {
//     if (true) {
//         var num = 100;
//     }
//     console.log("Inside function:", num);
// }
// check();
// console.log("Outside function:", num);
// Write your answer here:



// Q10 (Hard):
// 3-level nested functions (`level1`, `level2`, `level3`) banao jahan har level par ek variable ho (`v1`, `v2`, `v3`).
// `level3` ke andar se teeno variables ko access karke print karo, aur check karo ki `level1` se `v3` access ho sakta hai ya nahi.
// Write your code here:




// ==========================================
// TOPIC 2: HOISTING (10 Questions)
// ==========================================

// Q11 (Easy):
// Output predict karo (`var` hoisting):
// console.log(a);
// var a = 25;
// console.log(a);
// Write your answer here:



// Q12 (Easy):
// Output / Error predict karo (`let` hoisting):
// console.log(b);
// let b = 50;
// Write your answer here:



// Q13 (Easy):
// Function Declaration hoisting check karo:
// `multiply(4, 5)` ko function define karne se pehle call karo aur result print karo.
// Write your code here:



// Q14 (Easy):
// Niche diye gaye code mein Temporal Dead Zone (TDZ) kis line se kis line tak hai? Identify karo:
// 1: console.log("Start");
// 2: // Area A
// 3: const user = "Rahul";
// 4: console.log(user);
// Write your answer here:



// Q15 (Medium):
// Output / Error predict karo (`var` Function Expression):
// sayHi();
// var sayHi = function () {
//     console.log("Hi!");
// };
// Write your answer here:



// Q16 (Medium):
// Output / Error predict karo (`const` Arrow Function):
// add(2, 3);
// const add = (x, y) => x + y;
// Write your answer here:



// Q17 (Medium):
// Output predict karo (`var` hoisting inside a function):
// var x = 10;
// function test() {
//     console.log(x);
//     var x = 20;
//     console.log(x);
// }
// test();
// Write your answer here:



// Q18 (Medium):
// Output / Error predict karo (`let` inside function with same global variable name):
// let score = 100;
// function printScore() {
//     console.log(score);
//     let score = 200;
// }
// printScore();
// Write your answer here:



// Q19 (Hard):
// Output predict karo (Function Declaration vs `var` variable with same name):
// console.log(typeof myFunc);
// var myFunc = "Hello";
// function myFunc() {
//     return "World";
// }
// console.log(typeof myFunc);
// Write your answer here:



// Q20 (Hard):
// Output predict karo:
// function outer() {
//     console.log(a);
//     console.log(inner());
//     var a = 5;
//     function inner() {
//         return "Inner Called";
//     }
// }
// outer();
// Write your answer here:




// ==========================================
// TOPIC 3: CLOSURES (10 Questions)
// ==========================================

// Q21 (Easy):
// Ek simple closure function `outer()` banao jisme `let message = "Closure Working!"` ho, aur `outer()` ek `inner()` function return kare jo `message` ko print kare.
// Write your code here:



// Q22 (Easy):
// Ek function `greetMaker(greeting)` banao jo ek inner function return kare.
// Inner function `name` receive kare aur `"<greeting>, <name>!"` return kare.
// Example: const hello = greetMaker("Hello"); hello("Shubham") -> "Hello, Shubham!"
// Write your code here:



// Q23 (Easy):
// Niche diye gaye code ka output predict karo:
// function makeAdder(x) {
//     return function (y) {
//         return x + y;
//     };
// }
// const add5 = makeAdder(5);
// console.log(add5(10));
// console.log(add5(20));
// Write your answer here:



// Q24 (Medium):
// Ek `createCounter()` function banao jo `count = 0` ko private rakhe aur har baar call karne par `1, 2, 3...` return kare.
// Do alag counters (`c1` aur `c2`) banakar verify karo ki dono ka count independent hai.
// Write your code here:



// Q25 (Medium):
// Ek `stepCounter(step)` function banao jo `count = 0` se start ho aur har call par `step` value se increment ho.
// Example: const byFive = stepCounter(5); byFive() -> 5, byFive() -> 10
// Write your code here:



// Q26 (Medium):
// Ek `secretMessage(secret)` function banao jo ek function return kare.
// Jab returned function ko call kiya jaye, tabhi wo secret return kare. Bahar se `secret` directly modify nahi hona chahiye.
// Write your code here:



// Q27 (Medium):
// Output predict karo (`var` vs `let` in loop with closure / delayed execution simulation):
// function createFunctions() {
//     let arr = [];
//     for (var i = 0; i < 3; i++) {
//         arr.push(function () {
//             return i;
//         });
//     }
//     return arr;
// }
// const funcs = createFunctions();
// console.log(funcs[0](), funcs[1](), funcs[2]());
// Bonus: `var` ki jagah `let` use karne par output kya hoga?
// Write your answer here:



// Q28 (Hard):
// Ek `createCounterWithControls()` function banao jo ek object return kare jisme 3 methods hon:
// `increment()` (+1), `decrement()` (-1), aur `reset()` (wapas 0).
// Initial count 0 rakho aur ensure karo ki `count` variable private rahe.
// Write your code here:



// Q29 (Hard):
// Practical Use (Discount Calculator Factory):
// Ek `createDiscount(discountPercent)` function banao jo ek inner function `(price) => finalPrice` return kare.
// Example: const tenPercentOff = createDiscount(10); tenPercentOff(500) -> 450
// Write your code here:



// Q30 (Hard):
// Practical Use (One-time Execution / `once` function):
// Ek `runOnce(fn)` function banao jo ensure kare ki passed function `fn` sirf ek hi baar execute ho.
// Agar dobara call kiya jaye to `"Already executed!"` print kare aur `fn` ko dubara run na kare.
// Write your code here:



console.log("Scope, Hoisting & Closures practice questions loaded successfully.");
console.log("========================================");
