// ==========================================
// 20. MODERN JAVASCRIPT PRACTICE (ES6+)
// ==========================================
// Topics Covered in Practice Set:
// Topic 1: Destructuring (Q1 - Q10)
// Topic 2: Spread Operator (Q11 - Q16)
// Topic 3: Rest Parameters (Q17 - Q21)
// Topic 4: Optional Chaining (Q22 - Q26)
// Topic 5: Nullish Coalescing (Q27 - Q30)
// Topic 6: Default Parameters (Q31 - Q33)
// Topic 7: Set Data Structure (Q34 - Q35)
// Total Questions: 35 (Arranged Easy to Hard)
// ==========================================

// Instructions:
// - Har question ke niche apna code likhein.
// - Solutions include nahi hain, khud attempt karein.
// - Questions easy se difficult order mein arranged hain.

// ==========================================
// TOPIC 1: DESTRUCTURING (10 Questions)
// ==========================================

// Q1 (Easy):
// Diye gaye array se pehle do colors ko destructure karke variables 'primary' aur 'secondary' mein store karo aur print karo.
// Input: const colors = ["Red", "Green", "Blue", "Yellow"];
// Expected Output: primary -> "Red", secondary -> "Green"
// Write your code here:
const colors = ["Red", "Green", "Blue", "Yellow"];
const [primary, secondary, ,] = colors;
console.log("Primary color :- ", primary);
console.log("Secondary color :- ", secondary);


// Q2 (Easy):
// Diye gaye array se first aur third number extract karo (second number ko skip karna hai).
// Input: const scores = [95, 82, 74, 60];
// Expected Output: firstScore -> 95, thirdScore -> 74
// Write your code here:
const scores = [95, 82, 74, 60];
const [first, , third,] = scores;
console.log("First :- ", first);
console.log("Third :- ", third);


// Q3 (Easy):
// Do variables 'a = 5' aur 'b = 10' ki values ko bina third variable use kiye Array Destructuring se swap karo.
// Input: let a = 5, b = 10;
// Expected Output: a -> 10, b -> 5
// Write your code here:
let a = 5, b = 10;
[a, b] = [b, a];
console.log(a, b);


// Q4 (Easy):
// Ek student object se 'name' aur 'age' properties ko Object Destructuring ke through extract karo.
// Input: const student = { name: "Rohan", age: 21, rollNo: 105, course: "BCA" };
// Expected Output: name -> "Rohan", age -> 21
// Write your code here:
const student = {
    name: "Rohan",
    age: 21,
    rollNo: 105,
    course: "BCA"
};
const { name, age } = student;
console.log(`Name :- ${name} and Age :- ${age}`);



// Q5 (Medium):
// Diye gaye object se 'title' aur 'price' extract karo, sath mein 'inStock' property ko destructure karte waqt default value 'true' assign karo agar wo missing ho.
// Input: const item = { title: "Wireless Mouse", price: 799 };
// Expected Output: title -> "Wireless Mouse", price -> 799, inStock -> true
// Write your code here:
const item = {
    title: "Wireless Mouse",
    price: 799
};
const { title, price, inStock = true } = item;
console.log(`Title :- ${title} and Price :- ${price} and InStock :- ${inStock}`);


// Q6 (Medium):
// Ek object se 'user_id' ko 'id' variable mein aur 'user_email' ko 'email' variable mein rename karke destructure karo.
// Input: const account = { user_id: "USR-99", user_email: "test@domain.com" };
// Expected Output: id -> "USR-99", email -> "test@domain.com"
// Write your code here:
const account = {
    user_id: "USR-99",
    user_email: "test@domain.com"
};
const { user_id: id, user_email: email } = account;
console.log(`User Id :- ${id} and User Email :- ${email}`);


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
const userProfile = {
    id: 1,
    username: "shubham_d",
    location: {
        city: "Indore",
        state: "MP",
        pincode: 452001
    }
};
const { location: { city, pincode } } = userProfile;

console.log("City :- ", city);
console.log("Pincode :- ", pincode);



// Q8 (Medium):
// Ek function banao 'displayProductInfo({ title, price, brand = "Generic" })' jo parameter level par hi object ko destructure kare aur product details print kare.
// Input: displayProductInfo({ title: "Keyboard", price: 1200 })
// Expected Output: "Product: Keyboard | Price: ₹1200 | Brand: Generic"
// Write your code here:
function displayProductInfo({ title, price, brand = "generic" }) {
    console.log("Product :- ", title);
    console.log("Price :- ", price);
    console.log("Brand :- ", brand);
}

displayProductInfo({ title: "Keyboard", price: 1200 });


// Q9 (Hard):
// Diye gaye nested array se nested destructuring use karke value 99 aur 'admin' extract karo.
// Input: const config = [101, [88, 99], { role: "admin" }];
// Expected Output: specialVal -> 99, userRole -> "admin"
// Write your code here:
const config = [101, [88, 99], { role: "admin" }];
const [, [, specialVal], { role: userRole }] = config;
console.log("specialVal :- ", specialVal);
console.log("userRole :- ", userRole);


// Q10 (Hard):
// Ek function banao 'processOrder' jo ek order object receive karta hai:
// { orderId: "ORD-123", customer: { name: "Anjali" }, items: ["Book", "Pen"] }
// Destructure orderId, customerName, aur firstItem in a single line or destructuring assignment with default values.
// Write your code here:
function processOrder(order) {
    const { orderId, customer: { name }, items: [firstItem,] } = order;

    console.log("Order id :- ", orderId);
    console.log("Customer Name :- ", name);
    console.log("First Item :- ", firstItem);
}
processOrder({ orderId: "ORD-123", customer: { name: "Anjali" }, items: ["Book", "Pen"] });


// ==========================================
// TOPIC 2: SPREAD OPERATOR (6 Questions)
// ==========================================

// Q11 (Easy):
// Spread operator ka use karke 'fruits' array ki shallow copy 'fruitsCopy' banao aur check karo ki original array mutate na ho.
// Input: const fruits = ["Apple", "Banana", "Orange"];
// Write your code here:
const fruits = ["Apple", "Banana", "Orange"];
const newcopy = [...fruits];
newcopy.push("hello");
console.log(fruits);
console.log(newcopy);


// Q12 (Easy):
// Do arrays 'boys' aur 'girls' ko spread operator se merge karke ek single array 'allStudents' banao.
// Input: const boys = ["Aman", "Rohan"]; const girls = ["Pooja", "Sneha"];
// Expected Output: ["Aman", "Rohan", "Pooja", "Sneha"]
// Write your code here:
const boys = ["Aman", "Rohan"];
const girls = ["Pooja", "Sneha"];
const allStudents = [...boys, ...girls];
console.log(allStudents);


// Q13 (Medium):
// Ek array ke shuru mein 0 aur aakhri mein 100 add karo Spread Operator ki help se, bina push/unshift use kiye.
// Input: const middleNumbers = [10, 20, 30];
// Expected Output: [0, 10, 20, 30, 100]
// Write your code here:
const middleNumbers = [10, 20, 30];
const newone = [0, ...middleNumbers, 100];
console.log(newone);


// Q14 (Medium):
// Spread operator use karke ek object 'settings' ki clone copy banao aur clone copy mein 'theme' ko 'dark' se update karo bina original ko change kiye.
// Input: const settings = { theme: "light", volume: 80 };
// Write your code here:
const settings = {
    theme: "dark",
    volume: 56
};
const newc = { ...settings };
newc.theme = "Light";
newc.volume = 100;
console.log(settings);
console.log(newc);


// Q15 (Medium):
// Do objects 'defaultConfig' aur 'userCustomConfig' ko merge karo jisme user ke custom values default values ko override karein.
// Input:
// const defaultConfig = { host: "localhost", port: 3000, debug: false };
// const userCustomConfig = { port: 5000, debug: true };
// Expected Output: { host: "localhost", port: 5000, debug: true }
// Write your code here:
const defaultConfig = {
    host: "localhost",
    port: 3000, debug: false
};
const userCustomConfig = {
    port: 5000,
    debug: true
};
const newset = { ...defaultConfig, ...userCustomConfig };
console.log(newset);


// Q16 (Hard):
// Ek array of numbers `[14, 52, 98, 31, 7]` ka maximum aur minimum number find karo `Math.max` aur `Math.min` mein Spread Operator pass karke.
// Expected Output: Max: 98, Min: 7
// Write your code here:
let arr = [14, 52, 98, 31, 7];
console.log("Min :- ", Math.min(...arr));
console.log("Max :- ", Math.max(...arr));



// ==========================================
// TOPIC 3: REST PARAMETERS (5 Questions)
// ==========================================

// Q17 (Easy):
// Ek function 'sumAll(...numbers)' banao jo chahe kitne bhi numbers pass kiye jayein, unka total sum return kare.
// Example: sumAll(1, 2, 3, 4, 5) -> 15
// Write your code here:
function sumAll(...numbers) {
    let sum = 0;
    for (let num of numbers) {
        sum += num;
    }
    console.log("Sum :- ", sum);
}

sumAll(1, 2, 3, 4, 5, 6, 7, 8, 9, 10);


// Q18 (Easy):
// Rest parameter ka use karke ek function 'countArguments(...args)' banao jo total kitne arguments pass huye hain wo count return kare.
// Example: countArguments("a", "b", "c") -> 3
// Write your code here:
function countArguments(...args) {
    let count = 0;
    for (let arg in args) {
        count++;
    }
    console.log("Arguments :- ", count);
}
countArguments('a', 'bv', 'vb');


// Q19 (Medium):
// Ek function 'multiplyByFactor(factor, ...nums)' banao jisme pehla argument multiplier ho, aur baki sabhi numbers ko us multiplier se multiply karke new array return kare.
// Example: multiplyByFactor(2, 5, 10, 15) -> [10, 20, 30]
// Write your code here:
function multiplyByFactor(factor, ...nums) {
    let newaw = [];
    for (let n of nums) {
        newaw.push(factor * n);
    }
    return newaw;
}
console.log(multiplyByFactor(12, 3, 4, 5, 3, 4, 5, 6));


// Q20 (Medium):
// Array destructuring ke sath Rest operator ka use karo: first aur second item ko alag variable mein lo aur baki sabhi elements ko 'otherItems' array mein store karo.
// Input: const colors = ["Red", "Blue", "Green", "Yellow", "Purple"];
// Expected Output: first -> "Red", second -> "Blue", otherItems -> ["Green", "Yellow", "Purple"]
// Write your code here:
const colors1 = ["Red", "Blue", "Green", "Yellow", "Purple"];
const [first1, second1, ...otherItems] = colors1;
console.log("First :- ", first1);
console.log("Second :- ", second1);
console.log("Other Items :- ", otherItems);



// Q21 (Hard):
// Ek function 'printLeaderboard(winner, runnerUp, ...participants)' banao jo winner, runnerUp aur baki participants ki formatted string print kare. Agar koi participant na ho to safe message de.
// Write your code here:
function printLeaderboard(winner, runnerUp, ...participants) {
    console.log(`Winner :- ${winner}`);
    console.log(`Runner Up :- ${runnerUp}`);

    if (participants.length === 0) {
        console.log("No other participants.");
    } else {
        console.log(`Other Participants :- ${participants.join(", ")}`);
    }
}
printLeaderboard("Aman", "Rohan", "Pooja", "Sneha", "Rahul");



// ==========================================
// TOPIC 4: OPTIONAL CHAINING (5 Questions)
// ==========================================

// Q22 (Easy):
// Diye gaye object se safe tareeqe se `user.profile.avatar` access karo optional chaining (`?.`) se taaki error throw na ho.
// Input: const user = { id: 101, profile: null };
// Expected Output: undefined
// Write your code here:
const user = { id: 101, profile: null };
console.log("Profile :- ", user.profile?.avtar);


// Q23 (Easy):
// Ek API response object mein se `order.shipping.address.zipcode` access karo safely using `?.`.
// Input: const order = { orderId: "A1" };
// Expected Output: undefined (bina TypeError crash ke)
// Write your code here:
const order = { orderId: "A1" };
console.log("Zipcode :- ", order?.shipping?.address?.zipcode);


// Q24 (Medium):
// Optional chaining se check karo ki object ke andar `calculateBonus` method exist karta hai ya nahi; agar karta hai to invoke karo, nahi karta to gracefully undefined return ho.
// Input 1: const emp1 = { name: "Vikas", calculateBonus: () => 5000 };
// Input 2: const emp2 = { name: "Suresh" };
// Write your code here:
const emp1 = { name: "Vikas", calculateBonus: () => 5000 };
const emp2 = { name: "Suresh" };
console.log("value1 :- ", emp1.calculateBonus());
console.log("Value2 :- ", emp2?.calculateBonus);


// Q25 (Medium):
// Optional chaining ko array indexing ke sath use karo: Diye gaye array mein 5th index par rakhe object ki property safely access karo.
// Input: const list = [{ title: "Item 1" }, { title: "Item 2" }];
// Target: list?.[5]?.title
// Write your code here:
const list = [{ title: "Item 1" }, { title: "Item 2" }];
console.log("List 5 :- ", list?.[5]?.title);


// Q26 (Hard):
// Ek function 'getCitySafe(person)' banao jo person object se city return kare: `person?.address?.city`. Agar city na mile to fallback mein "City Not Available" return kare (Optional chaining + Nullish coalescing).
// Test Case 1: { address: { city: "Bhopal" } } -> "Bhopal"
// Test Case 2: {} -> "City Not Available"
// Test Case 3: null -> "City Not Available"
// Write your code here:
function getCitySafe(person) {
    return person?.address?.city;
}
console.log("City :- ", getCitySafe({ address: { city: "Bhopal" } }));
console.log("City :- ", getCitySafe({}));
console.log("City :- ", getCitySafe(null));



// ==========================================
// TOPIC 5: NULLISH COALESCING (4 Questions)
// ==========================================
// Q27 (Easy):
// Nullish coalescing operator (`??`) ka use karke ek variable `userInput` ko fallback value "Default Value" assign karo jab `userInput` null ya undefined ho.
// Input: let userInput = null;
// Write your code here:
let userInput = null;
userInput = userInput ?? "Default Value";
console.log(userInput);


// Q28 (Medium):
// Ek user ka `score` 0 hai. Logical OR (`||`) aur Nullish Coalescing (`??`) dono se fallback value 10 dekar output compare karo aur difference note karo.
// Input: const score = 0;
// With || : ?
// With ?? : ?
// Write your code here:
const score = 0;
console.log("With || :", score || 10);
console.log("With ?? :", score ?? 10);


// Q29 (Medium):
// Ek user preference object hai: `{ timeout: 0, showNotifications: false }`.
// Nullish coalescing se timeout ki default value 30 seconds set karo bina 0 value ko lose kiye.
// Write your code here:
const userPreference = {
    timeout: 0,
    showNotifications: false
};
const timeout = userPreference.timeout ?? 30;
console.log(timeout);


// Q30 (Hard):
// Ek configuration function 'setupServer(options)' banao jo port aur maxConnections handle kare:
// Port default 8080 hona chahiye agar options.port undefined/null ho (dhyan rahe agar user 0 pass kare to 0 valid mana jaye).
// Write your code here:
function setupServer(options) {
    const port = options.port ?? 8080;
    const maxConnections = options.maxConnections ?? 100;
    console.log("Port :- ", port);
    console.log("Max Connections :- ", maxConnections);
}
setupServer({ port: 0, maxConnections: 50 });



// ==========================================
// TOPIC 6: DEFAULT PARAMETERS (3 Questions)
// ==========================================

// Q31 (Easy):
// Ek function 'greet(name = "Friend")' banao jo name pass na karne par "Hello, Friend!" return kare.
// Write your code here:
function greet(name = "friend") {
    console.log("Hello ,", name);
}
greet();
greet('shubham');


// Q32 (Easy):
// Ek function 'calculateArea(length, width = length)' banao. Agar width na di jaye to use square maan kar area calculate kare.
// Example: calculateArea(5) -> 25, calculateArea(5, 4) -> 20
// Write your code here:
function calculateArea(length, width = length) {
    console.log(length * width);
}
calculateArea(10);


// Q33 (Hard):
// Default parameter mein function call ya expression use karo: Ek function 'createUser(name, id = generateId())' banao jisme agar id na di jaye to automatically random ID generate ho.
// Write your code here:
function createUser(name, id = generateId()) {
    console.log("Your Id is :- ", name + id);
}
function generateId() {
    return parseInt(Math.random() * 10000);
}
createUser("ranudd");
createUser("shubha", 2030);



// ==========================================
// TOPIC 7: SET (2 Questions)
// ==========================================

// Q34 (Easy):
// Ek new Set banao 'tagsSet' aur usme `add()` method se 3 unique tags add karo ("javascript", "web", "frontend").
// Write your code here:
let tagsSet = new Set();
tagsSet.add("javascript");
tagsSet.add("web");
tagsSet.add("frontend");
console.log(tagsSet);



// Q35 (Easy):
// `has()` method se check karo ki "python" Set mein present hai ya nahi.
// Write your code here:
console.log("HAi YA nahi :- ", tagsSet.has("python"));