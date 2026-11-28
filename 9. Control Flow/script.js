// ==========================================
// 9. CONTROL FLOW
// ==========================================
// Topics Covered:
// 1. What is Control Flow & Decision Making
// 2. if Statement
// 3. if...else Statement
// 4. else if Ladder
// 5. Nested if...else Statements
// 6. Truthy / Falsy Evaluation in Conditions
// ==========================================

// 1. if :- Programming mein humein baar-baar decision lena padta hai Agar condition true hai → ye kaam karo.

// Syntax:
// if (condition) {
//     value;
// }

// Important: if ke andar ka code tabhi execute hota hai jab condition truthy ho.

let age = 20;

if (age >= 18) {
    console.log("You are an adult");
}

// 2. else :- Agar if ki condition true nahi hai, to ye code execute karo.

// Syntax:
// if (condition) {
//     // condition true → this runs
// } else {
//     // condition false → this runs
// }

age = 15;


if (age >= 18) {
    console.log("Adult");
} else {
    console.log("Minor");
}


// 3.else if :- Jab multiple conditions check karni ho, `else if` use karte hain.

// Syntax :- 
// if (condition1) {
//     // code
// } else if (condition2) {
//     // code
// } else if (condition3) {
//     // code
// } else {
//     // none matched
// }

// Example :- 

let marks = 75;

if (marks >= 90) {
    console.log("A");
} else if (marks >= 80) {
    console.log("B");
} else if (marks >= 70) {
    console.log("C");
} else {
    console.log("F");
}

// 4.Nested if :- Ek `if` ke andar doosra `if` = Nested `if`.

// Example :- 

age = 20;
let hasLicense = true;

if (age >= 18) {
    if (hasLicense) {
        console.log("You can drive");
    }
}

// 5. TERNARY OPERATOR :- Ternary operator ek ** short form of simple`if...else` ** hai.

// Structure :- condition ? valueIfTrue : valueIfFalse

// Example :- 
age = 20;
let result = age >= 18 ? "Adult" : "Minor";
console.log(result);


// ==========================================
// 6. TRUTHY AND FALSY VALUES
// ==========================================
// JavaScript mein har value condition me ya to truthy hoti hai ya falsy.

// ❌ Hamesha FALSY rehne wali values (Total 7 main falsy values):
// 1. false
// 2. 0
// 3. -0
// 4. "" (empty string)
// 5. null
// 6. undefined
// 7. NaN

console.log("\n--- Testing Falsy Values ---");
if (!0) console.log("0 is falsy");
if (!"") console.log("Empty string is falsy");
if (!null) console.log("null is falsy");
if (!undefined) console.log("undefined is falsy");
if (!NaN) console.log("NaN is falsy");

// ✅ Inke alawa BAAKI SAB TRUTHY hain!
// Special catch: Empty array [] aur empty object {} bhi TRUTHY hote hain!
if ([]) console.log("[] (empty array) is TRUTHY!");
if ({}) console.log("{} (empty object) is TRUTHY!");
if ("0") console.log('"0" (non-empty string) is TRUTHY!');


// ==========================================
// 7. GUARD CLAUSES (EARLY RETURN PATTERN)
// ==========================================
// Nested if-else likhne se code messy ho jata hai. Clean code ke liye "Guard Clause" use karte hain.

// ❌ Bad Approach (Deeply Nested):
function processOrderNested(isPaid, inStock) {
    if (isPaid) {
        if (inStock) {
            console.log("Order processed successfully!");
        } else {
            console.log("Item out of stock!");
        }
    } else {
        console.log("Payment not completed!");
    }
}

// ✅ Good Approach (Guard Clauses with Early Return):
function processOrderClean(isPaid, inStock) {
    if (!isPaid) return console.log("Payment not completed!");
    if (!inStock) return console.log("Item out of stock!");

    // Main logic running flat and clean:
    console.log("Order processed successfully!");
}

processOrderClean(true, true);
processOrderClean(false, true);
