// ==========================================
// 25. ERROR HANDLING & DEBUGGING
// ==========================================
// Topics Covered:
// 1. Syntax Errors (Invalid Grammar, Missing Brackets, Pre-execution Failure)
// 2. Runtime Errors (Execution-time Crashes, TypeError, Undefined Properties)
// 3. Logical Errors (Wrong Output without Crashing, Identification)
// 4. try and catch (Graceful Error Handling, Error Object, err.message)
// 5. finally (Always Executes, Cleanup & Resetting Loading State)
// 6. throw (Manual Errors, throw new Error(), Validation Failures)
// 7. Custom Errors (extends Error, ValidationError, statusCode, cause)
// 8. Debugging with Breakpoints (DevTools/VS Code, Call Stack, Watch, Step Over/Into)
// ==========================================

console.log("========================================");
console.log("   25. ERROR HANDLING & DEBUGGING");
console.log("========================================\n");


// ==========================================
// 1. SYNTAX ERRORS
// ==========================================
// Syntax Error :- Jab aap JavaScript ki grammar (rules) todte hain, to Syntax Error aata hai.
// Ye code execute hone se PEHLE hi (Parsing phase mein) fail ho jata hai, isliye file ka ek bhi line run nahi hota.
// Common reasons: Missing parentheses `)`, missing curly braces `}`, missing quotes, ya unexpected tokens.

console.log("--- 1. Syntax Errors ---");

// Examples (Commented out taaki file run ho sake):
// const userName = "Shubham;     // SyntaxError: Invalid or unexpected token (Closing quote missing)
// if (true { console.log("Hi"); } // SyntaxError: Unexpected token '{' (Closing ')' missing)
// let 123abc = 10;                // SyntaxError: Invalid or unexpected token (Variable digit se start nahi ho sakta)

console.log("Syntax errors code run hone se pehle hi pakad liye jaate hain.\n");



// ==========================================
// 2. RUNTIME ERRORS
// ==========================================
// Runtime Error :- Code ka syntax bilkul sahi hota hai, isliye program run hona start ho jata hai.
// Lekin execution ke dauran kisi invalid operation ki wajah se program beech mein crash ho jata hai.

console.log("--- 2. Runtime Errors ---");

// Example 1: `undefined` ki property access karna (`TypeError`):
let userProfile = undefined;
// console.log(userProfile.name); // TypeError: Cannot properties of undefined (reading 'name')

// Example 2: Kisi number ko function ki tarah call karna (`TypeError`):
let age = 25;
// age(); // TypeError: age is not a function

// Example 3: Undeclared variable use karna (`ReferenceError`):
// console.log(notDeclaredVar); // ReferenceError: notDeclaredVar is not defined

console.log("Runtime errors execution ke time par aate hain aur crash rokne ke liye try/catch use hota hai.\n");



// ==========================================
// 3. LOGICAL ERRORS
// ==========================================
// Logical Error :- Code bina kisi error ya crash ke poori tarah run hota hai, lekin OUTPUT GALAT aata hai!
// Ye sabse tricky errors hote hain kyunki JS koi error message nahi deta.
// Common reasons: Galat loop condition (`<=` ki jagah `<`), galat formula/operator, ya galat variable use karna.

console.log("--- 3. Logical Errors ---");

// Example 1: Galat calculation (Discount add kar diya minus karne ke bajay):
function calculateFinalPrice(price, discount) {
    // Logical bug: `price + discount` likh diya, hona chahiye `price - discount`
    return price + discount;
}
console.log("Buggy Final Price (1000 - 100):", calculateFinalPrice(1000, 100)); // 1100 (Galat! 900 hona chahiye)

// Example 2: Galat loop condition (1 se 5 tak print karna tha, lekin `< 5` likh diya):
let sum = 0;
for (let i = 1; i < 5; i++) { // Bug: `i <= 5` hona chahiye tha
    sum += i;
}
console.log("Buggy Sum (1 to 5):", sum); // 10 (Galat! 15 hona chahiye)
// Identify karne ka tareeqa: Dry run karna, `console.log()` se intermediate values check karna, ya Debugger use karna.



// ==========================================
// 4. `try` AND `catch`
// ==========================================
// `try...catch` :- Runtime errors ko gracefully handle karne ke liye use hota hai taaki poora application crash na ho.
// - `try` block: Isme wo code rakhte hain jisme error aane ka chance ho.
// - `catch (err)` block: Agar `try` mein error aaya, to execution turant `catch` mein chala jata hai aur `err` object mein error details milti hain.

console.log("\n--- 4. try and catch ---");

try {
    let data = undefined;
    console.log("Try block start...");
    console.log(data.title); // Yahan TypeError aayega!
    console.log("Ye line execute nahi hogi");
} catch (err) {
    console.log("Error pakda gaya!");
    console.log("Error Name   :", err.name);    // TypeError
    console.log("Error Message:", err.message); // Cannot read properties of undefined (reading 'title')
}

console.log("Program crash nahi hua, aage ka code chal raha hai!\n");



// ==========================================
// 5. `finally`
// ==========================================
// `finally` :- Ye block `try` aur `catch` ke baad HAMESHA execute hota hai — chahe error aaye ya na aaye.
// Practical Use: Cleanup tasks jaise loading spinner band karna (`isLoading = false`), file ya database connection close karna.

console.log("--- 5. finally ---");

let isLoading = true;
console.log("Initial isLoading:", isLoading);

try {
    console.log("Fetching user data...");
    // Maan lo JSON parse karte waqt error aa gaya:
    JSON.parse("{ invalid json }");
} catch (err) {
    console.log("Catch block -> Error:", err.message);
} finally {
    isLoading = false; // Error aaye ya na aaye, loading state hamesha reset hogi!
    console.log("Finally block -> Cleanup done! isLoading:", isLoading);
}



// ==========================================
// 6. `throw`
// ==========================================
// `throw` :- Jab hum khud (manually) koi custom condition fail hone par error generate karna chahte hain, to `throw` use karte hain.
// Syntax: `throw new Error("Error message");`
// Practical Use: User input validation (jaise negative age, empty password, divide by zero).

console.log("\n--- 6. throw ---");

function divide(a, b) {
    if (b === 0) {
        throw new Error("Invalid input: Zero se divide nahi kar sakte!");
    }
    return a / b;
}

try {
    console.log("10 / 2 =", divide(10, 2)); // 5
    console.log("10 / 0 =", divide(10, 0)); // Yahan manual error throw hoga
} catch (err) {
    console.log("Caught thrown error:", err.message);
}



// ==========================================
// 7. CUSTOM ERRORS
// ==========================================
// Custom Error :- JavaScript ke built-in `Error` class ko `extends` karke hum apni khud ki Error classes bana sakte hain.
// Isse hum error ke sath extra useful properties (jaise `statusCode`, `field`, `cause`) bhi attach kar sakte hain.

console.log("\n--- 7. Custom Errors ---");

class ValidationError extends Error {
    constructor(message, statusCode = 400, options = {}) {
        super(message, options); // Parent Error class ko message aur optional `{ cause }` pass kiya
        this.name = "ValidationError";
        this.statusCode = statusCode;
    }
}

function registerUser(username) {
    if (!username || username.length < 3) {
        throw new ValidationError("Username kam se kam 3 characters ka hona chahiye.", 422);
    }
    return `User '${username}' registered!`;
}

try {
    registerUser("ab");
} catch (err) {
    if (err instanceof ValidationError) {
        console.log(`Custom Error [${err.name}] (Status ${err.statusCode}): ${err.message}`);
    } else {
        console.log("Unknown Error:", err.message);
    }
}

// `cause` property ka basic example :-
// Jab ek lower-level error ki wajah se high-level error throw karna ho, to original error ko `cause` mein attach kar sakte hain:
try {
    try {
        JSON.parse("{ bad data }");
    } catch (originalErr) {
        throw new Error("User config load nahi ho paya", { cause: originalErr });
    }
} catch (err) {
    console.log("High-level Error:", err.message);
    console.log("Original Cause  :", err.cause.message);
}



// ==========================================
// 8. DEBUGGING WITH BREAKPOINTS
// ==========================================
// Debugging :- Code mein chhupe hue bugs/errors ko step-by-step trace karke dhundhne aur fix karne ka process Debugging kehlata hai.

console.log("\n--- 8. Debugging with Breakpoints (Concepts) ---");

// (A) Breakpoints kya hote hain?
// Breakpoint ek pause point hota hai jahan aap code execution ko beech mein rok sakte hain (Browser DevTools ke Sources tab mein ya VS Code mein line number ke left side click karke red dot lagana).
// Code mein `debugger;` statement likhne se bhi browser DevTools open hone par execution wahan pause ho jata hai.

// (B) Breakpoint par pause hone ke baad useful tools:
// 1. Variable Inspection : Kisi bhi variable par hover karke ya "Scope" panel mein uski current live value dekhna.
// 2. Call Stack         : Ye dikhata hai ki current function kis function ke andar se call hua hai (function call history).
// 3. Watch              : Specific variables ya expressions (jaise `cart.length`, `total > 500`) ko Watch list mein add karke unki live value track karna.
// 4. Step Over (F10)    : Current line ko execute karke agle line par jaana (function ke andar ghuse bina).
// 5. Step Into (F11)    : Agar current line par koi function call ho raha hai, to us function ke andar enter hokar line-by-line debug karna.

function calculateTotal(price, qty) {
    // debugger; // Agar DevTools open ho, to execution yahan pause ho jayega
    let total = price * qty;
    return total;
}

console.log("Debug test result:", calculateTotal(250, 3)); // 750
console.log("\n========================================");
