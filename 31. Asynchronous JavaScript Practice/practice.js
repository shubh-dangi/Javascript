// ==========================================
// 31. ASYNCHRONOUS JAVASCRIPT PRACTICE
// ==========================================
// Topics Covered in Practice Set:
// Topic 1: Sync vs Async & Callbacks (Q1 - Q6)
// Topic 2: Promises & Promise Chaining (Q7 - Q13)
// Topic 3: Promise Static Methods (Q14 - Q18)
// Topic 4: async and await (Q19 - Q23)
// Topic 5: Event Loop & Output Prediction (Q24 - Q27)
// Topic 6: setTimeout, setInterval & Debugging (Q28 - Q30)
// Total Questions: 30 (Arranged Easy to Hard)
// ==========================================
// Instructions:
// - Har question ke niche apna code ya output prediction likhein.
// - Solutions include nahi hain, khud attempt karein.

console.log("========================================");
console.log("  31. ASYNCHRONOUS JAVASCRIPT PRACTICE");
console.log("========================================\n");


// ==========================================
// TOPIC 1: SYNC VS ASYNC & CALLBACKS (Q1 - Q6)
// ==========================================

// Q1 (Easy):
// Synchronous aur Asynchronous execution mein kya main difference hai? Example ke sath short mein likhein.
// Write your answer here:



// Q2 (Easy):
// Ek function `greetUser(name, callback)` banao jo pehle `"Hello <name>"` print kare aur uske baad `callback()` ko call kare.
// Write your code here:



// Q3 (Medium):
// Ek function `downloadFile(url, callback)` banao jo `setTimeout` se 1 second baad `"Downloaded from <url>"` callback ko pass kare.
// Write your code here:



// Q4 (Medium):
// Output Prediction:
// console.log("A");
// setTimeout(() => console.log("B"), 0);
// console.log("C");
// Write your answer here:



// Q5 (Medium):
// Callback Hell kya hota hai aur isse code mein kya problems aati hain? Short mein explain karo.
// Write your answer here:



// Q6 (Hard):
// 3-step sequential async callback flow banao using `setTimeout`:
// Step 1: "User Logged In" (500ms) -> Step 2: "Profile Loaded" (500ms) -> Step 3: "Posts Loaded" (500ms).
// Write your code here:




// ==========================================
// TOPIC 2: PROMISES & PROMISE CHAINING (Q7 - Q13)
// ==========================================

// Q7 (Easy):
// Ek Promise ke kaun-kaun se 3 states hote hain? Naam likho.
// Write your answer here:



// Q8 (Easy):
// Ek Promise `myPromise` banao jo 1 second baad `"Task Completed!"` ke sath resolve ho, aur `.then()` se use print karo.
// Write your code here:



// Q9 (Medium):
// Ek function `checkEven(num)` banao jo Promise return kare:
// Agar `num` even hai to `"Even Number"` resolve kare, warna `"Odd Number"` reject kare.
// `.then()`, `.catch()`, aur `.finally()` sabhi ka use karke test karo.
// Write your code here:



// Q10 (Medium):
// Promise Chaining:
// Ek Promise banao jo `5` resolve kare.
// - First `.then()`: number ko `3` se multiply karke return kare.
// - Second `.then()`: result mein `10` add karke return kare.
// - Third `.then()`: final result print kare (Expected: 25).
// Write your code here:



// Q11 (Medium):
// Output Prediction (Error in Promise Chain):
// Promise.resolve(10)
//     .then((val) => {
//         throw new Error("Something broke!");
//     })
//     .then((val) => {
//         console.log("Second then:", val);
//     })
//     .catch((err) => {
//         console.log("Caught:", err.message);
//     });
// Write your answer here:



// Q12 (Hard):
// Q6 wale 3-step callback hell flow (`loginUser` -> `getProfile` -> `getPosts`) ko clean **Promise Chaining** mein convert karo.
// Write your code here:



// Q13 (Hard):
// Output Prediction (`.catch()` ke baad `.then()`):
// Promise.reject("Fail")
//     .catch((err) => {
//         console.log("Handled:", err);
//         return "Recovered";
//     })
//     .then((val) => {
//         console.log("Next then:", val);
//     });
// Write your answer here:




// ==========================================
// TOPIC 3: PROMISE STATIC METHODS (Q14 - Q18)
// ==========================================

// Q14 (Easy):
// `Promise.resolve("Done")` aur `Promise.reject("Error")` use karke ek-ek resolved aur rejected promise handle karo.
// Write your code here:



// Q15 (Medium):
// 3 Promises (`p1` 100ms, `p2` 200ms, `p3` 300ms) banao aur `Promise.all()` se sabhi ke results ek array mein print karo.
// Write your code here:



// Q16 (Medium):
// Agar `Promise.all([p1, p2, pFail])` mein `pFail` reject ho jaye, to `Promise.all()` kya behave karega?
// Aur `Promise.allSettled([p1, p2, pFail])` ka result isse kaise alag hoga?
// Write your answer here:



// Q17 (Medium):
// `Promise.race()` use karke do promises mein se jo pehle complete ho (`100ms` vs `300ms`), uska winner result print karo.
// Write your code here:



// Q18 (Hard):
// `Promise.any()` vs `Promise.race()` ka difference test karo:
// Ek fast rejecting promise (50ms) aur ek slow resolving promise (200ms) banakar dono methods par unka output compare karo.
// Write your code here:




// ==========================================
// TOPIC 4: `async` AND `await` (Q19 - Q23)
// ==========================================

// Q19 (Easy):
// Ek `async function getNumber()` banao jo `return 42;` kare.
// Call karke verify karo ki ye ek Promise return karta hai (`.then()` se `42` print karo).
// Write your code here:



// Q20 (Medium):
// Ek `delay(ms)` helper function banao jo `ms` milliseconds baad resolve ho.
// Ek `async` function mein `await delay(500)` use karke `"Done waiting!"` print karo.
// Write your code here:



// Q21 (Medium):
// `async/await` + `try...catch`:
// Ek `getUser(id)` promise function banao jo `id <= 0` par reject kare.
// `async` function ke andar `try...catch` use karke valid aur invalid dono cases handle karo.
// Write your code here:



// Q22 (Hard):
// Multiple async operations:
// Ek `async` function mein `await` use karke pehle `fetchUser()` (100ms), phir `fetchOrders(user)` (100ms) call karo, aur phir `Promise.all()` + `await` se 2 parallel tasks run karke performance compare karo.
// Write your code here:



// Q23 (Hard):
// Output Prediction:
// async function test() {
//     console.log("1");
//     await Promise.resolve();
//     console.log("2");
// }
// console.log("3");
// test();
// console.log("4");
// Write your answer here:




// ==========================================
// TOPIC 5: EVENT LOOP & OUTPUT PREDICTION (Q24 - Q27)
// ==========================================

// Q24 (Medium):
// Microtask Queue aur Callback Queue (Macrotask Queue) mein se Event Loop pehle kise priority deta hai?
// Write your answer here:



// Q25 (Medium):
// Output Prediction:
// console.log("Start");
// setTimeout(() => console.log("Timeout"), 0);
// Promise.resolve().then(() => console.log("Promise"));
// console.log("End");
// Write your answer here:



// Q26 (Hard):
// Output Prediction:
// console.log("1");
// setTimeout(() => console.log("2"), 0);
// Promise.resolve().then(() => {
//     console.log("3");
//     setTimeout(() => console.log("4"), 0);
// });
// Promise.resolve().then(() => console.log("5"));
// console.log("6");
// Write your answer here:



// Q27 (Hard):
// Output Prediction:
// setTimeout(() => console.log("A"), 0);
// Promise.resolve()
//     .then(() => console.log("B"))
//     .then(() => console.log("C"));
// setTimeout(() => console.log("D"), 0);
// console.log("E");
// Write your answer here:




// ==========================================
// TOPIC 6: `setTimeout`, `setInterval` & DEBUGGING (Q28 - Q30)
// ==========================================

// Q28 (Easy):
// `setInterval` use karke ek countdown timer banao jo `5` se `1` tak har second (ya 200ms) print kare aur `0` par `"Time's Up!"` print karke `clearInterval` se stop ho jaye.
// Write your code here:



// Q29 (Medium):
// Debugging Question:
// Niche diye gaye code mein `data` `undefined` kyu print ho raha hai? Identify karo aur Promise ya Callback se fix karo:
// function getData() {
//     let result;
//     setTimeout(() => {
//         result = "Loaded Data";
//     }, 100);
//     return result;
// }
// const data = getData();
// console.log(data);
// Write your answer / fixed code here:



// Q30 (Hard):
// Debugging Question:
// Niche diye gaye `async` function mein error catch kyu nahi ho raha hai? Fix karo:
// async function load() {
//     try {
//         Promise.reject(new Error("Load failed!"));
//     } catch (err) {
//         console.log("Caught:", err.message);
//     }
// }
// load();
// Write your answer / fixed code here:



console.log("Asynchronous JavaScript practice questions loaded successfully.");
console.log("========================================");
