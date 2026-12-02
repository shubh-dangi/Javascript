// ==========================================
// 31. ASYNCHRONOUS JAVASCRIPT
// ==========================================
// Topics Covered:
// 1. Synchronous JavaScript (Line-by-Line Execution, Blocking Behavior)
// 2. Asynchronous JavaScript (Non-Blocking, Timers, Sync vs Async Difference)
// 3. Callbacks (Function as Argument, Async Callbacks, Callback Hell)
// 4. Promises (Pending/Fulfilled/Rejected, .then/.catch/.finally, Chaining)
// 5. Promise Static Methods (resolve, reject, all, allSettled, race, any)
// 6. async and await (async Functions, await, try/catch, Multiple Operations)
// 7. Event Loop (Call Stack, Web APIs, Microtask vs Macrotask Queue, Order)
// 8. setTimeout and setInterval (Timers, clearTimeout, clearInterval)
// ==========================================

console.log("========================================");
console.log("     31. ASYNCHRONOUS JAVASCRIPT");
console.log("========================================\n");


// ==========================================
// 1. SYNCHRONOUS JAVASCRIPT
// ==========================================
// Synchronous Execution :- JavaScript by default single-threaded aur synchronous hoti hai.
// Iska matlab code ek-ek line upar se niche sequence mein execute hota hai.
// Blocking Behavior: Jab tak ek line ka kaam poora nahi hota, agli line wait karti hai (block ho jati hai).

console.log("--- 1. Synchronous JavaScript ---");
console.log("Step 1: Start");
console.log("Step 2: Processing");
console.log("Step 3: End\n");
// Output hamesha isi order mein aayega: Step 1 -> Step 2 -> Step 3



// ==========================================
// 2. ASYNCHRONOUS JAVASCRIPT
// ==========================================
// Asynchronous Execution :- Isme time-taking tasks (jaise timers, API calls, file reading) background mein chalte rehte hain aur baaki ka code bina ruke (non-blocking) aage badh jata hai.
//
// Sync vs Async Difference:
// - Synchronous  : Ek kaam khatam hone par hi doosra shuru hota hai (Blocking).
// - Asynchronous : Time-taking kaam ko schedule karke aage ka code run hota hai (Non-Blocking).

console.log("--- 2. Asynchronous JavaScript ---");
console.log("Order 1: Placed");

setTimeout(() => {
    console.log("Order 2: Prepared (Async after 100ms)");
}, 100);

console.log("Order 3: Next customer served\n");
// Output order: Order 1 -> Order 3 -> Order 2



// ==========================================
// 3. CALLBACKS
// ==========================================
// Callback Function :- Jab kisi function ko doosre function mein as an argument pass kiya jata hai, aur baad mein use call kiya jata hai, to use Callback kehte hain.

console.log("--- 3. Callbacks ---");

// (A) Synchronous Callback:
function processUser(name, callback) {
    console.log("Processing:", name);
    callback(name);
}

processUser("Shubham", function (user) {
    console.log(`Welcome, ${user}!`);
});

// (B) Asynchronous Callback using setTimeout():
function fetchData(callback) {
    setTimeout(() => {
        const data = { id: 1, title: "JS Notes" };
        callback(data);
    }, 120);
}

fetchData((result) => {
    console.log("Async Callback received:", result.title);
});

// (C) Callback Nesting & Callback Hell :-
// Jab ek async kaam ke baad doosra, phir teesra async kaam nested callbacks mein likhte hain, to code right side mein pyramid ki tarah badhta jata hai ("Pyramid of Doom" / Callback Hell).
// Isse code padhna, debug karna aur error handle karna bahut mushkil ho jata hai.
//
// Example Structure (Callback Hell):
// loginUser(user, () => {
//     getProfile(() => {
//         getPosts(() => {
//             getComments(() => {
//                 console.log("Too deeply nested!");
//             });
//         });
//     });
// });



// ==========================================
// 4. PROMISES
// ==========================================
// Promise :- Promise ek JavaScript object hai jo kisi future mein complete hone wale asynchronous operation ke result ko represent karta hai.
// Callback Hell se bachne ke liye Promises use kiye jate hain.
//
// Promise ke 3 States hote hain:
// 1. pending   : Initial state (abhi result nahi aaya).
// 2. fulfilled : Operation successful raha (`resolve()` call hua).
// 3. rejected  : Operation fail ho gaya (`reject()` call hua).

console.log("\n--- 4. Promises ---");

const checkServer = new Promise((resolve, reject) => {
    let isOnline = true;
    setTimeout(() => {
        if (isOnline) {
            resolve("Server is Online!");
        } else {
            reject("Server is Down!");
        }
    }, 150);
});

checkServer
    .then((msg) => {
        // Jab promise fulfilled ho tab `.then()` chalta hai
        console.log("Promise .then()   :", msg);
    })
    .catch((err) => {
        // Jab promise rejected ho tab `.catch()` chalta hai
        console.log("Promise .catch()  :", err);
    })
    .finally(() => {
        // Success ho ya fail, `.finally()` hamesha chalta hai
        console.log("Promise .finally(): Check finished.");
    });


// Promise Chaining :-
// Jab `.then()` se koi value return karte hain, to agla `.then()` us value ko receive karta hai. Isse flat aur clean chain banti hai:
const stepPromise = new Promise((resolve) => {
    setTimeout(() => resolve(10), 160);
});

stepPromise
    .then((num) => {
        console.log("Chain Step 1:", num); // 10
        return num * 2;                    // Agle .then() ko 20 milega
    })
    .then((num) => {
        console.log("Chain Step 2:", num); // 20
        return num + 5;
    })
    .then((finalNum) => {
        console.log("Chain Step 3:", finalNum); // 25
    })
    .catch((err) => {
        console.log("Chain Error:", err);
    });



// ==========================================
// 5. PROMISE STATIC METHODS
// ==========================================
console.log("\n--- 5. Promise Static Methods ---");

// (A) Promise.resolve() & Promise.reject() :- Turant resolved ya rejected promise banane ke liye:
Promise.resolve("Instant Success").then((res) => console.log("Promise.resolve:", res));
Promise.reject("Instant Error").catch((err) => console.log("Promise.reject :", err));

const p1 = new Promise((res) => setTimeout(() => res("P1 Done"), 180));
const p2 = new Promise((res) => setTimeout(() => res("P2 Done"), 200));
const pFail = new Promise((_, rej) => setTimeout(() => rej("P3 Failed"), 190));

// (B) Promise.all([p1, p2]) :-
// Jab SAARE promises fulfill ho jayein tab array of results deta hai.
// Important: Agar EK bhi promise reject ho jaye, to poora `Promise.all()` turant reject ho jata hai (fail-fast).
Promise.all([p1, p2])
    .then((results) => console.log("Promise.all (success):", results))
    .catch((err) => console.log("Promise.all (error):", err));

Promise.all([p1, pFail])
    .catch((err) => console.log("Promise.all with failure:", err)); // P3 Failed

// (C) Promise.allSettled([p1, pFail]) :-
// Sabhi promises ke complete hone ka wait karta hai (chahe resolve hon ya reject) aur har ek ka status object (`fulfilled`/`rejected`) deta hai.
Promise.allSettled([p1, pFail]).then((results) => {
    console.log("Promise.allSettled:", results);
});

// (D) Promise.race([p1, p2]) :-
// Jo promise SABSE PEHLE settle ho (chahe resolve ho ya reject), uska result deta hai.
Promise.race([p1, p2]).then((winner) => {
    console.log("Promise.race winner:", winner); // P1 Done
});

// (E) Promise.any([pFail, p1]) :-
// Sabse pehle FULFILL (resolve) hone wale promise ka result deta hai (rejections ko ignore karta hai jab tak sabhi reject na ho jayein).
Promise.any([pFail, p1]).then((firstSuccess) => {
    console.log("Promise.any first success:", firstSuccess); // P1 Done
});



// ==========================================
// 6. `async` AND `await`
// ==========================================
// `async` :- Kisi function ke aage `async` lagane se wo hamesha ek Promise return karta hai (chahe aap normal value return karein).
// `await` :- Sirf `async` function ke andar use hota hai. Ye Promise ke settle hone ka wait karta hai aur resolved value return karta hai.
// Error Handling: `async/await` mein errors handle karne ke liye `try...catch` block use karte hain.

console.log("\n--- 6. async and await ---");

function getOrder(orderId) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (orderId > 0) {
                resolve({ id: orderId, item: "Laptop" });
            } else {
                reject(new Error("Invalid Order ID"));
            }
        }, 220);
    });
}

async function showOrderDetails() {
    try {
        const order1 = await getOrder(101);
        console.log("Async/Await Order 1:", order1);

        const order2 = await getOrder(102);
        console.log("Async/Await Order 2:", order2);

        return "All orders processed!"; // Ye value ek Promise mein wrap hokar return hogi
    } catch (err) {
        console.log("Async/Await Error:", err.message);
    }
}

showOrderDetails().then((msg) => console.log("Async function return:", msg));



// ==========================================
// 7. EVENT LOOP
// ==========================================
// Event Loop kaise kaam karta hai:
// 1. Call Stack      : Yahan synchronous JavaScript code line-by-line execute hota hai.
// 2. Web APIs        : `setTimeout`, DOM events, timers browser/runtime ke background mein handle hote hain.
// 3. Microtask Queue : Promises (`.then()`, `.catch()`, `.finally()`, `await` ke baad ka code) yahan jaate hain. (HIGH Priority!)
// 4. Callback Queue (Macrotask Queue): `setTimeout`, `setInterval` ke callbacks yahan jaate hain. (LOWER Priority!)
// 5. Event Loop      : Jab Call Stack khaali hota hai, Event Loop pehle SAARE Microtasks run karta hai, phir Callback Queue se ek Macrotask uthata hai.

console.log("\n--- 7. Event Loop Execution Order ---");
console.log("1. Sync Start");

setTimeout(() => {
    console.log("4. setTimeout (Macrotask Queue)");
}, 0);

Promise.resolve().then(() => {
    console.log("3. Promise .then (Microtask Queue)");
});

console.log("2. Sync End");
// Exact Output Order:
// 1. Sync Start
// 2. Sync End
// 3. Promise .then (Microtask Queue)
// 4. setTimeout (Macrotask Queue)



// ==========================================
// 8. `setTimeout` AND `setInterval`
// ==========================================
// - `setTimeout(fn, delay)`  : Diye gaye delay (milliseconds) ke baad function ko SIRF EK BAAR run karta hai.
// - `clearTimeout(timerId)`  : Scheduled `setTimeout` ko cancel karta hai.
// - `setInterval(fn, delay)` : Har `delay` milliseconds par function ko BAAR-BAAR run karta hai.
// - `clearInterval(id)`      : Running `setInterval` ko stop karta hai.

console.log("\n--- 8. setTimeout and setInterval ---");

const timerId = setTimeout(() => {
    console.log("Ye print nahi hoga kyunki cancel ho gaya.");
}, 300);
clearTimeout(timerId); // Cancel kar diya

let count = 0;
const intervalId = setInterval(() => {
    count++;
    console.log("Interval tick:", count);
    if (count === 3) {
        clearInterval(intervalId); // 3 baar chalne ke baad stop
        console.log("Interval stopped!");
        console.log("\n========================================");
    }
}, 90);
