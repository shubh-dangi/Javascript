// ==========================================
// 29. EVENTS AND FORMS PRACTICE
// ==========================================
// Topics Covered in Practice Set:
// Topic 1: What are Events & Event Handling (Q1 - Q5)
// Topic 2: Event Object (Q6 - Q9)
// Topic 3: Event Propagation (Q10 - Q13)
// Topic 4: Event Delegation (Q14 - Q17)
// Topic 5: Form Handling (Q18 - Q21)
// Topic 6: Form Validation (Q22 - Q25)
// Topic 7: Input, Keyboard & Mouse Events (Q26 - Q30)
// Total Questions: 30 (Arranged Easy to Hard)
// ==========================================
// Instructions:
// - Har question ke niche apna JavaScript code ya answer likhein.
// - Practice karne ke liye ek HTML file mein `<script src="practice.js"></script>` link karke browser mein test karein.
// - Solutions include nahi hain, khud attempt karein.

console.log("========================================");
console.log("    29. EVENTS AND FORMS PRACTICE");
console.log("========================================\n");


// ==========================================
// TOPIC 1: WHAT ARE EVENTS & EVENT HANDLING (Q1 - Q5)
// ==========================================

// Q1 (Easy):
// Ek `<button id="greet-btn">Greet</button>` select karo aur `addEventListener("click", ...)` lagakar console par `"Namaste User!"` print karo.
// Write your code here:



// Q2 (Easy):
// Ek `<div id="hover-box">Hover Me</div>` par `mouseover` event lagane par background color `"yellow"` aur `mouseout` par wapas `"white"` karo.
// Write your code here:



// Q3 (Medium):
// `btn.onclick = fn` aur `btn.addEventListener("click", fn)` ke beech 2 main differences likho.
// Write your answer here:



// Q4 (Medium):
// Ek Counter App logic likho:
// Sample HTML: <button id="inc">+</button> <span id="count">0</span> <button id="dec">-</button>
// `+` click karne par count 1 badhe aur `-` click karne par count 1 ghate (0 se niche na jaye).
// Write your code here:



// Q5 (Hard):
// Debugging Question:
// Niche diye gaye code mein `removeEventListener` kaam kyu nahi kar raha hai? Identify karo aur fix karo:
// const btn = document.getElementById("once-btn");
// btn.addEventListener("click", function () {
//     console.log("Clicked!");
// });
// btn.removeEventListener("click", function () {
//     console.log("Clicked!");
// });
// Write your answer / fixed code here:




// ==========================================
// TOPIC 2: EVENT OBJECT (Q6 - Q9)
// ==========================================

// Q6 (Easy):
// Ek `<button id="info-btn">Info</button>` par click event lagao aur Event Object se `event.type` aur `event.target` console par print karo.
// Write your code here:



// Q7 (Medium):
// Ek `<a id="external-link" href="https://google.com">Google</a>` par click event lagakar `event.preventDefault()` se page navigation roko aur console par `"Navigation blocked"` print karo.
// Write your code here:



// Q8 (Medium):
// `event.target` aur `event.currentTarget` mein kya difference hota hai? Ek `<div id="outer"><button id="inner">Click</button></div>` example se explain karo.
// Write your answer here:



// Q9 (Medium):
// Ek `<ul>` mein 3 `<button>` hain. Click karne par sirf clicked button ka `textContent` `event.target` ki madad se print karo.
// Write your code here:




// ==========================================
// TOPIC 3: EVENT PROPAGATION (Q10 - Q13)
// ==========================================

// Q10 (Easy):
// Event Propagation ke teeno phases ka naam sahi sequence (order) mein likho.
// Write your answer here:



// Q11 (Medium):
// Output Prediction (Event Bubbling):
// Sample HTML: <div id="grandparent"><div id="parent"><button id="child">Tap</button></div></div>
// Agar teeno par normal `addEventListener("click", ...)` laga ho aur user `#child` button par click kare, to console logs kis order mein print honge?
// Write your answer here:



// Q12 (Medium):
// Agar `#parent` ke listener mein `event.stopPropagation()` laga diya jaye, to upar wale Q11 ka output kya badal jayega?
// Write your answer here:



// Q13 (Hard):
// Output Prediction (Capturing + Bubbling + stopImmediatePropagation):
// Agar `#grandparent` par `{ capture: true }` laga ho, `#parent` par normal listener ho, aur `#child` par 2 click listeners lage hon jisme pehle listener mein `e.stopImmediatePropagation()` likha ho — to `#child` click karne par kaun-kaun se listeners chalenge?
// Write your answer here:




// ==========================================
// TOPIC 4: EVENT DELEGATION (Q14 - Q17)
// ==========================================
// Sample HTML for Q14 - Q17:
// <ul id="shopping-list">
//   <li>Milk <button class="delete-btn">X</button></li>
//   <li>Bread <button class="delete-btn">X</button></li>
// </ul>

// Q14 (Easy):
// Event Delegation kya hota hai aur iska sabse bada fayda kya hai? Short mein likho.
// Write your answer here:



// Q15 (Medium):
// `#shopping-list` par Event Delegation lagao: Jab bhi kisi `<li>` par click ho (button par nahi), to us `<li>` par `"done"` class toggle ho jaye.
// Write your code here:



// Q16 (Hard):
// `#shopping-list` par Event Delegation use karke delete functionality banao:
// Jab user kisi `.delete-btn` par click kare, to sirf uska parent `<li>` DOM se remove ho jaye.
// Write your code here:



// Q17 (Hard):
// Ek input `<input id="item-input">` aur `<button id="add-item">Add</button>` lo.
// Add button click karne par naya `<li>` `#shopping-list` mein add ho, aur Q16 wala delete button is naye item par bhi bina naya listener lagaye kaam kare!
// Write your code here:




// ==========================================
// TOPIC 5: FORM HANDLING (Q18 - Q21)
// ==========================================
// Sample HTML:
// <form id="contact-form">
//   <input type="text" id="full-name" />
//   <input type="email" id="user-email" />
//   <button type="submit">Send</button>
// </form>

// Q18 (Easy):
// `#contact-form` par `submit` event listener lagao aur `preventDefault()` se page refresh hone se roko.
// Write your code here:



// Q19 (Easy):
// Form submit hone par `#full-name` aur `#user-email` ki `.value` read karke console par ek object `{ name, email }` ke form mein print karo.
// Write your code here:



// Q20 (Medium):
// Form submit hone ke baad `contactForm.reset()` call karke sabhi inputs ko clear karo.
// Write your code here:



// Q21 (Medium):
// Debugging Question:
// Niche diye gaye form handler mein kya galti hai jiski wajah se console output turant gayab ho jata hai aur page reload ho jata hai? Fix karo:
// form.addEventListener("submit", function () {
//     console.log("Form submitted:", nameInput.value);
// });
// Write your fixed code here:




// ==========================================
// TOPIC 6: FORM VALIDATION (Q22 - Q25)
// ==========================================

// Q22 (Easy):
// HTML built-in validation ke `required`, `minlength`, `maxlength`, aur `type="email"` attributes ka kya kaam hai?
// Write your answer here:



// Q23 (Medium):
// Ek custom JS form validation likho:
// Agar `#username` empty ho (`trim() === ""`) ya 4 characters se chhota ho, to `<p id="form-error">` mein error message show karo.
// Write your code here:



// Q24 (Medium):
// Ek email aur password validation function likho:
// - Email mein `"@"` aur `"."` hona chahiye.
// - Password kam se kam 8 characters ka hona chahiye.
// Fail hone par error message dikhao, pass hone par `"Login Successful!"` print karo.
// Write your code here:



// Q25 (Hard):
// Registration form ke liye `password` aur `confirmPassword` match validation likho:
// Agar dono values match na karein to error show karo aur form submit hone se roko.
// Write your code here:




// ==========================================
// TOPIC 7: INPUT, KEYBOARD & MOUSE EVENTS (Q26 - Q30)
// ==========================================

// Q26 (Easy):
// `input` event aur `change` event ke beech kya difference hota hai?
// Write your answer here:



// Q27 (Medium):
// Live Character Counter:
// Ek `<textarea id="bio"></textarea>` aur `<span id="char-count">0</span>` lo.
// `input` event lagakar real-time mein user ne kitne characters type kiye hain `#char-count` mein update karo.
// Write your code here:



// Q28 (Medium):
// `focus` aur `blur` events use karke `<input id="email-field">` par focus hone par border `"green"` aur blur hone par `"gray"` karo.
// Write your code here:



// Q29 (Medium):
// Keyboard Event (`keydown` + `event.key`):
// Ek `<input id="todo-input">` par `keydown` listener lagao. Jab user `"Enter"` key dabaye, to input ki value console par print karke input clear karo.
// Write your code here:
const todoInput = document.getElementById("todo-input");
if (todoInput) {
    todoInput.addEventListener("keydown", function (event) {
        if (event.key === "Enter") {
            console.log(todoInput.value);
            todoInput.value = "";
        }
    });
}



// Q30 (Hard):
// Mouse & Keyboard Combo Task:
// 1. `<div id="pad">` par `mousedown` par text `"Holding..."` aur `mouseup` par `"Released!"` set karo.
// 2. Document par `keydown` listener lagakar agar user `"Escape"` dabaye to `"Action Cancelled"` console par print karo.
// Write your code here:



console.log("Events and Forms practice questions loaded successfully.");
console.log("========================================");
