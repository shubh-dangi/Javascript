// ==========================================
// 16. ARRAY PRACTICE - BASIC ARRAY PROBLEMS
// ==========================================
// Topics Practiced:
// 1. Finding maximum and minimum elements in an array
// 2. Reversing an array and removing duplicates
// 3. Searching elements using indexOf() and includes()
// ==========================================

console.log("========================================");
console.log("       📚 JAVASCRIPT ARRAY PRACTICE");
console.log("========================================\n");

// 1. Favorite Movies List
let favMovies = ["3 Idiots", "Dangal", "Inception", "Interstellar", "Chhichhore"];

console.log("--- 1. Favorite Movies ---");
console.log(favMovies);
console.log(`Total Movies : ${favMovies.length}\n`);

// 2. Student Profile Array
let studentProfile = [
    "Shubham",
    22,
    true,
    ["HTML", "CSS", "JS"],
    { city: "Indore" }
];

console.log("--- 2. Student Profile ---");
console.log(studentProfile);
console.log(`Name    : ${studentProfile[0]}`);
console.log(`Skills  : ${studentProfile[3]}\n`);

// 3. Array Literal vs Array Constructor
let arr1 = [10];
let arr2 = new Array(10);

console.log("--- 3. Literal vs Constructor ---");
console.log("arr1        :", arr1);
console.log("arr2        :", arr2);
console.log(`arr1 length : ${arr1.length}`);
console.log(`arr2 length : ${arr2.length}\n`);

// 4. Grocery List
let groceryItems = ["Milk", "Bread", "Eggs", "Butter"];

console.log("--- 4. Grocery List ---");
console.log(groceryItems);
console.log(`Total Items : ${groceryItems.length}\n`);

console.log("========================================");
