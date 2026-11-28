// ==========================================
// 15. ARRAY
// ==========================================
// Topics Covered:
// 1. What is an Array (Ordered Collection, Indices, Length)
// 2. Array Creation & Accessing Elements
// 3. Basic Mutator Methods: push(), pop(), shift(), unshift()
// 4. Slicing & Splicing: slice() vs splice()
// 5. Searching Elements: indexOf(), includes(), find(), findIndex()
// 6. Higher-Order Iteration Methods: forEach(), map(), filter(), reduce()
// 7. Utility Methods: concat(), join(), reverse(), sort(), flat()
// 8. Array Destructuring & Spread Operator Basics with Arrays
// ==========================================

// Array :- Array JavaScript mein ek ordered collection hota hai jisme hum ek se zyada values ko ek single variable ke andar store karte hain. Array ke andar ki har value ko "element" kehte hain.

// Hamein Array ki zaroorat kyu hai :- Agar bina array ke multiple students ka data store karna ho:
let student1 = "Rahul";
let student2 = "Pooja";
let student3 = "Amit";

// Array ke sath:
let students = ["Rahul", "Pooja", "Amit"];
console.log(students);
// Output: [ 'Rahul', 'Pooja', 'Amit' ]


// Array declare karne ke tareeqe:
// 1. Array Literal
// 2. new Array() Constructor


// 1. Array Literal :- Sabse simple aur standard tareeqa.
// Syntax :- let arr = [item1, item2, item3];
let fruits = ["Apple", "Mango", "Banana"];
console.log(fruits);
// Output: [ 'Apple', 'Mango', 'Banana' ]


// 2. Array Constructor :-
// Syntax :- let arr = new Array(item1, item2);
let numbers = new Array(10, 20, 30);
console.log(numbers);
// Output: [ 10, 20, 30 ]


// Empty Array :-
let cart = [];
console.log(cart);
// Output: []


// Heterogeneous (Mixed Data Types) Array :- JavaScript array mein different types ki values ek sath store kar sakte hain:
let profile = [
    "Shubham",
    22,
    true,
    null,
    undefined,
    { city: "Indore" },
    ["Cricket", "Coding"]
];
console.log(profile);


// typeof Array :- JavaScript mein Array ka typeof check karne par object aata hai.
console.log(typeof students);
// Output: object


// Note :- new Array() mein agar sirf ek number dete hain to wo utne empty slots ka array bana deta hai:
let a = [5];
console.log(a);
// Output: [ 5 ]

let b = new Array(5);
console.log(b);
// Output: [ <5 empty items> ]


// =========== Array Indexing & Basic Operations============

// Zero-based Indexing :-Array mein elements ki counting 0 se shuru hoti hai:
// Index:        0        1        2
let cities = ["Delhi", "Mumbai", "Pune"];

// Element access karna :-
console.log(cities[0]); // Delhi
console.log(cities[1]); // Mumbai
console.log(cities[2]); // Pune
console.log(cities[3]); // undefined (jo index nahi hai wo undefined deta hai)

// length property :- Array mein kitne elements hain ye batata hai
console.log(cities.length); // 3

// First element access karna :-
console.log(cities[0]);

// Last element access karna :- (arr.length - 1)
console.log(cities[cities.length - 1]); // Pune

// Modern Indexing: at() method (Negative Indexing support!)
// -1 means last item, -2 means 2nd last item:
console.log(cities.at(-1)); // Pune
console.log(cities.at(-2)); // Mumbai


// Element update karna :-
cities[1] = "Bangalore";
console.log(cities);
// Output: [ 'Delhi', 'Bangalore', 'Pune' ]


// ============ Array Methods (Adding & Removing) =============

// 1. push() :- Array ke END (aakhri) mein ek ya zyada element add karta hai aur new length return karta hai.
let items = ["Pen", "Pencil"];
let newLength = items.push("Eraser");
console.log(items);     // [ 'Pen', 'Pencil', 'Eraser' ]
console.log(newLength); // 3

// 2. pop() :- Array ke END se aakhri element ko remove karta hai aur us removed element ko return karta hai.
let removedItem = items.pop();
console.log(items);       // [ 'Pen', 'Pencil' ]
console.log(removedItem); // Eraser

// 3. unshift() :- Array ke START (shuruat) mein element add karta hai aur new length return karta hai.
let unshiftLength = items.unshift("Marker");
console.log(items);         // [ 'Marker', 'Pen', 'Pencil' ]
console.log(unshiftLength); // 3

// 4. shift() :- Array ke START se pehla element remove karta hai aur us removed element ko return karta hai.
let firstRemoved = items.shift();
console.log(items);        // [ 'Pen', 'Pencil' ]
console.log(firstRemoved); // Marker


// ================ Searching & Checking Methods ===============
let colors = ["Red", "Green", "Blue", "Green", "Yellow"];

// 5. includes() :- Check karta hai ki element array mein exist karta hai ya nahi (true / false return karta hai).
console.log(colors.includes("Blue"));  // true
console.log(colors.includes("Purple")); // false

// 6. indexOf() :- Element ka first index return karta hai. Agar element na mile to -1 return karta hai.
console.log(colors.indexOf("Green")); // 1
console.log(colors.indexOf("Black")); // -1

// 7. lastIndexOf() :- Element ka last occurance wala index return karta hai.
console.log(colors.lastIndexOf("Green")); // 3


// ============== Important Utility Methods ===============

// 8. concat() :- Do ya zyada arrays ko jod kar ek NEW array return karta hai (original change nahi hota).
let batch1 = ["Rahul", "Pooja"];
let batch2 = ["Amit", "Sneha"];
let allStudents = batch1.concat(batch2);
console.log(allStudents); // [ 'Rahul', 'Pooja', 'Amit', 'Sneha' ]

// 9. join() :- Array ke sabhi elements ko jod kar ek String bana deta hai.
let words = ["JavaScript", "is", "awesome"];
let sentence = words.join(" ");
console.log(sentence); // "JavaScript is awesome"

let dateParts = ["26", "11", "2026"];
console.log(dateParts.join("-")); // "26-11-2026"

// 10. reverse() :- Original array ke order ko ulta (reverse) kar deta hai (Mutates original array).
let nums = [1, 2, 3, 4, 5];
nums.reverse();
console.log(nums); // [ 5, 4, 3, 2, 1 ]

// 11. slice() :- Array ka ek tukda nikalta hai bina original array ko modify kiye (returns new array).
// Syntax: arr.slice(startIndex, endIndex)  -- endIndex included nahi hota
let animals = ["Cat", "Dog", "Elephant", "Tiger", "Lion"];
let selectedAnimals = animals.slice(1, 4);
console.log(selectedAnimals); // [ 'Dog', 'Elephant', 'Tiger' ]
console.log(animals);         // Original change nahi hua!

// 12. splice() :- Original array mein se elements delete ya insert karta hai (Mutates original array).
// Syntax: arr.splice(startIndex, deleteCount, item1, item2...)
let food = ["Pizza", "Burger", "Sandwich", "Pasta"];

// Index 1 se 1 item delete karo:
let deletedFood = food.splice(1, 1);
console.log(food);        // [ 'Pizza', 'Sandwich', 'Pasta' ]
console.log(deletedFood); // [ 'Burger' ]

// Index 1 par bina delete kiye insert karo:
food.splice(1, 0, "Momos");
console.log(food); // [ 'Pizza', 'Momos', 'Sandwich', 'Pasta' ]


// Note :- Mutating Methods (Original array change karne wale) :- push, pop, shift, unshift, reverse, splice
// Non-Mutating Methods (New array return karne wale) :- concat, slice, join


// ================ Array Loops (Iterating Through Arrays) =================
// 1. for loop :- Traditional tareeqa, index control poora hamare hath me hota hai:
let heroes = ["Ironman", "Thor", "Hulk", "Spiderman"];
for (let i = 0; i < heroes.length; i++) {
    console.log(heroes[i]);
}

// 2. while loop :-
let index = 0;
while (index < heroes.length) {
    console.log(heroes[index]);
    index++;
}

// 3. for...of loop :- Direct values iterate karne ke liye sabse clean loop:
for (let hero of heroes) {
    console.log(hero);
}

// 4. forEach() method :- Array ke har element ke liye ek function execute karta hai:
// Syntax:
// arr.forEach(function(element, index, array) {
//     // code
// });
heroes.forEach((hero, idx) => {
    console.log(`${idx} : ${hero}`);
});


// =============== Powerful Modern Array Methods (Callbacks) ===============
let numbersList = [1, 2, 3, 4, 5, 6];
// 1. map() :- Har element par operation perform karke ek NEW array return karta hai:
let doubled = numbersList.map(num => num * 2);
console.log(doubled);
// Output: [ 2, 4, 6, 8, 10, 12 ]

// 2. filter() :- Condition check karke sirf matching elements ka NEW array banata hai:
let evens = numbersList.filter(num => num % 2 === 0);
console.log(evens);
// Output: [ 2, 4, 6 ]

// 3. reduce() :- Poore array ko calculate karke ek SINGLE value (jaise sum ya total) mein reduce karta hai:
// Syntax: arr.reduce((accumulator, currentValue) => ..., initialValue)
let sumTotal = numbersList.reduce((acc, curr) => acc + curr, 0);
console.log(sumTotal);
// Output: 21

// 4. find() :- Condition match karne wala FIRST element return karta hai:
let found = numbersList.find(num => num > 3);
console.log(found);
// Output: 4

// 5. findIndex() :- Condition match karne wale FIRST element ka index deta hai:
let foundIdx = numbersList.findIndex(num => num > 3);
console.log(foundIdx);
// Output: 3

// 6. some() :- Agar array ka KOI EK bhi element condition satisfy kare to true deta hai:
let hasNegative = numbersList.some(num => num < 0);
console.log(hasNegative); // false

// 7. every() :- Agar array ke SABHI elements condition satisfy kare tabhi true deta hai:
let allPositive = numbersList.every(num => num > 0);
console.log(allPositive); // true


// ============= Multidimensional & Advanced Concepts ==============

// Nested (2D) Array :-
let matrix = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];
console.log(matrix[0][1]); // 2 (row 0, col 1)
console.log(matrix[2][0]); // 7 (row 2, col 0)

// flat() :- Nested array ko single flat array mein convert karta hai:
let nested = [1, [2, 3], [4, [5, 6]]];
console.log(nested.flat(2));
// Output: [ 1, 2, 3, 4, 5, 6 ]

// Array Destructuring :-
let colorsList = ["Red", "Green", "Blue"];
let [firstColor, secondColor] = colorsList;
console.log(firstColor);  // Red
console.log(secondColor); // Green

// Spread Operator (...) with Arrays :-
let teamA = ["Aman", "Rohan"];
let teamB = ["Pooja", "Neha"];
let combinedTeam = [...teamA, ...teamB, "Shubham"];
console.log(combinedTeam);
// [ 'Aman', 'Rohan', 'Pooja', 'Neha', 'Shubham' ]

// Array.isArray() :- Check karne ke liye ki variable Array hai ya nahi:
console.log(Array.isArray([1, 2])); // true
console.log(Array.isArray({}));      // false


// ==========================================
// Array.from() — Array Creation from Iterables
// ==========================================
// Kisi string, Set, ya array-like collection ko real Array mein convert karta hai:
let str = "Shubham";
let charArray = Array.from(str);
console.log("Array.from string:", charArray);
// [ 'S', 'h', 'u', 'b', 'h', 'a', 'm' ]


// ========================================================
// sort() METHOD & NUMERIC COMPARATOR (REACT CRITICAL!)
// ========================================================
// ⚠️ Warning: By default, sort() elements ko ALPHABETICALLY (string format) me sort karta hai:
let unSortedNums = [10, 5, 40, 25, 100];
// Default sort quirk: "100" < "25" (kyunki "1" comes before "2"):
// console.log(unSortedNums.sort()); // [ 10, 100, 25, 40, 5 ] ❌ Wrong numeric order!

// ✅ Correct Numeric Sorting (Comparator function a - b):
// (a, b) => a - b  -> Ascending (Chote se bada)
// (a, b) => b - a  -> Descending (Bade se chota)

let asc = [...unSortedNums].sort((a, b) => a - b);
console.log("Ascending Order :", asc); // [ 5, 10, 25, 40, 100 ]

let desc = [...unSortedNums].sort((a, b) => b - a);
console.log("Descending Order:", desc); // [ 100, 40, 25, 10, 5 ]

// ⚠️ MUTATION TRAP: .sort() original array ko mutate (badal) deta hai!
// Isliye React / Production me safe rehne ke liye:
// 1. Copy banakar sort karo: [...arr].sort((a, b) => a - b)
// 2. Ya modern .toSorted() use karo (ES2023 - non-mutating):
let safeSorted = unSortedNums.toSorted((a, b) => a - b);
console.log("Safe Sorted (Non-Mutating):", safeSorted);
console.log("Original Array Unchanged  :", unSortedNums);
