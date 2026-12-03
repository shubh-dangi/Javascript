// ==========================================
// 33. FETCH API AND BROWSER STORAGE PRACTICE
// ==========================================
// Topics Covered in Practice Set:
// Topic 1: APIs & JSON Conversion (Q1 - Q6)
// Topic 2: Fetch API (GET Request & Response) (Q7 - Q12)
// Topic 3: POST Request & Fetch Error Handling (Q13 - Q18)
// Topic 4: localStorage (Q19 - Q24)
// Topic 5: sessionStorage, Limitations & Security (Q25 - Q30)
// Total Questions: 30 (Arranged Easy to Hard)
// ==========================================
// Instructions:
// - Har question ke niche apna code ya answer likhein.
// - Fetch aur Browser Storage questions browser environment (ya public testing API) par test kar sakte hain.
// - Solutions include nahi hain, khud attempt karein.

console.log("========================================");
console.log(" 33. FETCH API & STORAGE PRACTICE SET");
console.log("========================================\n");


// ==========================================
// TOPIC 1: APIS & JSON CONVERSION (Q1 - Q6)
// ==========================================

// Q1 (Easy):
// HTTP methods `GET`, `POST`, `PUT`, `PATCH`, aur `DELETE` mein se har ek ka 1-line purpose likho.
// Write your answer here:



// Q2 (Easy):
// Ek JavaScript object `const product = { id: 101, name: "Laptop", inStock: true };` ko `JSON.stringify()` se JSON string mein convert karo aur type check karo.
// Write your code here:



// Q3 (Easy):
// Diye gaye JSON string `'{"city":"Indore","pincode":452001}'` ko `JSON.parse()` se wapas JS object mein convert karke `city` print karo.
// Write your code here:



// Q4 (Medium):
// JavaScript Object aur JSON ke beech 2 main differences likho.
// Write your answer here:



// Q5 (Medium):
// Output Prediction:
// const obj = { name: "Aman", greet: function() { return "Hi"; }, age: undefined };
// console.log(JSON.stringify(obj));
// Write your answer here:



// Q6 (Hard):
// Debugging Question:
// Niche diye gaye JSON string par `JSON.parse()` fail kyu ho raha hai? Fix karo aur `try...catch` ke andar parse karo:
// const badJson = "{ name: 'Shubham', age: 23 }";
// Write your answer / fixed code here:




// ==========================================
// TOPIC 2: FETCH API - GET REQUEST & RESPONSE (Q7 - Q12)
// ==========================================
// Public Test API: https://jsonplaceholder.typicode.com

// Q7 (Easy):
// `fetch()` aur `.then()` use karke `https://jsonplaceholder.typicode.com/users/1` se user data fetch karo aur console par print karo.
// Write your code here:



// Q8 (Easy):
// `fetch()` mein `response.json()` bhi ek Promise kyu return karta hai? Short mein explain karo.
// Write your answer here:



// Q9 (Medium):
// `async/await` use karke ek function `fetchAllUsers()` likho jo `https://jsonplaceholder.typicode.com/users` se sabhi users fetch kare aur har user ka `name` aur `email` print kare.
// Write your code here:



// Q10 (Medium):
// Ek `async function getPostById(id)` banao jo `https://jsonplaceholder.typicode.com/posts/${id}` se post fetch kare, `response.status` aur `response.ok` print kare, aur post ka `title` return kare.
// Write your code here:



// Q11 (Medium):
// Output Prediction:
// `fetch("https://jsonplaceholder.typicode.com/users/1").then(res => console.log(res.ok, res.status));`
// Agar request successful ho to `res.ok` aur `res.status` kya print honge?
// Write your answer here:



// Q12 (Hard):
// Practical Task:
// Ek `async function displayUsersInList()` likho jo API se users fetch kare aur har user ke naam ke liye ek `<li>` element create karke `<ul id="user-list">` mein append kare.
// Write your code here:




// ==========================================
// TOPIC 3: POST REQUEST & FETCH ERROR HANDLING (Q13 - Q18)
// ==========================================

// Q13 (Easy):
// `POST` request bhejte waqt `headers: { "Content-Type": "application/json" }` aur `body: JSON.stringify(data)` likhna kyu zaroori hota hai?
// Write your answer here:



// Q14 (Medium):
// Ek `async function createNewPost(title, body)` banao jo `https://jsonplaceholder.typicode.com/posts` par `POST` request bheje aur server se mila created object console par print kare.
// Write your code here:



// Q15 (Medium):
// Agar API URL par `404 Not Found` error aaye, to kya `fetch()` automatically `.catch()` block mein jata hai? Reason ke sath explain karo.
// Write your answer here:



// Q16 (Medium):
// Ek `async function safeFetch(url)` banao jo:
// 1. `try...catch...finally` use kare.
// 2. Agar `!response.ok` ho to `throw new Error("HTTP Error: " + response.status)` throw kare.
// 3. `finally` block mein `"Request finished"` print kare.
// Write your code here:



// Q17 (Hard):
// Debugging Question:
// Niche diye gaye POST request code mein 2 mistakes hain. Identify karo aur fix karo:
// async function sendData(user) {
//     const res = await fetch("https://jsonplaceholder.typicode.com/users", {
//         method: "POST",
//         body: user
//     });
//     const data = res.json();
//     console.log(data);
// }
// Write your fixed code here:



// Q18 (Hard):
// Ek invalid endpoint `https://jsonplaceholder.typicode.com/invalid-url-999` par `safeFetch()` call karke verify karo ki `404` error properly catch aur print hota hai.
// Write your code here:




// ==========================================
// TOPIC 4: `localStorage` (Q19 - Q24)
// ==========================================

// Q19 (Easy):
// `localStorage.setItem()` aur `localStorage.getItem()` use karke key `"username"` mein `"Shubham"` save karo aur phir read karke print karo.
// Write your code here:



// Q20 (Easy):
// `localStorage.removeItem()` aur `localStorage.clear()` mein kya difference hai?
// Write your answer here:



// Q21 (Medium):
// Practical Task (Saving User Preferences):
// Ek object `const settings = { theme: "dark", fontSize: 16, notifications: true };` ko `localStorage` mein save karo, aur phir wapas retrieve karke `settings.theme` print karo.
// Write your code here:



// Q22 (Medium):
// Ek array `const favoriteColors = ["Blue", "Black", "Green"];` ko `localStorage` mein store karo, retrieve karo, usme `"Red"` push karo, aur updated array wapas `localStorage` mein save karo.
// Write your code here:



// Q23 (Medium):
// Debugging Question:
// Agar aap directly `localStorage.setItem("user", { name: "Aman" });` likhte hain, to `localStorage.getItem("user")` kya return karega aur kyu?
// Write your answer here:



// Q24 (Hard):
// Practical Task (Safe Storage Helper):
// Do helper functions `saveToStorage(key, value)` aur `getFromStorage(key)` banao jo kisi bhi JS object/array ko safely `JSON.stringify` se save karein aur `JSON.parse` se retrieve karein (agar key na mile to `null` return kare).
// Write your code here:




// ==========================================
// TOPIC 5: `sessionStorage`, LIMITATIONS & SECURITY (Q25 - Q30)
// ==========================================

// Q25 (Easy):
// `localStorage` aur `sessionStorage` ke beech main difference kya hai? Kab kaun sa use karna chahiye?
// Write your answer here:



// Q26 (Easy):
// `sessionStorage` mein key `"otpVerified"` ki value `"true"` save karo, print karo, aur phir `removeItem()` se delete karo.
// Write your code here:



// Q27 (Medium):
// Security Question:
// Humein passwords, bank details, ya secret tokens `localStorage` mein store kyu nahi karne chahiye?
// Write your answer here:



// Q28 (Medium):
// Same-Origin Policy ka Browser Storage par kya asar padta hai? Short mein explain karo.
// Write your answer here:



// Q29 (Hard):
// Agar `localStorage` ki ~5MB storage quota full ho jaye aur aap naya bada data `setItem()` se save karne ki koshish karein, to kya error aa sakta hai aur aap use `try...catch` se kaise handle karenge?
// Write your code here:



// Q30 (Hard):
// `storage` event kya hota hai aur multi-tab web apps mein (jaise ek tab mein theme dark karne par doosre open tab mein bhi theme update hona) kaise kaam karta hai? Basic event listener syntax likho.
// Write your code here:



console.log("Fetch API & Browser Storage practice questions loaded successfully.");
console.log("========================================");
