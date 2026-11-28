// ==========================================
// 20. MODERN JAVASCRIPT PRACTICE (ES6+)
// ==========================================
// Topics Covered in Practice Set:
// Topic 1: Destructuring (Q1 - Q10)
// Topic 2: Spread Operator (Q11 - Q16)
// Topic 3: Rest Parameters (Q17 - Q21)
// Topic 4: Optional Chaining (Q22 - Q26)
// Topic 5: Nullish Coalescing (Q27 - Q30)
// Topic 6: Default Parameters (Q31 - Q34)
// Topic 7: for...of Loop (Q35 - Q38)
// Topic 8: for...in Loop (Q39 - Q42)
// Topic 9: Map Data Structure (Q43 - Q49)
// Topic 10: Set Data Structure (Q50 - Q56)
// Topic 11: ES Modules (Q57 - Q60)
// Total Questions: 60 (Arranged Easy to Hard)
// ==========================================

// Instructions:
// - Har question ke niche apna code likhein.
// - Solutions include nahi hain, khud attempt karein.
// - Questions easy se difficult order mein arranged hain.

console.log("========================================");
console.log("   📚 MODERN JAVASCRIPT PRACTICE SET");
console.log("========================================\n");


// ==========================================
// TOPIC 1: DESTRUCTURING (10 Questions)
// ==========================================

// Q1 (Easy):
// Diye gaye array se pehle do colors ko destructure karke variables 'primary' aur 'secondary' mein store karo aur print karo.
// Input: const colors = ["Red", "Green", "Blue", "Yellow"];
// Expected Output: primary -> "Red", secondary -> "Green"
// Write your code here:



// Q2 (Easy):
// Diye gaye array se first aur third number extract karo (second number ko skip karna hai).
// Input: const scores = [95, 82, 74, 60];
// Expected Output: firstScore -> 95, thirdScore -> 74
// Write your code here:



// Q3 (Easy):
// Do variables 'a = 5' aur 'b = 10' ki values ko bina third variable use kiye Array Destructuring se swap karo.
// Input: let a = 5, b = 10;
// Expected Output: a -> 10, b -> 5
// Write your code here:



// Q4 (Easy):
// Ek student object se 'name' aur 'age' properties ko Object Destructuring ke through extract karo.
// Input: const student = { name: "Rohan", age: 21, rollNo: 105, course: "BCA" };
// Expected Output: name -> "Rohan", age -> 21
// Write your code here:



// Q5 (Medium):
// Diye gaye object se 'title' aur 'price' extract karo, sath mein 'inStock' property ko destructure karte waqt default value 'true' assign karo agar wo missing ho.
// Input: const item = { title: "Wireless Mouse", price: 799 };
// Expected Output: title -> "Wireless Mouse", price -> 799, inStock -> true
// Write your code here:



// Q6 (Medium):
// Ek object se 'user_id' ko 'id' variable mein aur 'user_email' ko 'email' variable mein rename karke destructure karo.
// Input: const account = { user_id: "USR-99", user_email: "test@domain.com" };
// Expected Output: id -> "USR-99", email -> "test@domain.com"
// Write your code here:



// Q7 (Medium):
// Diye gaye nested object se user ka 'city' aur 'pincode' directly destructure karo.
// Input:
// const userProfile = {
//     id: 1,
//     username: "shubham_d",
//     location: {
//         city: "Indore",
//         state: "MP",
//         pincode: 452001
//     }
// };
// Expected Output: city -> "Indore", pincode -> 452001
// Write your code here:



// Q8 (Medium):
// Ek function banao 'displayProductInfo({ title, price, brand = "Generic" })' jo parameter level par hi object ko destructure kare aur product details print kare.
// Input: displayProductInfo({ title: "Keyboard", price: 1200 })
// Expected Output: "Product: Keyboard | Price: ₹1200 | Brand: Generic"
// Write your code here:



// Q9 (Hard):
// Diye gaye nested array se nested destructuring use karke value 99 aur 'admin' extract karo.
// Input: const config = [101, [88, 99], { role: "admin" }];
// Expected Output: specialVal -> 99, userRole -> "admin"
// Write your code here:



// Q10 (Hard):
// Ek function banao 'processOrder' jo ek order object receive karta hai:
// { orderId: "ORD-123", customer: { name: "Anjali" }, items: ["Book", "Pen"] }
// Destructure orderId, customerName, aur firstItem in a single line or destructuring assignment with default values.
// Write your code here:




// ==========================================
// TOPIC 2: SPREAD OPERATOR (6 Questions)
// ==========================================

// Q11 (Easy):
// Spread operator ka use karke 'fruits' array ki shallow copy 'fruitsCopy' banao aur check karo ki original array mutate na ho.
// Input: const fruits = ["Apple", "Banana", "Orange"];
// Write your code here:



// Q12 (Easy):
// Do arrays 'boys' aur 'girls' ko spread operator se merge karke ek single array 'allStudents' banao.
// Input: const boys = ["Aman", "Rohan"]; const girls = ["Pooja", "Sneha"];
// Expected Output: ["Aman", "Rohan", "Pooja", "Sneha"]
// Write your code here:



// Q13 (Medium):
// Ek array ke shuru mein 0 aur aakhri mein 100 add karo Spread Operator ki help se, bina push/unshift use kiye.
// Input: const middleNumbers = [10, 20, 30];
// Expected Output: [0, 10, 20, 30, 100]
// Write your code here:



// Q14 (Medium):
// Spread operator use karke ek object 'settings' ki clone copy banao aur clone copy mein 'theme' ko 'dark' se update karo bina original ko change kiye.
// Input: const settings = { theme: "light", volume: 80 };
// Write your code here:



// Q15 (Medium):
// Do objects 'defaultConfig' aur 'userCustomConfig' ko merge karo jisme user ke custom values default values ko override karein.
// Input:
// const defaultConfig = { host: "localhost", port: 3000, debug: false };
// const userCustomConfig = { port: 5000, debug: true };
// Expected Output: { host: "localhost", port: 5000, debug: true }
// Write your code here:



// Q16 (Hard):
// Ek array of numbers `[14, 52, 98, 31, 7]` ka maximum aur minimum number find karo `Math.max` aur `Math.min` mein Spread Operator pass karke.
// Expected Output: Max: 98, Min: 7
// Write your code here:




// ==========================================
// TOPIC 3: REST PARAMETERS (5 Questions)
// ==========================================

// Q17 (Easy):
// Ek function 'sumAll(...numbers)' banao jo chahe kitne bhi numbers pass kiye jayein, unka total sum return kare.
// Example: sumAll(1, 2, 3, 4, 5) -> 15
// Write your code here:



// Q18 (Easy):
// Rest parameter ka use karke ek function 'countArguments(...args)' banao jo total kitne arguments pass huye hain wo count return kare.
// Example: countArguments("a", "b", "c") -> 3
// Write your code here:



// Q19 (Medium):
// Ek function 'multiplyByFactor(factor, ...nums)' banao jisme pehla argument multiplier ho, aur baki sabhi numbers ko us multiplier se multiply karke new array return kare.
// Example: multiplyByFactor(2, 5, 10, 15) -> [10, 20, 30]
// Write your code here:



// Q20 (Medium):
// Array destructuring ke sath Rest operator ka use karo: first aur second item ko alag variable mein lo aur baki sabhi elements ko 'otherItems' array mein store karo.
// Input: const colors = ["Red", "Blue", "Green", "Yellow", "Purple"];
// Expected Output: first -> "Red", second -> "Blue", otherItems -> ["Green", "Yellow", "Purple"]
// Write your code here:



// Q21 (Hard):
// Ek function 'printLeaderboard(winner, runnerUp, ...participants)' banao jo winner, runnerUp aur baki participants ki formatted string print kare. Agar koi participant na ho to safe message de.
// Write your code here:




// ==========================================
// TOPIC 4: OPTIONAL CHAINING (5 Questions)
// ==========================================

// Q22 (Easy):
// Diye gaye object se safe tareeqe se `user.profile.avatar` access karo optional chaining (`?.`) se taaki error throw na ho.
// Input: const user = { id: 101, profile: null };
// Expected Output: undefined
// Write your code here:



// Q23 (Easy):
// Ek API response object mein se `order.shipping.address.zipcode` access karo safely using `?.`.
// Input: const order = { orderId: "A1" };
// Expected Output: undefined (bina TypeError crash ke)
// Write your code here:



// Q24 (Medium):
// Optional chaining se check karo ki object ke andar `calculateBonus` method exist karta hai ya nahi; agar karta hai to invoke karo, nahi karta to gracefully undefined return ho.
// Input 1: const emp1 = { name: "Vikas", calculateBonus: () => 5000 };
// Input 2: const emp2 = { name: "Suresh" };
// Write your code here:



// Q25 (Medium):
// Optional chaining ko array indexing ke sath use karo: Diye gaye array mein 5th index par rakhe object ki property safely access karo.
// Input: const list = [{ title: "Item 1" }, { title: "Item 2" }];
// Target: list?.[5]?.title
// Write your code here:



// Q26 (Hard):
// Ek function 'getCitySafe(person)' banao jo person object se city return kare: `person?.address?.city`. Agar city na mile to fallback mein "City Not Available" return kare (Optional chaining + Nullish coalescing).
// Test Case 1: { address: { city: "Bhopal" } } -> "Bhopal"
// Test Case 2: {} -> "City Not Available"
// Test Case 3: null -> "City Not Available"
// Write your code here:




// ==========================================
// TOPIC 5: NULLISH COALESCING (4 Questions)
// ==========================================

// Q27 (Easy):
// Nullish coalescing operator (`??`) ka use karke ek variable `userInput` ko fallback value "Default Value" assign karo jab `userInput` null ya undefined ho.
// Input: let userInput = null;
// Write your code here:



// Q28 (Medium):
// Ek user ka `score` 0 hai. Logical OR (`||`) aur Nullish Coalescing (`??`) dono se fallback value 10 dekar output compare karo aur difference note karo.
// Input: const score = 0;
// With || : ?
// With ?? : ?
// Write your code here:



// Q29 (Medium):
// Ek user preference object hai: `{ timeout: 0, showNotifications: false }`.
// Nullish coalescing se timeout ki default value 30 seconds set karo bina 0 value ko lose kiye.
// Write your code here:



// Q30 (Hard):
// Ek configuration function 'setupServer(options)' banao jo port aur maxConnections handle kare:
// Port default 8080 hona chahiye agar options.port undefined/null ho (dhyan rahe agar user 0 pass kare to 0 valid mana jaye).
// Write your code here:




// ==========================================
// TOPIC 6: DEFAULT PARAMETERS (4 Questions)
// ==========================================

// Q31 (Easy):
// Ek function 'greet(name = "Friend")' banao jo name pass na karne par "Hello, Friend!" return kare.
// Write your code here:



// Q32 (Easy):
// Ek function 'calculateArea(length, width = length)' banao. Agar width na di jaye to use square maan kar area calculate kare.
// Example: calculateArea(5) -> 25, calculateArea(5, 4) -> 20
// Write your code here:



// Q33 (Medium):
// Ek function 'applyDiscount(price, discountPercent = 10, tax = 5)' banao jo discount apply kare aur tax add karke final amount return kare.
// Write your code here:



// Q34 (Hard):
// Default parameter mein function call ya expression use karo: Ek function 'createUser(name, id = generateId())' banao jisme agar id na di jaye to automatically random ID generate ho.
// Write your code here:




// ==========================================
// TOPIC 7: for...of LOOP (4 Questions)
// ==========================================

// Q35 (Easy):
// Ek array of numbers `[10, 20, 30, 40]` ke sabhi elements ko `for...of` loop use karke console par print karo.
// Write your code here:



// Q36 (Easy):
// String `"JAVASCRIPT"` ke har character ko `for...of` loop se iterate karo aur count karo ki total kitne characters hain.
// Write your code here:



// Q37 (Medium):
// Diye gaye array `[12, -5, 20, -3, 8]` se sirf positive numbers ka sum `for...of` loop se calculate karo.
// Expected Output: 40
// Write your code here:



// Q38 (Hard):
// `for...of` loop ke sath `entries()` method use karke array ke elements ke index aur value dono ek sath print karo.
// Input: const tasks = ["Study", "Gym", "Coding"];
// Expected Output: "Index 0: Study", "Index 1: Gym", "Index 2: Coding"
// Write your code here:




// ==========================================
// TOPIC 8: for...in LOOP (4 Questions)
// ==========================================

// Q39 (Easy):
// Ek object `user = { name: "Aman", age: 24, city: "Indore" }` ki saari keys `for...in` loop se print karo.
// Write your code here:



// Q40 (Easy):
// `for...in` loop use karke object ki sabhi properties aur unki corresponding values ko `${key} -> ${value}` format mein print karo.
// Write your code here:



// Q41 (Medium):
// Ek object ke saare numeric values ka sum `for...in` loop aur `typeof` check se calculate karo.
// Input: const cart = { apples: 50, bananas: 30, storeName: "FreshMart", grapes: 70 };
// Expected Output: Total numeric sum = 150
// Write your code here:



// Q42 (Hard):
// Ek function 'countProperties(obj)' banao jo `for...in` loop se kisi bhi object ki total keys ka count return kare bina `Object.keys()` use kiye.
// Write your code here:




// ==========================================
// TOPIC 9: MAP (7 Questions)
// ==========================================

// Q43 (Easy):
// Ek new Map banao jiska naam 'capitalMap' ho. Isme 3 countries ke naam as key aur unke capital cities as value `set()` karo.
// Example: "India" -> "New Delhi", "France" -> "Paris", "Japan" -> "Tokyo"
// Write your code here:



// Q44 (Easy):
// Upar banaye gaye 'capitalMap' se "India" ka capital `get()` method se retrieve karke print karo.
// Write your code here:



// Q45 (Easy):
// `has()` method ka use karke check karo ki capitalMap mein "Germany" exist karta hai ya nahi.
// Write your code here:



// Q46 (Medium):
// Map mein non-string key use karo: Ek object `{ id: 1 }` ko as key use karke uske corresponding user details value set karo.
// Write your code here:



// Q47 (Medium):
// Map se ek key ko `delete()` karo aur check karo ki `size` property par kya effect padta hai.
// Write your code here:



// Q48 (Medium):
// `forEach()` method use karke Map ke saare key-value pairs ko formatted way mein console par print karo.
// Write your code here:



// Q49 (Hard):
// Word frequency counter: Ek array of words `["apple", "banana", "apple", "orange", "banana", "apple"]` lo.
// Map ka use karke calculate karo ki kaun sa word kitni baar aaya hai.
// Expected Output: Map { 'apple' => 3, 'banana' => 2, 'orange' => 1 }
// Write your code here:




// ==========================================
// TOPIC 10: SET (7 Questions)
// ==========================================

// Q50 (Easy):
// Ek new Set banao 'tagsSet' aur usme `add()` method se 3 unique tags add karo ("javascript", "web", "frontend").
// Write your code here:



// Q51 (Easy):
// 'tagsSet' mein ek existing tag (duplicate) dobara add karke verify karo ki Set duplicate allow nahi karta.
// Write your code here:



// Q52 (Easy):
// `has()` method se check karo ki "python" Set mein present hai ya nahi.
// Write your code here:



// Q53 (Medium):
// Set se ek element ko `delete()` karo aur Set ka updated `size` check karo.
// Write your code here:



// Q54 (Medium):
// Diye gaye duplicate elements wale array se duplicates remove karke ek naya array banao (Set + Spread operator ka use karke).
// Input: const duplicates = [1, 2, 3, 2, 4, 1, 5, 3];
// Expected Output: [1, 2, 3, 4, 5]
// Write your code here:



// Q55 (Medium):
// `for...of` loop use karke Set ke saare unique elements ko iterate karo aur print karo.
// Write your code here:



// Q56 (Hard):
// Do Sets 'setA' aur 'setB' ka Intersection (common elements) find karne ka logic likho.
// Input: setA = new Set([1, 2, 3, 4]), setB = new Set([3, 4, 5, 6])
// Expected Result: Set containing [3, 4]
// Write your code here:




// ==========================================
// TOPIC 11: ES MODULES (4 Questions)
// ==========================================

// Q57 (Easy):
// Named export ka syntax comment form mein likhein jisme do functions `add(a, b)` aur `subtract(a, b)` export ho rahe hon.
// Write your answer/syntax here:



// Q58 (Easy):
// Named import ka syntax likhein jisme upar export kiye gaye `add` aur `subtract` functions ko import kiya ja raha ho.
// Write your answer/syntax here:



// Q59 (Medium):
// Default export ka syntax likhein jisme ek `Calculator` class ya `Logger` function default export ho raha ho. Sath me use import karne ka syntax bhi likhein.
// Write your answer/syntax here:



// Q60 (Hard):
// Ek aisi single import statement ka syntax likhein jisme ek module se uska default export aur sath hi do named exports simultaneously import kiye ja rahe hon.
// Write your answer/syntax here:


console.log("Modern JavaScript Practice questions loaded successfully.");
console.log("========================================\n");
