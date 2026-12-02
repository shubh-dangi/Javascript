// ==========================================
// 28. DOM PRACTICE
// ==========================================
// Topics Covered in Practice Set:
// Topic 1: What is DOM & DOM Tree (Q1 - Q3)
// Topic 2: Selecting Elements (Q4 - Q8)
// Topic 3: Changing Text & Content (Q9 - Q12)
// Topic 4: Changing Attributes (Q13 - Q16)
// Topic 5: Changing Styles (Q17 - Q19)
// Topic 6: classList (Q20 - Q22)
// Topic 7: Creating & Removing Elements (Q23 - Q26)
// Topic 8: DOM Traversal (Q27 - Q30)
// Total Questions: 30 (Arranged Easy to Hard)
// ==========================================
// Instructions:
// - Har question ke niche apna JavaScript DOM code ya answer likhein.
// - Practice karne ke liye ek simple HTML file mein `<script src="practice.js"></script>` link karke browser mein test kar sakte hain.
// - Solutions include nahi hain, khud attempt karein.

console.log("========================================");
console.log("          28. DOM PRACTICE");
console.log("========================================\n");


// ==========================================
// TOPIC 1: WHAT IS DOM & DOM TREE (Q1 - Q3)
// ==========================================

// Q1 (Easy):
// DOM ka full form kya hai, aur HTML source file aur Browser DOM ke beech kya difference hota hai? Short mein comment mein likhein.
// Write your answer here:



// Q2 (Easy):
// Niche diye gaye HTML structure mein `<body>` ke children, `<h1>` ka parent, aur `<h1>` ka sibling kaun hai? Identify karo:
// <html>
//   <body>
//     <h1>Heading</h1>
//     <p>Paragraph</p>
//   </body>
// </html>
// Write your answer here:



// Q3 (Medium):
// DOM tree mein Document Node, Element Node, aur Text Node mein kya farq hai? `<p>Hello</p>` ka example lekar explain karo.
// Write your answer here:




// ==========================================
// TOPIC 2: SELECTING ELEMENTS (Q4 - Q8)
// ==========================================
// Sample HTML for Q4 - Q8:
// <h1 id="page-title">JS Course</h1>
// <p class="note">Note 1</p>
// <p class="note">Note 2</p>
// <button class="btn">Click</button>

// Q4 (Easy):
// `getElementById` use karke `#page-title` element ko select karo aur console par print karo.
// Write your code here:



// Q5 (Easy):
// `querySelector` use karke pehla `.note` paragraph select karo, aur `querySelectorAll` use karke saare `.note` paragraphs select karo.
// Write your code here:



// Q6 (Medium):
// `querySelectorAll(".note")` se mili NodeList par `forEach()` loop chalakar har paragraph ka text console par print karo.
// Write your code here:



// Q7 (Medium):
// `getElementsByClassName("note")` aur `querySelectorAll(".note")` ke return type mein kya difference hai?
// Agar aap `getElementsByClassName("note")` par directly `.forEach()` chalayein to kya hoga?
// Write your answer here:



// Q8 (Hard):
// Live HTMLCollection vs Static NodeList:
// Agar page par 2 `<p class="item">` hain aur aap pehle `getElementsByClassName("item")` aur `querySelectorAll(".item")` store karte hain, phir JS se ek 3rd `<p class="item">` DOM mein add karte hain — to dono ki `.length` kya hogi?
// Write your answer here:




// ==========================================
// TOPIC 3: CHANGING TEXT & CONTENT (Q9 - Q12)
// ==========================================
// Sample HTML:
// <div id="greeting">Hello <span style="display: none;">Secret</span> User</div>

// Q9 (Easy):
// `#greeting` ka text `textContent` use karke `"Welcome to DOM!"` mein change karo.
// Write your code here:



// Q10 (Medium):
// Upar diye gaye original `#greeting` HTML ke liye `element.textContent` aur `element.innerText` ka output kya aayega? Predict karo.
// Write your answer here:



// Q11 (Medium):
// Ek `<div id="card"></div>` ke andar `innerHTML` use karke ek `<h2>Title</h2>` aur `<p>Description</p>` insert karo.
// Write your code here:



// Q12 (Hard):
// Security / Debugging Question:
// Niche diye gaye code mein kya security risk hai aur ise kaise safe banaya ja sakta hai?
// const userComment = getUserInput(); // Untrusted user input
// document.getElementById("comment-box").innerHTML = userComment;
// Write your answer / fixed code here:




// ==========================================
// TOPIC 4: CHANGING ATTRIBUTES (Q13 - Q16)
// ==========================================
// Sample HTML:
// <img id="profile-pic" src="default.jpg" alt="Default" />
// <a id="docs-link" href="https://example.com">Docs</a>

// Q13 (Easy):
// `getAttribute()` use karke `#docs-link` ka `href` value read karke print karo.
// Write your code here:



// Q14 (Easy):
// `setAttribute()` use karke `#profile-pic` ka `src` `"user.png"` aur `alt` `"User Photo"` par update karo.
// Write your code here:



// Q15 (Medium):
// `hasAttribute("target")` se check karo ki `#docs-link` par `target` attribute hai ya nahi. Agar nahi hai to `setAttribute("target", "_blank")` add karo.
// Write your code here:



// Q16 (Medium):
// `removeAttribute()` use karke kisi `<button id="submit-btn" disabled>Submit</button>` se `disabled` attribute remove karo.
// Write your code here:




// ==========================================
// TOPIC 5: CHANGING STYLES (Q17 - Q19)
// ==========================================

// Q17 (Easy):
// Ek `<p id="status">Active</p>` select karo aur `style` property se uska text color `"green"` aur font size `"20px"` set karo.
// Write your code here:



// Q18 (Medium):
// Ek `<div id="banner">Sale Live</div>` par `backgroundColor`, `borderRadius`, aur `textAlign` inline styles JS ke through apply karo.
// Write your code here:



// Q19 (Medium):
// Debugging Question:
// Niche diye gaye code mein bug identify karo aur fix karo:
// const box = document.getElementById("box");
// box.style.background-color = "blue";
// box.style.font-weight = "bold";
// Write your fixed code here:




// ==========================================
// TOPIC 6: `classList` (Q20 - Q22)
// ==========================================
// Sample HTML: <div id="panel" class="box">Panel</div>

// Q20 (Easy):
// `#panel` element par `classList.add()` se `"shadow"` aur `"rounded"` classes add karo.
// Write your code here:



// Q21 (Medium):
// `classList.toggle("dark-theme")` use karke `#panel` par `"dark-theme"` class toggle karo, aur `classList.contains("dark-theme")` ka result print karo.
// Write your code here:



// Q22 (Medium):
// Ek `<div id="alert" class="msg error">Error!</div>` se `"error"` class `remove()` karo aur `"success"` class `add()` karo.
// Write your code here:




// ==========================================
// TOPIC 7: CREATING & REMOVING ELEMENTS (Q23 - Q26)
// ==========================================
// Sample HTML: <ul id="fruits-list"><li>Apple</li></ul>

// Q23 (Easy):
// `document.createElement("li")` se ek naya `<li>` banao, uska text `"Mango"` set karo, aur `appendChild()` se `#fruits-list` mein add karo.
// Write your code here:



// Q24 (Medium):
// Ek naya `<li>` `"Banana"` text ke sath banao aur `prepend()` use karke use `#fruits-list` ke sabse top (shuru) mein add karo.
// Write your code here:



// Q25 (Medium):
// `append()` aur `appendChild()` ke beech 2 main differences likho.
// Write your answer here:



// Q26 (Hard):
// Ek array `const tasks = ["Code", "Eat", "Sleep"];` lo.
// Loop chalakar har task ke liye ek `<li>` create karo aur sabhi ko `<ul id="task-list">` mein append karo.
// Phir last wale `<li>` ko `remove()` method se delete karo.
// Write your code here:




// ==========================================
// TOPIC 8: DOM TRAVERSAL (Q27 - Q30)
// ==========================================
// Sample HTML for Q27 - Q30:
// <div id="wrapper">
//   <h2>Title</h2>
//   <p id="middle">Middle Paragraph</p>
//   <span>Footer Note</span>
// </div>

// Q27 (Easy):
// `#middle` ko select karke uska `parentElement` console par print karo.
// Write your code here:



// Q28 (Medium):
// `#middle` se uske `previousElementSibling` (`<h2>`) aur `nextElementSibling` (`<span>`) ko select karke unka `textContent` print karo.
// Write your code here:



// Q29 (Medium):
// `#wrapper` ko select karke `firstElementChild`, `lastElementChild`, aur total `children.length` print karo.
// Write your code here:



// Q30 (Hard):
// Output / Traversal Prediction:
// Agar `#middle` ke `nextElementSibling` par aap `.nextElementSibling` access karein (jo exist nahi karta), to kya return hoga?
// Aur `#wrapper.children` par loop chalakar sabhi child elements ke `tagName` print karne ka code likho.
// Write your answer and code here:



console.log("DOM practice questions loaded successfully.");
console.log("========================================");
