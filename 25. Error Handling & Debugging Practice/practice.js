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

// ==========================================
// TOPIC 1: SYNTAX, RUNTIME & LOGICAL ERRORS (Q1 - Q7)
// ==========================================

// Q1 (Easy):
// Niche diye gaye snippets mein batayein ki kaun sa Syntax Error hai, kaun sa Runtime Error hai, aur kaun sa Logical Error hai:
// (a)`const x = 10; x();`
// (b)`if (true { console.log("Hi"); }`
// (c)`function add(a, b) { return a - b; }`
// Write your answer here:
// (a) Runtime Error (TypeError: x is not a function)
// (b) Syntax Error (Missing closing parenthesis ')')
// (c) Logical Error (Function ka naam 'add' hai, par '-' operator use kiya gaya hai)



// Q2 (Easy):
// Niche diye gaye code mein Syntax Error identify karo aur use fix karke run karo:
// const greeting = "Namaste India;
// console.log(greeting);
// Write your fixed code here:
const greeting = "Namaste India";
console.log(greeting);


// Q3 (Easy):
// Niche diye gaye code mein kaun sa Runtime Error aayega jab ye execute hoga?
// const student = { name: "Aman" };
// console.log(student.address.city);
// Write your answer here:
// typeerror : property is undefined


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
let sum = 0;
for (let i = 1; i <= 10; i++) {
    if (i % 2 == 0) {
        sum += i;
    }
}
console.log(sum);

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
function calculateAverage(marks) {
    let total = 0;
    for (let i = 0; i < marks.length; i++) {
        total += marks[i];
    }
    return total / marks.length;
}
console.log(calculateAverage([80, 90, 100]));


// Q6 (Medium):
// Output / Error predict karo:
// console.log("Step 1");
// const num = 50;
// num = 60;
// console.log("Step 2");
// Write your answer here:
// TypeError: Assignment to constant variable.


// Q7 (Hard):
// Output predict karo:
// "Step 1" print hoga ya nahi agar line 3 par Syntax Error ho?
// console.log("Step 1");
// let a = ;
// console.log("Step 2");
// Write your answer here:
// SyntaxError: Unexpected token ';'



// ==========================================
// TOPIC 2: `try` AND `catch` (Q8 - Q13)
// ==========================================

// Q8 (Easy):
// Ek `try...catch` block likho jisme ek non-existent function `unknownFunction()` ko call kiya jaye, aur `catch` block mein `err.name` aur `err.message` print ho.
// Write your code here:
try {
    unknownFunction();
}
catch (err) {
    console.log(err.name, err.message);
}


// Q9 (Easy):
// Ek function `parseJSONSafe(jsonString)` banao jo `JSON.parse(jsonString)` ko `try...catch` ke andar run kare.
// Agar valid JSON ho to parsed object return kare, agar invalid JSON ho to `"Invalid JSON format"` print karke `null` return kare.
// Test 1: '{"name": "Shubham"}'
// Test 2: '{name: Shubham}'
// Write your code here:
try {
    function parseJSONSafe(jsonString) {
        jsonString = this.jsonString;
        console.log(JSON.parse(jsonString));
    }
    parseJSONSafe({ "name": "shubham" }); //parseJSONSafe({ name: shubham });
}
catch (err) {
    console.log(err.name, err.message);
}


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
// A  B  C


// Q11 (Medium):
// Ek function `getUpperCaseName(user)` banao jo `user.name.toUpperCase()` return kare.
// `try...catch` use karke handle karo agar `user` `null` ya `undefined` pass ho, aur fallback mein `"GUEST"` return kare.
// Write your code here:
try {
    function getUpperCaseName(user) {
        return user.name.toUpperCase();
    }
    console.log(getUpperCaseName("rvdshjfb"));
}
catch (err) {
    if (err.name == "undefined") {
        console.log("Guest");
    }
    else if (err.name == "null") {
        console.log("Guest");
    }
    else {
        console.log(err.name, err.message);
    }
}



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
// Inner Catch: Inner Error
// After Inner Try - Catch


// Q13 (Hard):
// Ek `try...catch` mein agar syntax error wala code likha jaye (jaise `eval` ke bina normal invalid syntax), to kya `catch` use pakad payega? Reason ke sath explain karo.
// Write your answer here:
// Nahi, normal `try...catch` Syntax Error ko nahi pakad sakta.
// Reason: JavaScript code execute hone se pehle parse/compile hota hai.
// Agar code mein syntax error hai, to parsing phase mein hi script fail ho jati hai
// aur execution start hi nahi hota, isliye `try...catch` (jo sirf runtime errors pakadta hai) run nahi ho pata.
// (Note: `eval()` ke andar ka syntax error runtime par parse hota hai, use `catch` pakad sakta hai.)




// ==========================================
// TOPIC 3: `finally` (Q14 - Q17)
// ==========================================

// Q14 (Easy):
// Ek `try...catch...finally` example likho jahan `try` mein koi error na aaye, aur verify karo ki `finally` phir bhi run hota hai.
// Write your code here:
try {
    console.log("Q14: Try block executed without any error");
} catch (err) {
    console.log("Q14: Catch block:", err.message);
} finally {
    console.log("Q14: Finally block always runs!");
}



// Q15 (Medium):
// Ek `let isProcessing = true;` variable lo.
// `try...catch...finally` use karke simulate karo ki process ke dauran error aa gaya, lekin `finally` block mein `isProcessing = false` reset ho raha hai.
// Write your code here:
let isProcessing = true;
try {
    console.log("Q15: Processing started, isProcessing =", isProcessing);
    throw new Error("Process failed due to unexpected issue");
} catch (err) {
    console.log("Q15: Error caught ->", err.message);
} finally {
    isProcessing = false;
    console.log("Q15: Reset in finally, isProcessing =", isProcessing);
}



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
// 1. Try
// 3. Finally
// Returned from Try
// (Reason: `finally` block `return` value caller ko milne se pehle execute hota hai.)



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
// Start
// Caught: Boom!
// Cleanup Complete
// End




// ==========================================
// TOPIC 4: `throw` (Q18 - Q22)
// ==========================================

// Q18 (Easy):
// Ek function `checkAge(age)` banao. Agar `age < 18` ho to `throw new Error("Age must be 18 or above")` throw kare, warna `"Access Granted"` return kare.
// `try...catch` mein call karke test karo.
// Write your code here:
function checkAge(age) {
    if (age < 18) {
        throw new Error("Age must be 18 or above");
    }
    return "Access Granted";
}

try {
    console.log("Q18 (20):", checkAge(20));
    console.log("Q18 (15):", checkAge(15));
} catch (err) {
    console.log("Q18 Error:", err.message);
}



// Q19 (Medium):
// Ek function `withdraw(balance, amount)` banao jo:
// - Agar `amount <= 0` ho to `"Invalid withdrawal amount"` error throw kare.
// - Agar `amount > balance` ho to `"Insufficient balance"` error throw kare.
// - Warna remaining balance return kare.
// Write your code here:
function withdraw(balance, amount) {
    if (amount <= 0) {
        throw new Error("Invalid withdrawal amount");
    }
    if (amount > balance) {
        throw new Error("Insufficient balance");
    }
    return balance - amount;
}

try {
    console.log("Q19 Remaining:", withdraw(1000, 300));
    console.log("Q19 Overdraw:", withdraw(1000, 1500));
} catch (err) {
    console.log("Q19 Error:", err.message);
}



// Q20 (Medium):
// Ek function `login(email, password)` banao.
// Validation: Agar `email` mein `"@"` na ho ya `password.length < 6` ho, to appropriate `Error` throw karo.
// `try...catch` se dono invalid cases test karo.
// Write your code here:
function login(email, password) {
    if (!email.includes("@")) {
        throw new Error("Invalid email: '@' is missing");
    }
    if (password.length < 6) {
        throw new Error("Invalid password: must be at least 6 characters");
    }
    return "Login successful";
}

try {
    console.log(login("shubhamgmail.com", "123456"));
} catch (err) {
    console.log("Q20 Case 1 Error:", err.message);
}

try {
    console.log(login("shubham@gmail.com", "123"));
} catch (err) {
    console.log("Q20 Case 2 Error:", err.message);
}



// Q21 (Medium):
// Ek `findItem(arr, index)` function banao jo check kare ki `index < 0` ya `index >= arr.length` hai.
// Agar invalid index ho to `RangeError` (ya `Error`) throw kare, warna `arr[index]` return kare.
// Write your code here:
function findItem(arr, index) {
    if (index < 0 || index >= arr.length) {
        throw new RangeError(`Index ${index} is out of bounds`);
    }
    return arr[index];
}

try {
    console.log("Q21 Valid:", findItem(["a", "b", "c"], 1));
    console.log("Q21 Invalid:", findItem(["a", "b", "c"], 5));
} catch (err) {
    console.log("Q21 Error:", err.name, "-", err.message);
}



// Q22 (Hard):
// Re-throwing error: Ek inner `catch` block likho jo error message log karne ke baad usi error ko `throw err;` se dobara bahar ke `try...catch` mein bhej de.
// Write your code here:
try {
    try {
        throw new Error("Database connection lost");
    } catch (err) {
        console.log("Q22 Inner Catch:", err.message);
        throw err;
    }
} catch (outerErr) {
    console.log("Q22 Outer Catch:", outerErr.message);
}




// ==========================================
// TOPIC 5: CUSTOM ERRORS & `cause` (Q23 - Q26)
// ==========================================

// Q23 (Easy):
// `Error` class ko `extends` karke ek `AuthenticationError` class banao jiska `this.name = "AuthenticationError"` ho.
// Write your code here:
class AuthenticationError extends Error {
    constructor(message) {
        super(message);
        this.name = "AuthenticationError";
    }
}

try {
    throw new AuthenticationError("Invalid token");
} catch (err) {
    console.log("Q23:", err.name, "-", err.message);
}



// Q24 (Medium):
// Ek `ValidationError` custom error class banao jisme `message` ke sath `statusCode` (default `400`) aur `field` property store ho.
// Ek `validateEmail(email)` function mein ise throw karke `catch` block mein `err.name`, `err.statusCode`, aur `err.field` print karo.
// Write your code here:
class ValidationError extends Error {
    constructor(message, statusCode = 400, field = "unknown") {
        super(message);
        this.name = "ValidationError";
        this.statusCode = statusCode;
        this.field = field;
    }
}

function validateEmail(email) {
    if (!email || !email.includes("@")) {
        throw new ValidationError("Invalid email format", 400, "email");
    }
    return "Valid email";
}

try {
    validateEmail("invalid-email");
} catch (err) {
    console.log("Q24:", err.name, err.statusCode, err.field, "-", err.message);
}



// Q25 (Medium):
// Ek `DatabaseError` custom class banao aur `try...catch` mein `err instanceof DatabaseError` check karke alag handling aur generic `Error` ke liye alag handling dikhao.
// Write your code here:
class DatabaseError extends Error {
    constructor(message) {
        super(message);
        this.name = "DatabaseError";
    }
}

function queryDB(failWithDBError) {
    if (failWithDBError) {
        throw new DatabaseError("Failed to connect to MongoDB");
    }
    throw new Error("Something else went wrong");
}

try {
    queryDB(true);
} catch (err) {
    if (err instanceof DatabaseError) {
        console.log("Q25 DB Handling:", err.message);
    } else {
        console.log("Q25 Generic Handling:", err.message);
    }
}



// Q26 (Hard):
// `cause` property use karo:
// Ek low-level error `"Network timeout"` ko catch karke ek high-level `Error("Failed to fetch profile", { cause: err })` throw karo.
// Outer `catch` mein dono high-level message aur `err.cause.message` print karo.
// Write your code here:
try {
    try {
        throw new Error("Network timeout");
    } catch (err) {
        throw new Error("Failed to fetch profile", { cause: err });
    }
} catch (err) {
    console.log("Q26 High-level:", err.message);
    console.log("Q26 Cause:", err.cause.message);
}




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
const prices = [500, 500];
let discountedTotal = 0;
for (let i = 0; i < prices.length; i++) {
    let discounted = prices[i] - (prices[i] * 0.10);
    discountedTotal += discounted;
}
console.log("Discounted Total:", discountedTotal);



// Q28 (Medium):
// Debugging concept question:
// VS Code ya Browser DevTools mein **Step Over** aur **Step Into** ke beech kya difference hota hai? Short mein explain karo.
// Write your answer here:
// - Step Over: Current line ko execute karta hai aur seedha next line par move karta hai. Agar line mein koi function call hai, to use background mein run karke bahar hi rehta hai (function ke andar nahi jata).
// - Step Into: Agar current line mein koi function call hai, to debugger us function ke andar enter karta hai aur uski pehli line par rukta hai taaki function ko line-by-line debug kiya ja sake.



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
// Bug: `totalPrice = item.price * item.qty` har iteration mein overwrite ho raha tha (`+=` use hona chahiye tha), aur total quantity bhi calculate nahi ho rahi thi.
const cart = [
    { name: "Book", price: 200, qty: 2 },
    { name: "Pen", price: 20, qty: 5 }
];
function getCartSummary(items) {
    let totalPrice = 0;
    let totalQty = 0;
    for (let item of items) {
        totalPrice += item.price * item.qty;
        totalQty += item.qty;
    }
    return { totalQty, totalPrice };
}
const summary = getCartSummary(cart);
console.log(`Cart Qty: ${summary.totalQty}, Cart Total (Expected 500): ${summary.totalPrice}`);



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
function checkout(user) {
    try {
        if (!user || !Array.isArray(user.items) || user.items.length === 0) {
            throw new ValidationError("User or cart items are missing/empty", 400, "items");
        }
        let total = 0;
        for (let i = 0; i < user.items.length; i++) {
            total += user.items[i].price;
        }
        return total;
    } catch (err) {
        console.log(`Q30 Error (${err.name}):`, err.message);
        return null;
    } finally {
        console.log("Checkout process finished");
    }
}

console.log("Q30 Valid Checkout:", checkout({ name: "Shubham", items: [{ price: 200 }, { price: 300 }] }));
console.log("Q30 Empty Checkout:", checkout({ name: "Shubham", items: [] }));
