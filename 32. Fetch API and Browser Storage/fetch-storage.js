// ==========================================
// 32. FETCH API AND BROWSER STORAGE
// ==========================================
// Topics Covered:
// 1. What is an API? (Request/Response, Endpoint, HTTP Methods: GET/POST/PUT/PATCH/DELETE)
// 2. JSON (Syntax & Rules, JS Object vs JSON, JSON.stringify, JSON.parse)
// 3. Fetch API (GET Request, Response Object, response.ok, response.status, response.json)
// 4. Fetch with async/await (try/catch, Status Check, Displaying Data)
// 5. POST Request (method, headers, Content-Type, body: JSON.stringify)
// 6. Fetch Error Handling (Network vs HTTP Errors, response.ok, throw, finally)
// 7. Browser Storage (Purpose, String Limitation, localStorage vs sessionStorage)
// 8. localStorage (setItem, getItem, removeItem, clear, Objects/Arrays with JSON)
// 9. sessionStorage (setItem, getItem, removeItem, clear, Persistence Difference)
// 10. Storage Limitations & Security (No Secrets/Passwords, Same-Origin, Quota, storage Event)
// ==========================================

console.log("========================================");
console.log("   32. FETCH API AND BROWSER STORAGE");
console.log("========================================\n");


// ==========================================
// 1. WHAT IS AN API?
// ==========================================
// API (Application Programming Interface) :- Ek bridge/messenger ki tarah kaam karta hai jiske through aapka frontend JavaScript code backend server se baat karta hai (data mangta ya bhejta hai).
//
// Request & Response:
// - Request  : Frontend (Client) server ko ek URL par request bhejta hai.
// - Response : Server process karke data (usually JSON) aur status code wapas bhejta hai.
// - Endpoint : Server ka specific URL jahan se data milta hai (e.g., `https://jsonplaceholder.typicode.com/users`).
//
// Common HTTP Methods:
// - `GET`    : Server se data read / fetch karne ke liye.
// - `POST`   : Server par naya data create / send karne ke liye.
// - `PUT`    : Existing data ko poori tarah replace/update karne ke liye.
// - `PATCH`  : Existing data ka sirf kuch hissa (partial) update karne ke liye.
// - `DELETE` : Server se data delete karne ke liye.



// ==========================================
// 2. JSON (JAVASCRIPT OBJECT NOTATION)
// ==========================================
// JSON :- Data exchange karne ka ek lightweight text format hai. APIs zyada tar JSON format mein hi data bhejti hain.
//
// JSON Rules & Difference from JS Object:
// 1. JSON mein keys hamesha double quotes `"key"` mein hoti hain (JS Object mein zaroori nahi).
// 2. JSON mein functions, `undefined`, ya comments allowed nahi hote.
// 3. JSON ek string format hota hai, jabki JS Object memory mein ek object hota hai.

console.log("--- 2. JSON (stringify & parse) ---");

const userObj = {
    id: 1,
    name: "Shubham",
    skills: ["HTML", "CSS", "JS"]
};

// (A) JSON.stringify() :- JS Object/Array ko JSON string mein convert karta hai (server par bhejne ya storage mein save karne ke liye):
const jsonString = JSON.stringify(userObj);
console.log("JSON String:", jsonString);
console.log("Type       :", typeof jsonString); // string

// (B) JSON.parse() :- JSON string ko wapas JS Object/Array mein convert karta hai (use karne ke liye):
const parsedObj = JSON.parse(jsonString);
console.log("Parsed Obj :", parsedObj.name, "| Skills:", parsedObj.skills);
console.log("Type       :", typeof parsedObj); // object



// ==========================================
// 3. FETCH API (GET REQUEST & RESPONSE OBJECT)
// ==========================================
// `fetch(url)` :- Browser/JS ka built-in function hai jo network request bhejta hai aur ek **Promise** return karta hai.
//
// Response Object ki important properties/methods:
// - `response.status` : HTTP status code (e.g., 200 OK, 201 Created, 404 Not Found, 500 Server Error).
// - `response.ok`     : Boolean (`true` agar status 200-299 ke beech ho, warna `false`).
// - `response.json()` : Response body ko JSON se JS Object mein parse karta hai.
//   Note: `response.json()` bhi ek **Promise** return karta hai kyunki response stream ko read aur parse karne mein time lagta hai!

// Note: Niche diye gaye examples public testing API (`jsonplaceholder.typicode.com`) use karte hain. Public API ka data/availability future mein change ho sakti hai.

// Basic GET Request using .then():
function getUserWithThen() {
    fetch("https://jsonplaceholder.typicode.com/users/1")
        .then((response) => {
            console.log("HTTP Status:", response.status, "| OK?", response.ok);
            return response.json(); // Ye bhi Promise return karta hai
        })
        .then((userData) => {
            console.log("Fetched User:", userData.name, "-", userData.email);
        })
        .catch((err) => {
            console.log("Fetch Error:", err.message);
        });
}



// ==========================================
// 4. FETCH WITH `async` / `await`
// ==========================================
// `async/await` ke sath `fetch()` likhna zyada clean aur readable hota hai:

async function getPosts() {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/posts/1");
        console.log("Status:", response.status);

        if (!response.ok) {
            throw new Error(`HTTP Error! Status: ${response.status}`);
        }

        const post = await response.json();
        console.log("Post Title:", post.title);
    } catch (error) {
        console.log("Error fetching post:", error.message);
    }
}



// ==========================================
// 5. POST REQUEST
// ==========================================
// Server par naya data bhejne ke liye `fetch(url, options)` mein second argument (options object) pass karte hain:
// - `method: "POST"`
// - `headers: { "Content-Type": "application/json" }` -> Server ko batata hai ki hum JSON data bhej rahe hain.
// - `body: JSON.stringify(data)` -> Request body hamesha string honi chahiye, isliye JS object ko JSON string mein convert karte hain.

async function createPost() {
    const newPost = {
        title: "Learning Fetch API",
        body: "POST request example in JS",
        userId: 1
    };

    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(newPost)
        });

        if (!response.ok) {
            throw new Error(`Failed to create post. Status: ${response.status}`);
        }

        const createdData = await response.json();
        console.log("Created Post Response:", createdData);
    } catch (err) {
        console.log("POST Error:", err.message);
    }
}



// ==========================================
// 6. FETCH ERROR HANDLING
// ==========================================
// Important Concept:
// - Network Error (e.g., internet band hai, DNS fail) -> `fetch()` Promise **reject** karta hai aur seedha `catch` mein jata hai.
// - HTTP Error (e.g., 404 Not Found, 500 Internal Server Error) -> `fetch()` Promise ko **reject NAHI karta**! Wo resolve hota hai, bas `response.ok` `false` hota hai.
// Isliye humein manually `if (!response.ok) throw new Error(...)` likhna padta hai!

async function fetchWithProperHandling(url) {
    let isLoading = true;
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }
        const data = await response.json();
        console.log("Success Data:", data);
    } catch (err) {
        console.log("Handled Error:", err.message);
    } finally {
        isLoading = false; // Cleanup: Loading state hamesha false hogi
        console.log("Cleanup done. isLoading =", isLoading);
    }
}



// ==========================================
// 7. BROWSER STORAGE
// ==========================================
// Browser Storage :- Browser ke andar key-value pairs ke form mein chhota data save karne ki facility deta hai (bina server ke).
// Useful for: Theme preference (dark/light), shopping cart items, user settings.
//
// Important Rule: Browser Storage mein SIRF **strings** store hoti hain!
//
// `localStorage` vs `sessionStorage`:
// - `localStorage`   : Data permanently save rehta hai (tab ya browser close karne ke baad bhi nahi jaata, jab tak user ya JS clear na kare).
// - `sessionStorage` : Data sirf current browser tab/session tak rehta hai. Tab close karte hi data delete ho jata hai.



// ==========================================
// 8. `localStorage` & 9. `sessionStorage`
// ==========================================
if (typeof localStorage !== "undefined" && typeof sessionStorage !== "undefined") {

    console.log("\n--- 8. localStorage ---");

    // (A) Storing & Retrieving Strings:
    localStorage.setItem("theme", "dark");
    console.log("Theme:", localStorage.getItem("theme")); // "dark"

    // (B) Storing Objects & Arrays (using JSON.stringify & JSON.parse):
    const cartItems = [
        { id: 1, name: "Mouse", price: 500 },
        { id: 2, name: "Keyboard", price: 1200 }
    ];
    localStorage.setItem("cart", JSON.stringify(cartItems));

    // Retrieve & Convert back to Array:
    const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
    console.log("Saved Cart:", savedCart);

    // (C) Removing & Clearing:
    localStorage.removeItem("theme"); // Ek specific key hatana
    // localStorage.clear();          // Poora localStorage khaali karna


    console.log("\n--- 9. sessionStorage ---");
    // Exact same methods (`setItem`, `getItem`, `removeItem`, `clear`), bas lifetime sirf current tab tak hoti hai:
    sessionStorage.setItem("currentStep", "2");
    console.log("Session Step:", sessionStorage.getItem("currentStep")); // "2"
    sessionStorage.removeItem("currentStep");
    // sessionStorage.clear();

} else {
    console.log("\nNote: localStorage, sessionStorage aur browser `storage` event browser environment mein run hote hain.");
}



// ==========================================
// 10. STORAGE LIMITATIONS AND SECURITY
// ==========================================
// 1. Not Secure for Sensitive Data :-
//    `localStorage` aur `sessionStorage` mein rakha data koi bhi JavaScript code (ya XSS attack) aur DevTools se easily padh sakta hai.
//    Isliye kabhi bhi **passwords, credit card details, ya secret auth tokens** localStorage mein store na karein!
//
// 2. Same-Origin Restriction :-
//    Ek website (origin = protocol + domain + port) ka storage doosri website access nahi kar sakti.
//
// 3. Storage Quota (~5MB) :-
//    Browser storage ki limit usually ~5MB per origin hoti hai. Limit cross karne par `QuotaExceededError` aata hai.
//
// 4. `storage` Event :-
//    Jab ek tab mein `localStorage` update hota hai, to same origin ke DOOSRE open tabs mein `window.addEventListener("storage", (e) => ...)` fire hota hai (useful for syncing theme/logout across tabs):
//    window.addEventListener("storage", (e) => {
//        console.log("Changed Key:", e.key, "| Old:", e.oldValue, "| New:", e.newValue);
//    });

console.log("\n========================================");
