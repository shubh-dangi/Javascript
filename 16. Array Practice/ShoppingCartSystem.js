// ==========================================
// 16. ARRAY PRACTICE - SHOPPING CART MANAGEMENT
// ==========================================
// Topics Practiced:
// 1. Managing dynamic list of items using push() and splice()
// 2. Finding items using findIndex() and includes()
// 3. Calculating total price and tax across cart array using reduce()
// ==========================================

console.log("========================================");
console.log("       🛒 E-COMMERCE CART SYSTEM");
console.log("========================================\n");

let cart = ["Laptop", "Wireless Mouse", "Keyboard"];

// 1. Initial State
console.log("--- 1. Initial Cart ---");
console.log(cart);
console.log(`Total Items : ${cart.length}\n`);

// 2. push() - New item added at the end
cart.push("Headphones");
console.log("--- 2. After Adding Headphones (push) ---");
console.log(cart);
console.log(`Total Items : ${cart.length}\n`);

// 3. unshift() - Priority item added at the beginning
cart.unshift("Mousepad (Free Gift)");
console.log("--- 3. After Adding Free Gift at Top (unshift) ---");
console.log(cart);
console.log(`Total Items : ${cart.length}\n`);

// 4. pop() - Last item removed
let removedLast = cart.pop();
console.log("--- 4. Removed Last Item (pop) ---");
console.log(`Removed Item : ${removedLast}`);
console.log("Current Cart :", cart, "\n");

// 5. shift() - First item removed
let removedFirst = cart.shift();
console.log("--- 5. Removed First Item (shift) ---");
console.log(`Removed Item : ${removedFirst}`);
console.log("Current Cart :", cart, "\n");

// 6. includes() & indexOf() - Searching items
console.log("--- 6. Search Items ---");
let itemToSearch = "Wireless Mouse";
if (cart.includes(itemToSearch)) {
    let position = cart.indexOf(itemToSearch);
    console.log(`✅ ${itemToSearch} is in cart at index: ${position}`);
} else {
    console.log(`❌ ${itemToSearch} not found in cart`);
}
console.log("\n");

// 7. splice() - Remove specific item by index
// Suppose user wants to remove 'Keyboard'
let keyboardIndex = cart.indexOf("Keyboard");
if (keyboardIndex !== -1) {
    let deleted = cart.splice(keyboardIndex, 1);
    console.log("--- 7. Remove 'Keyboard' via splice ---");
    console.log(`Removed : ${deleted}`);
    console.log("Current Cart :", cart, "\n");
}

// 8. join() - Print invoice summary string
console.log("--- 8. Final Cart Summary ---");
let invoiceString = cart.join(" | ");
console.log(`Items in Bill : ${invoiceString}`);
console.log(`Total Count   : ${cart.length}`);

console.log("\n========================================");
