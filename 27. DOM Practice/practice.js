// ==========================================
// 27. DOM PRACTICE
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
console.log("          27. DOM PRACTICE");
console.log("========================================\n");


// ==========================================
// TOPIC 1: WHAT IS DOM & DOM TREE (Q1 - Q3)
// ==========================================

// Q1 (Easy):
// DOM ka full form kya hai, aur HTML source file aur Browser DOM ke beech kya difference hota hai? Short mein comment mein likhein.
// Write your answer here:
// - DOM ka full form: Document Object Model.
// - HTML Source File: Ye wo static `.html` file hoti hai jo aap code editor mein likhte hain aur disk par save rehti hai.
// - Browser DOM: Jab browser HTML file ko load karta hai, to wo memory mein uska ek live, tree-like JavaScript object model banata hai. JavaScript se DOM mein kiye gaye changes sirf browser ke live DOM ko update karte hain, original HTML source file ko nahi.



// Q2 (Easy):
// Niche diye gaye HTML structure mein `<body>` ke children, `<h1>` ka parent, aur `<h1>` ka sibling kaun hai? Identify karo:
// <html>
//   <body>
//     <h1>Heading</h1>
//     <p>Paragraph</p>
//   </body>
// </html>
// Write your answer here:
// - `<body>` ke children: `<h1>` aur `<p>`
// - `<h1>` ka parent: `<body>`
// - `<h1>` ka sibling: `<p>`



// Q3 (Medium):
// DOM tree mein Document Node, Element Node, aur Text Node mein kya farq hai? `<p>Hello</p>` ka example lekar explain karo.
// Write your answer here:
// - Document Node: Poore DOM tree ka root node (`document` object) jo complete webpage ko represent karta hai.
// - Element Node: HTML tags ko represent karta hai. `<p>Hello</p>` mein `<p>` ek Element Node hai.
// - Text Node: Element ke andar ka actual text content hota hai. `<p>Hello</p>` mein `"Hello"` ek Text Node hai, jo `<p>` Element Node ka child hota hai.



if (typeof document !== "undefined") {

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
    let ds1 = document.getElementById("page-title");
    console.log(ds1);



    // Q5 (Easy):
    // `querySelector` use karke pehla `.note` paragraph select karo, aur `querySelectorAll` use karke saare `.note` paragraphs select karo.
    // Write your code here:
    const note1 = document.querySelector(".note");
    console.log("Note 1 :- ", note1);
    const noteAll = document.querySelectorAll(".note");
    console.log("All Notes :- ", noteAll);



    // Q6 (Medium):
    // `querySelectorAll(".note")` se mili NodeList par `forEach()` loop chalakar har paragraph ka text console par print karo.
    // Write your code here:
    const notes = document.querySelectorAll(".note");
    notes.forEach((note) => {
        console.log(note.textContent);
    });



    // Q7 (Medium):
    // `getElementsByClassName("note")` aur `querySelectorAll(".note")` ke return type mein kya difference hai?
    // Agar aap `getElementsByClassName("note")` par directly `.forEach()` chalayein to kya hoga?
    // Write your answer here:
    // - `getElementsByClassName("note")` ek Live `HTMLCollection` return karta hai.
    // - `querySelectorAll(".note")` ek Static `NodeList` return karta hai.
    // - `HTMLCollection` par `.forEach()` method nahi hota, isliye directly `.forEach()` chalane par `TypeError: ...forEach is not a function` error aayega. (Loop karne ke liye `for...of`, `for`, ya `Array.from()` use kar sakte hain.)



    // Q8 (Hard):
    // Live HTMLCollection vs Static NodeList:
    // Agar page par 2 `<p class="item">` hain aur aap pehle `getElementsByClassName("item")` aur `querySelectorAll(".item")` store karte hain, phir JS se ek 3rd `<p class="item">` DOM mein add karte hain — to dono ki `.length` kya hogi?
    // Write your answer here:
    // - `getElementsByClassName("item")` (Live HTMLCollection) ki `.length` = 3 hogi (kyunki ye DOM mein naya element add hote hi automatically update ho jati hai).
    // - `querySelectorAll(".item")` (Static NodeList) ki `.length` = 2 hi rahegi (kyunki ye selection ke waqt ka static snapshot hota hai aur baad ke DOM changes se update nahi hota).




    // ==========================================
    // TOPIC 3: CHANGING TEXT & CONTENT (Q9 - Q12)
    // ==========================================
    // Sample HTML:
    // <div id="greeting">Hello <span style="display: none;">Secret</span> User</div>

    // Q9 (Easy):
    // `#greeting` ka text `textContent` use karke `"Welcome to DOM!"` mein change karo.
    // Write your code here:
    const greetingEl = document.getElementById("greeting");
    if (greetingEl) {
        greetingEl.textContent = "Welcome to DOM!";
    }



    // Q10 (Medium):
    // Upar diye gaye original `#greeting` HTML ke liye `element.textContent` aur `element.innerText` ka output kya aayega? Predict karo.
    // Write your answer here:
    // - `element.textContent` -> "Hello Secret User" (kyunki `textContent` CSS `display: none` ko ignore karke hidden span ka text bhi include karta hai).
    // - `element.innerText`   -> "Hello User" (kyunki `innerText` CSS styling ko respect karta hai aur sirf visible text return karta hai).



    // Q11 (Medium):
    // Ek `<div id="card"></div>` ke andar `innerHTML` use karke ek `<h2>Title</h2>` aur `<p>Description</p>` insert karo.
    // Write your code here:
    const cardEl = document.getElementById("card");
    if (cardEl) {
        cardEl.innerHTML = "<h2>Title</h2><p>Description</p>";
    }



    // Q12 (Hard):
    // Security / Debugging Question:
    // Niche diye gaye code mein kya security risk hai aur ise kaise safe banaya ja sakta hai?
    // const userComment = getUserInput(); // Untrusted user input
    // document.getElementById("comment-box").innerHTML = userComment;
    // Write your answer / fixed code here:
    // - Security Risk: XSS (Cross-Site Scripting). Untrusted user input ko directly `innerHTML` mein assign karne par agar user malicious HTML/JS (jaise `<img src=x onerror="alert('Hacked')">`) bheje, to browser us script ko execute kar dega.
    // - Safe Fix: Plain text render karne ke liye `innerHTML` ki jagah `textContent` use karein, jo HTML tags ko execute karne ke bajay plain text ke roop mein dikhata hai.
    if (typeof getUserInput === "function") {
        const userComment = getUserInput();
        const commentBox = document.getElementById("comment-box");
        if (commentBox) {
            commentBox.textContent = userComment;
        }
    }




    // ==========================================
    // TOPIC 4: CHANGING ATTRIBUTES (Q13 - Q16)
    // ==========================================
    // Sample HTML:
    // <img id="profile-pic" src="default.jpg" alt="Default" />
    // <a id="docs-link" href="https://example.com">Docs</a>

    // Q13 (Easy):
    // `getAttribute()` use karke `#docs-link` ka `href` value read karke print karo.
    // Write your code here:
    const docsLink = document.getElementById("docs-link");
    if (docsLink) {
        console.log(docsLink.getAttribute("href"));
    }



    // Q14 (Easy):
    // `setAttribute()` use karke `#profile-pic` ka `src` `"user.png"` aur `alt` `"User Photo"` par update karo.
    // Write your code here:
    const profilePic = document.getElementById("profile-pic");
    if (profilePic) {
        profilePic.setAttribute("src", "user.png");
        profilePic.setAttribute("alt", "User Photo");
    }



    // Q15 (Medium):
    // `hasAttribute("target")` se check karo ki `#docs-link` par `target` attribute hai ya nahi. Agar nahi hai to `setAttribute("target", "_blank")` add karo.
    // Write your code here:
    if (docsLink && !docsLink.hasAttribute("target")) {
        docsLink.setAttribute("target", "_blank");
    }



    // Q16 (Medium):
    // `removeAttribute()` use karke kisi `<button id="submit-btn" disabled>Submit</button>` se `disabled` attribute remove karo.
    // Write your code here:
    const submitBtn = document.getElementById("submit-btn");
    if (submitBtn) {
        submitBtn.removeAttribute("disabled");
    }




    // ==========================================
    // TOPIC 5: CHANGING STYLES (Q17 - Q19)
    // ==========================================

    // Q17 (Easy):
    // Ek `<p id="status">Active</p>` select karo aur `style` property se uska text color `"green"` aur font size `"20px"` set karo.
    // Write your code here:
    const statusEl = document.getElementById("status");
    if (statusEl) {
        statusEl.style.color = "green";
        statusEl.style.fontSize = "20px";
    }



    // Q18 (Medium):
    // Ek `<div id="banner">Sale Live</div>` par `backgroundColor`, `borderRadius`, aur `textAlign` inline styles JS ke through apply karo.
    // Write your code here:
    const banner = document.getElementById("banner");
    if (banner) {
        banner.style.backgroundColor = "orange";
        banner.style.borderRadius = "8px";
        banner.style.textAlign = "center";
    }



    // Q19 (Medium):
    // Debugging Question:
    // Niche diye gaye code mein bug identify karo aur fix karo:
    // const box = document.getElementById("box");
    // box.style.background-color = "blue";
    // box.style.font-weight = "bold";
    // Write your fixed code here:
    // Bug: JavaScript mein `style` properties mein hyphen (`-`) use nahi kar sakte (JS `-` ko subtraction operator samajhta hai, jisse SyntaxError aata hai). Hyphen ki jagah camelCase property names (`backgroundColor`, `fontWeight`) use hote hain.
    const box = document.getElementById("box");
    if (box) {
        box.style.backgroundColor = "blue";
        box.style.fontWeight = "bold";
    }




    // ==========================================
    // TOPIC 6: `classList` (Q20 - Q22)
    // ==========================================
    // Sample HTML: <div id="panel" class="box">Panel</div>

    // Q20 (Easy):
    // `#panel` element par `classList.add()` se `"shadow"` aur `"rounded"` classes add karo.
    // Write your code here:
    const panel = document.getElementById("panel");
    if (panel) {
        panel.classList.add("shadow", "rounded");
    }



    // Q21 (Medium):
    // `classList.toggle("dark-theme")` use karke `#panel` par `"dark-theme"` class toggle karo, aur `classList.contains("dark-theme")` ka result print karo.
    // Write your code here:
    if (panel) {
        panel.classList.toggle("dark-theme");
        console.log(panel.classList.contains("dark-theme"));
    }



    // Q22 (Medium):
    // Ek `<div id="alert" class="msg error">Error!</div>` se `"error"` class `remove()` karo aur `"success"` class `add()` karo.
    // Write your code here:
    const alertEl = document.getElementById("alert");
    if (alertEl) {
        alertEl.classList.remove("error");
        alertEl.classList.add("success");
    }




    // ==========================================
    // TOPIC 7: CREATING & REMOVING ELEMENTS (Q23 - Q26)
    // ==========================================
    // Sample HTML: <ul id="fruits-list"><li>Apple</li></ul>

    // Q23 (Easy):
    // `document.createElement("li")` se ek naya `<li>` banao, uska text `"Mango"` set karo, aur `appendChild()` se `#fruits-list` mein add karo.
    // Write your code here:
    const fruitsList = document.getElementById("fruits-list");
    if (fruitsList) {
        const mangoLi = document.createElement("li");
        mangoLi.textContent = "Mango";
        fruitsList.appendChild(mangoLi);
    }



    // Q24 (Medium):
    // Ek naya `<li>` `"Banana"` text ke sath banao aur `prepend()` use karke use `#fruits-list` ke sabse top (shuru) mein add karo.
    // Write your code here:
    if (fruitsList) {
        const bananaLi = document.createElement("li");
        bananaLi.textContent = "Banana";
        fruitsList.prepend(bananaLi);
    }



    // Q25 (Medium):
    // `append()` aur `appendChild()` ke beech 2 main differences likho.
    // Write your answer here:
    // 1. Arguments: `appendChild()` sirf ek single DOM `Node` object accept karta hai (plain string nahi), jabki `append()` multiple `Node` objects aur plain text strings dono ko ek sath accept kar sakta hai.
    // 2. Return Value: `appendChild()` append kiye gaye node ko return karta hai, jabki `append()` `undefined` return karta hai.



    // Q26 (Hard):
    // Ek array `const tasks = ["Code", "Eat", "Sleep"];` lo.
    // Loop chalakar har task ke liye ek `<li>` create karo aur sabhi ko `<ul id="task-list">` mein append karo.
    // Phir last wale `<li>` ko `remove()` method se delete karo.
    // Write your code here:
    const tasks = ["Code", "Eat", "Sleep"];
    const taskList = document.getElementById("task-list");
    if (taskList) {
        tasks.forEach((task) => {
            const li = document.createElement("li");
            li.textContent = task;
            taskList.appendChild(li);
        });
        if (taskList.lastElementChild) {
            taskList.lastElementChild.remove();
        }
    }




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
    const middle = document.getElementById("middle");
    if (middle) {
        console.log(middle.parentElement);
    }



    // Q28 (Medium):
    // `#middle` se uske `previousElementSibling` (`<h2>`) aur `nextElementSibling` (`<span>`) ko select karke unka `textContent` print karo.
    // Write your code here:
    if (middle) {
        console.log(middle.previousElementSibling?.textContent);
        console.log(middle.nextElementSibling?.textContent);
    }



    // Q29 (Medium):
    // `#wrapper` ko select karke `firstElementChild`, `lastElementChild`, aur total `children.length` print karo.
    // Write your code here:
    const wrapper = document.getElementById("wrapper");
    if (wrapper) {
        console.log("First Child:", wrapper.firstElementChild);
        console.log("Last Child:", wrapper.lastElementChild);
        console.log("Total Children:", wrapper.children.length);
    }



    // Q30 (Hard):
    // Output / Traversal Prediction:
    // Agar `#middle` ke `nextElementSibling` par aap `.nextElementSibling` access karein (jo exist nahi karta), to kya return hoga?
    // Aur `#wrapper.children` par loop chalakar sabhi child elements ke `tagName` print karne ka code likho.
    // Write your answer and code here:
    // - Answer: `null` return hoga (kyunki `#middle.nextElementSibling` `<span>` hai, jo `#wrapper` ka last element child hai aur uske baad koi next element sibling exist nahi karta).
    if (wrapper) {
        for (const child of wrapper.children) {
            console.log(child.tagName);
        }
    }

} else {
    console.log("Note: DOM practice code browser environment mein `document` object ke sath run hota hai.");
}


console.log("DOM practice questions loaded successfully.");
console.log("========================================");
