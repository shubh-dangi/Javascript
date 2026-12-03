// ==========================================
// 26. DOM (DOCUMENT OBJECT MODEL)
// ==========================================
// Topics Covered:
// 1. What is DOM? (Document Object Model, HTML Source vs DOM)
// 2. DOM Tree (Document, Element, Text Nodes, Parent/Child/Sibling)
// 3. Selecting Elements (getElementById, getElementsByClassName/TagName, querySelector/All, Live vs Static)
// 4. Changing Text & Content (textContent, innerText, innerHTML, Security Risk)
// 5. Changing Attributes (getAttribute, setAttribute, removeAttribute, hasAttribute, src/href/id)
// 6. Changing Styles (style Property, camelCase CSS Properties)
// 7. classList (add, remove, toggle, contains)
// 8. Creating & Removing Elements (createElement, createTextNode, append, appendChild, prepend, remove, removeChild)
// 9. DOM Traversal (parentElement, children, firstElementChild, lastElementChild, next/previousElementSibling)
// ==========================================

console.log("========================================");
console.log("   26. DOM (DOCUMENT OBJECT MODEL)");
console.log("========================================\n");


// ==========================================
// 1. WHAT IS DOM?
// ==========================================
// DOM (Document Object Model) :- Jab browser ek HTML page ko load karta hai, to wo poore HTML document ko ek JavaScript Object tree ke roop mein convert kar deta hai. Isi tree-like object structure ko DOM kehte hain.
// - JavaScript isi `document` object ke through HTML elements ko read, change, add ya delete kar sakta hai.
//
// HTML Source vs DOM Representation :-
// - HTML Source: Wo static `.html` file jo aapne code editor mein likhi hai.
// - DOM: Browser ki memory mein bana hua live object model. Agar JS se koi element change ya add kiya jaye, to DOM update ho jata hai (HTML source file change nahi hoti).


// ==========================================
// 2. DOM TREE
// ==========================================
// DOM ek tree structure follow karta hai jisme har cheez ek "Node" hoti hai:
//
// Sample HTML:
// <html>
//   <head><title>My Page</title></head>
//   <body>
//     <h1 id="title">Hello</h1>
//     <p class="desc">Welcome</p>
//   </body>
// </html>
//
// DOM Tree Structure:
// document (Document Node - Root)
//   └── <html> (Element Node)
//         ├── <head> (Element Node)
//         └── <body> (Element Node - Parent of <h1> and <p>)
//               ├── <h1> (Element Node) ──> "Hello" (Text Node)
//               └── <p>  (Element Node) ──> "Welcome" (Text Node)
//
// Relationships:
// - Parent: `<body>` is parent of `<h1>` and `<p>`.
// - Children: `<h1>` and `<p>` are children of `<body>`.
// - Siblings: `<h1>` and `<p>` are siblings (same parent).



// ==========================================
// Browser-ready Examples (Browser Console / HTML ke sath run karein)
// ==========================================
if (typeof document !== "undefined") {

    // ==========================================
    // 3. SELECTING ELEMENTS
    // ==========================================
    // Sample HTML:
    // <h1 id="main-heading">Welcome</h1>
    // <p class="info">Para 1</p>
    // <p class="info">Para 2</p>

    // (A) document.getElementById("id") :-
    // Single element return karta hai (unique id se). Nahi milne par `null` deta hai.
    const heading = document.getElementById("main-heading");
    console.log("By ID:", heading);

    // (B) document.getElementsByClassName("class") :-
    // Live `HTMLCollection` return karta hai (array jaisa dikhta hai, par array nahi hota).
    const infoParas = document.getElementsByClassName("info");
    console.log("By ClassName (HTMLCollection):", infoParas);

    // (C) document.getElementsByTagName("tag") :-
    // Tag name se saare matching elements ki Live `HTMLCollection` deta hai.
    const allParagraphs = document.getElementsByTagName("p");
    console.log("By TagName:", allParagraphs);

    // (D) document.querySelector("cssSelector") :-
    // CSS selector (#id, .class, tag, div > p) use karke SIRF PEHLA matching element return karta hai.
    const firstPara = document.querySelector(".info");
    console.log("querySelector (First match):", firstPara);

    // (E) document.querySelectorAll("cssSelector") :-
    // CSS selector se match hone wale SAARE elements ki Static `NodeList` return karta hai (is par `.forEach()` chal jata hai).
    const allInfoParas = document.querySelectorAll(".info");
    console.log("querySelectorAll (NodeList):", allInfoParas);

    // Difference: querySelector() vs querySelectorAll()
    // - `querySelector()`    -> Sirf pehla matching element (ya `null`).
    // - `querySelectorAll()` -> Saare matching elements ki NodeList (empty NodeList agar kuch na mile).
    //
    // Difference: Live HTMLCollection vs Static NodeList
    // - Live (`getElementsByClassName` / `getElementsByTagName`): Agar DOM mein naya element add/remove ho, to collection automatically update ho jati hai.
    // - Static (`querySelectorAll`): Ek snapshot hota hai; baad mein DOM change hone par ye list automatically update nahi hoti.



    // ==========================================
    // 4. CHANGING TEXT AND CONTENT
    // ==========================================
    // Sample HTML:
    // <div id="box">Hello <span style="display:none">Hidden</span> World</div>

    const box = document.getElementById("box");

    // (A) textContent :-
    // Element ke andar ka SAARA text deta/badalta hai (hidden text bhi include karta hai, CSS ignore karta hai). Fast aur safe hai.
    console.log("textContent:", box?.textContent); // "Hello Hidden World"

    // (B) innerText :-
    // Sirf VISIBLE text deta/badalta hai (CSS styling jaise `display: none` ko respect karta hai).
    console.log("innerText  :", box?.innerText);   // "Hello World"

    // (C) innerHTML :-
    // Text ke sath HTML tags ko bhi parse aur render karta hai.
    if (box) {
        box.innerHTML = "<strong>Updated</strong> Content";
    }

    // Security Risk of innerHTML (XSS - Cross-Site Scripting) :-
    // Kabhi bhi user ke untrusted input ko directly `innerHTML` mein mat daalein!
    // Example: Agar user input mein `<img src=x onerror="alert('Hacked')">` bhej de, to `innerHTML` use execute kar dega.
    // Plain text ke liye hamesha `textContent` use karein.



    // ==========================================
    // 5. CHANGING ATTRIBUTES
    // ==========================================
    // Sample HTML:
    // <a id="my-link" href="https://example.com" target="_blank">Visit</a>
    // <img id="avatar" src="old.png" alt="User" />

    const link = document.getElementById("my-link");
    const img = document.getElementById("avatar");

    if (link) {
        console.log("href attribute:", link.getAttribute("href"));       // getAttribute()
        console.log("Has target?   :", link.hasAttribute("target"));     // true
        link.setAttribute("href", "https://google.com");                 // setAttribute()
        link.removeAttribute("target");                                  // removeAttribute()
    }

    // Common attributes ko directly property ke roop mein bhi access/change kar sakte hain:
    if (img) {
        console.log("Old src:", img.src);
        img.src = "new-avatar.png";
        img.id = "user-avatar";
    }



    // ==========================================
    // 6. CHANGING STYLES
    // ==========================================
    // `element.style` :- Inline CSS styles apply karne ke liye use hota hai.
    // Rule: CSS properties mein hyphen (`-`) ki jagah **camelCase** use hota hai!
    // Jaise: `background-color` -> `backgroundColor`, `font-size` -> `fontSize`.

    const card = document.querySelector(".card");
    if (card) {
        card.style.color = "white";
        card.style.backgroundColor = "#1e293b";
        card.style.padding = "16px";
        card.style.fontSize = "18px";
    }



    // ==========================================
    // 7. `classList`
    // ==========================================
    // Inline `style` ke bajay CSS classes ko add/remove karna clean aur best practice hota hai.

    const alertBox = document.querySelector(".alert");
    if (alertBox) {
        alertBox.classList.add("active", "highlight"); // Ek ya zyada classes add karna
        alertBox.classList.remove("highlight");        // Class hatana
        alertBox.classList.toggle("dark-mode");        // Hai to hata dega, nahi hai to laga dega
        console.log("Has active class?", alertBox.classList.contains("active")); // true/false
    }



    // ==========================================
    // 8. CREATING AND REMOVING ELEMENTS
    // ==========================================
    // Sample HTML: <ul id="todo-list"><li>Existing Task</li></ul>

    const todoList = document.getElementById("todo-list");

    // Step 1: Naya element create karna:
    const newLi = document.createElement("li");

    // Step 2: Text add karna (textContent ya createTextNode se):
    const textNode = document.createTextNode("Learn DOM Manipulation");
    newLi.appendChild(textNode);

    const firstLi = document.createElement("li");
    firstLi.textContent = "First Priority Task";

    if (todoList) {
        todoList.append(newLi, " - Added via append"); // End mein add karta hai (multiple nodes + strings allowed)
        todoList.prepend(firstLi);                     // Sabse shuru (start) mein add karta hai

        // Difference: append() vs appendChild()
        // - `appendChild(node)` -> Sirf ek Node object accept karta hai, string nahi; added node return karta hai.
        // - `append(...items)`  -> Multiple nodes aur plain strings dono accept karta hai; `undefined` return karta hai.

        // Removing Elements:
        // newLi.remove();                 // Modern tareeqa: Element khud ko directly remove kar deta hai
        // todoList.removeChild(firstLi);  // Purana tareeqa: Parent ke through child ko remove karna
    }



    // ==========================================
    // 9. DOM TRAVERSAL
    // ==========================================
    // Ek element se uske parent, children ya siblings tak navigate karna DOM Traversal kehlata hai.
    // Sample HTML:
    // <ul id="menu">
    //   <li>Home</li>
    //   <li class="current">About</li>
    //   <li>Contact</li>
    // </ul>

    const currentItem = document.querySelector(".current");
    if (currentItem) {
        console.log("Parent Element   :", currentItem.parentElement);          // <ul id="menu">
        console.log("Next Sibling     :", currentItem.nextElementSibling);     // <li>Contact</li>
        console.log("Previous Sibling :", currentItem.previousElementSibling); // <li>Home</li>
    }

    const menu = document.getElementById("menu");
    if (menu) {
        console.log("All Children       :", menu.children);          // HTMLCollection of <li>
        console.log("First Child Element:", menu.firstElementChild); // <li>Home</li>
        console.log("Last Child Element :", menu.lastElementChild);  // <li>Contact</li>
    }

} else {
    console.log("Note: DOM examples browser environment mein `document` object ke sath run hote hain.");
}

console.log("\n========================================");
