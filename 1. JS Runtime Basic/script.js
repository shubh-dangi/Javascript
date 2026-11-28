// ==========================================
// 1. JS RUNTIME BASIC
// ==========================================
// Topics Covered:
// 1. Script Loading Attributes: Defer vs Async
// 2. Strict Mode ("use strict") & Error Prevention
// 3. Console Output Methods: console.log(), console.warn(), console.error(), console.table()
// 4. Architecture: JavaScript vs HTML vs CSS
// 5. Browser JS Engine & Execution Flow: AST, JIT Compiler, Call Stack
// 6. Browser DevTools Shortcuts & Debugging Tips
// ==========================================

// DEFER :- "HTML complete hone do,phir JS chalao."
// <script src="a.js" defer></script>
// ASYNC :- "JS ready hote hi JS chalao."
// <script src="a.js" async></script>

// usestrict :- likhne se Strict Mode activate hota hai.
// Example :-
// "use strict";
// name = "Shubham"; Yahan name declare nahi kiya gaya.Strict mode mein:

// ReferenceError

// if we declare :-

// "use strict";
// let name = "Shubham";
// console.log(name);

// console.log :-Sabse common debugging/output method.
// console.log("Hello");

// console.warn :- Browser console mein warning ke form mein show hota hai.
// console.warn("Password is weak");

// console.error :-Error message ke liye:
// console.error("Payment failed");

// console.table :- show array/object in table format
let student = [
    { name: "shubham", course: "JavaScript" },
    { name: "rahul", course: "React" }
];

console.log("Hello from external JavaScript");
console.warn("Sample warning message");
console.error("Sample error message");
console.table(student);


// ==========================================
// 1. JS vs HTML vs CSS
// ==========================================
// HTML = Structure (Haddiyaan / Skeleton of web page)
// CSS  = Styling (Kapde aur Rang / Skin & Appearance)
// JS   = Behavior & Logic (Dimag / Brain - user click, API call, interactivity)


// ========================================================
// 2. BROWSER JAVASCRIPT ENGINE & HOW JS RUNS
// ========================================================
// Browser me JS code direct machine nahi samajhti. Har browser ke paas ek "JS Engine" hota hai:
// - Google Chrome & Node.js -> V8 Engine (C++ me likha hua, super fast)
// - Mozilla Firefox         -> SpiderMonkey
// - Apple Safari            -> JavaScriptCore (Nitro)

// Execution Flow:
// 1. Parsing: Code ko tokens me todkar AST (Abstract Syntax Tree) banta hai.
// 2. Compilation: JIT (Just-In-Time) compiler byte-code aur fast machine code banata hai.
// 3. Execution: Call Stack me line-by-line execute hota hai.


// ==========================================
// 3. BROWSER DEVTOOLS SHORTCUTS
// ==========================================
// - Console kholna: F12 ya Ctrl + Shift + J (Mac: Cmd + Option + J)
// - Sources Tab: Code me breakpoints lagakar step-by-step debug karne ke liye.

