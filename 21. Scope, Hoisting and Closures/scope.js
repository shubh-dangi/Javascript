// ==========================================
// 21. SCOPE, HOISTING AND CLOSURES
// ==========================================
// Topics Covered:
// 1. Scope (Global Scope, Function Scope, Block Scope, var/let/const Scope, Lexical Scope)
// 2. Hoisting (What is Hoisting, var/let/const Hoisting, TDZ, Function Declaration vs Expression)
// 3. Closures (What is Closure, Outer & Inner Function, Simple Examples, Practical Use)
// ==========================================


// ============== 1. SCOPE =============
// Scope :- Scope decide karta hai ki aapka variable ya function code ke kis hisse (area) mein accessible (available) hoga.

// (A) Global Scope :- Jo variable kisi bhi function ya block `{ }` ke bahar declare hota hai, wo Global Scope mein hota hai. Ise poore program mein kahin se bhi access kiya ja sakta hai.
let appName = "JS Learning"; // Global variable

function showApp() {
    console.log("Inside function:", appName); // Accessible
}

console.log("--- 1. Global Scope ---");
showApp();                               // Inside function: JS Learning
console.log("Outside function:", appName); // Outside function: JS Learning


// (B) Function Scope :- Jo variable kisi function ke andar declare hota hai, wo sirf usi function ke andar accessible hota hai. Function ke bahar se use access nahi kar sakte.
function greet() {
    let message = "Namaste!"; // Function-scoped variable
    console.log("Inside greet():", message);
}

console.log("\n--- Function Scope ---");
greet(); // Inside greet(): Namaste!
// console.log(message); // ReferenceError: message is not defined (Function ke bahar accessible nahi hai)


// (C) Block Scope :- `{ }` (curly braces, jaise if, for, while) ke andar banaye gaye `let` aur `const` variables sirf usi block ke andar accessible hote hain.
console.log("\n--- Block Scope ---");
if (true) {
    let blockLet = "Main if block ke andar hoon";
    const blockConst = 100;
    console.log(blockLet);   // Main if block ke andar hoon
    console.log(blockConst); // 100
}
// console.log(blockLet);   // ReferenceError: blockLet is not defined
// console.log(blockConst); // ReferenceError: blockConst is not defined


// (D) var, let aur const ka Scope :-
// - `var` : Function-scoped hota hai (Block scope ko follow nahi karta! `if` ya `for` block ke bahar bhi leak ho jata hai).
// - `let` : Block-scoped hota hai.
// - `const` : Block-scoped hota hai.

console.log("\n--- var vs let vs const Scope ---");
if (true) {
    var leakedVar = "Main var hoon (Block ke bahar bhi milunga)";
    let safeLet = "Main let hoon (Sirf block ke andar)";
    const safeConst = "Main const hoon (Sirf block ke andar)";
    console.log(safeLet);
    console.log(safeConst);
}
console.log("Outside block (var):", leakedVar); // Accessible! (Block scope follow nahi kiya)
// console.log(safeLet);   // ReferenceError
// console.log(safeConst); // ReferenceError

// Lekin function ke andar `var` bhi function-scoped rehta hai:
function testVarScope() {
    var localVar = "Function ke andar";
    console.log(localVar);
}
testVarScope();
// console.log(localVar); // ReferenceError: localVar is not defined


// (E) Lexical Scope (Static Scope) :- Jab ek function ke andar doosra function (nested function) hota hai, to inner function apne outer (parent) function ke variables ko access kar sakta hai.
// Lekin outer function, inner function ke variables ko access nahi kar sakta.
console.log("\n--- Lexical Scope ---");
function outerFunction() {
    let outerVar = "Outer Variable";

    function innerFunction() {
        let innerVar = "Inner Variable";
        console.log("Inner accessing:", outerVar); // Outer ka variable access ho gaya
        console.log("Inner accessing:", innerVar);
    }

    innerFunction();
    // console.log(innerVar); // ReferenceError: innerVar outer mein accessible nahi hai
}
outerFunction();



// ============= 2. HOISTING ==============
// Hoisting :- JavaScript ka default behavior jisme code execute hone se pehle (Memory Creation Phase mein) variable aur function declarations apne scope ke top par move (hoist) ho jaati hain.

// (A) var Hoisting :- `var` declare hone se pehle access kiya ja sakta hai, lekin uski value `undefined` hoti hai (kyunki sirf declaration hoist hoti hai, value assignment nahi).
console.log("\n--- 2. Hoisting: var ---");
console.log("Before declaration (userCity):", userCity); // undefined (Error nahi aata)
var userCity = "Indore";
console.log("After declaration (userCity):", userCity);  // Indore


// (B) let aur const Hoisting & Temporal Dead Zone (TDZ) :-
// `let` aur `const` bhi hoist hote hain, lekin wo initialize nahi hote.
// Declaration se pehle unhe access karne par `ReferenceError` aata hai.
// Scope ke start se lekar variable ki declaration line tak ka area "Temporal Dead Zone (TDZ)" kehlata hai.

console.log("\n--- let & const Hoisting (TDZ) ---");
// Yahan se `score` ka TDZ start hota hai
// console.log(score); // ReferenceError: Cannot access 'score' before initialization (TDZ!)
let score = 95;        // Yahan TDZ khatam hota hai
console.log("After declaration (score):", score); // 95

// Same behavior `const` ke sath bhi hota hai:
// console.log(PI); // ReferenceError: Cannot access 'PI' before initialization
const PI = 3.14;
console.log("After declaration (PI):", PI); // 3.14


// (C) Function Declaration Hoisting :- Function Declarations poori tarah (body ke sath) hoist hoti hain.Isliye hum function ko uske define hone se pehle bhi call kar sakte hain.
console.log("\n--- Function Declaration Hoisting ---");
sayHello(); // Hello! Function Declaration hoisted!

function sayHello() {
    console.log("Hello! Function Declaration hoisted!");
}


// (D) Function Expression Hoisting ka Behavior :- Function Expressions (aur Arrow Functions) variable ki tarah treat hote hain. Wo poori tarah hoist nahi hote.
console.log("\n--- Function Expression Hoisting ---");

// 1. `var` ke sath Function Expression:
// `var greetUser` hoist hokar `undefined` ban jata hai. Undefined ko function ki tarah call karne par TypeError aata hai.
// greetUser(); // TypeError: greetUser is not a function
var greetUser = function () {
    console.log("Hi from var Function Expression!");
};
greetUser(); // Hi from var Function Expression!

// 2. `let` / `const` ke sath Function Expression / Arrow Function:
// Ye TDZ mein rehte hain, isliye pehle call karne par ReferenceError aata hai.
// sayBye(); // ReferenceError: Cannot access 'sayBye' before initialization
const sayBye = () => {
    console.log("Bye from const Arrow Function!");
};
sayBye(); // Bye from const Arrow Function!



// ============== 3. CLOSURES =================
// Closure :- Jab ek inner function apne outer function ke variables ko yaad rakhta hai aur unhe access kar sakta hai — chahe outer function execute hokar finish ho chuka ho — use Closure kehte hain.

// (A) Outer Function aur Inner Function (Simple Example) :-
console.log("\n--- 3. Closures: Simple Example ---");
function createGreeter(greeting) {
    // `greeting` outer function ka parameter/variable hai
    return function (name) {
        // Inner function `greeting` ko yaad rakhta hai (Closure!)
        console.log(`${greeting}, ${name}!`);
    };
}

const sayNamaste = createGreeter("Namaste"); // createGreeter yahan finish ho gaya
const sayGoodMorning = createGreeter("Good Morning");

sayNamaste("Shubham");     // Namaste, Shubham! (Abhi bhi "Namaste" yaad hai)
sayGoodMorning("Aman");    // Good Morning, Aman!


// (B) Closure Example: Counter Function (Data Privacy / State Remember Karna) :-
// Closure ka sabse popular use private variables banana hai jisse bahar se koi directly value change na kar sake.
console.log("\n--- Closure Example: Counter ---");
function createCounter() {
    let count = 0; // Private variable (bahar se directly accessible nahi hai)

    return function () {
        count++;
        return count;
    };
}

const counter1 = createCounter();
console.log("Counter 1:", counter1()); // 1
console.log("Counter 1:", counter1()); // 2
console.log("Counter 1:", counter1()); // 3

// Ek naya independent counter apna alag closure memory banata hai:
const counter2 = createCounter();
console.log("Counter 2:", counter2()); // 1


// (C) Closure ka Practical Use (Bank Account / Private Balance & Function Factory) :-
console.log("\n--- Closure Practical Use: Bank Account ---");
function createBankAccount(initialBalance) {
    let balance = initialBalance; // Private state

    return {
        deposit: function (amount) {
            balance += amount;
            console.log(`Deposited ₹${amount} | Current Balance: ₹${balance}`);
        },
        withdraw: function (amount) {
            if (amount > balance) {
                console.log("Insufficient balance!");
                return;
            }
            balance -= amount;
            console.log(`Withdrawn ₹${amount} | Current Balance: ₹${balance}`);
        },
        getBalance: function () {
            return balance;
        }
    };
}

const myAccount = createBankAccount(1000);
myAccount.deposit(500);  // Deposited ₹500 | Current Balance: ₹1500
myAccount.withdraw(300); // Withdrawn ₹300 | Current Balance: ₹1200
console.log("Final Balance:", myAccount.getBalance()); // 1200
// console.log(myAccount.balance); // undefined (Direct access nahi mil sakta!)


// Practical Use 2: Multiplier Function Factory
console.log("\n--- Closure Practical Use: Function Factory ---");
function makeMultiplier(factor) {
    return function (number) {
        return number * factor;
    };
}

const double = makeMultiplier(2);
const triple = makeMultiplier(3);

console.log("Double of 5 :", double(5)); // 10
console.log("Triple of 5 :", triple(5)); // 15
console.log("\n========================================");