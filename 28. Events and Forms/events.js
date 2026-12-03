// ==========================================
// 28. EVENTS AND FORMS
// ==========================================
// Topics Covered:
// 1. What are Events? (Browser Events, User Interactions)
// 2. Event Handling (Inline, onclick Property, addEventListener, removeEventListener)
// 3. Event Object (event.target, event.currentTarget, event.type, preventDefault)
// 4. Event Propagation (Capturing, Target, Bubbling, stopPropagation, stopImmediatePropagation)
// 5. Event Delegation (Parent Handling Child Events, Benefits, List Example)
// 6. Form Handling (submit Event, preventDefault, .value, .reset)
// 7. Form Validation (Empty Check, HTML Attributes, Email Validation, Browser vs Custom JS)
// 8. Input Events (input, change, focus, blur)
// 9. Keyboard & Mouse Events (keydown, keyup, click, dblclick, mousedown, mouseup, event.key)
// ==========================================

console.log("========================================");
console.log("        28. EVENTS AND FORMS");
console.log("========================================\n");


// ==========================================
// 1. WHAT ARE EVENTS?
// ==========================================
// Event :- Browser mein jab bhi koi action ya interaction hota hai (user click kare, key press kare, mouse move kare, ya form submit kare), to browser ek signal generate karta hai — use "Event" kehte hain.
//
// Common Browser Events:
// - `click`     : Element par ek baar click karne par
// - `dblclick`  : Double click karne par
// - `mouseover` : Mouse cursor element ke upar aane par
// - `mouseout`  : Mouse cursor element se bahar jaane par
// - `keydown`   : Keyboard ki key dabane par
// - `keyup`     : Keyboard ki key chhodne par
// - `submit`    : Form submit karne par



// ==========================================
// Browser-ready Examples (Browser Console / HTML ke sath run karein)
// ==========================================
if (typeof document !== "undefined") {

    // ==========================================
    // 2. EVENT HANDLING
    // ==========================================
    // Sample HTML: <button id="btn">Click Me</button>
    const btn = document.getElementById("btn");

    // (A) Inline HTML Event Handler (Purana tareeqa - Avoid karein):
    // <button onclick="alert('Clicked!')">Click Me</button>
    // Problem: HTML aur JS mix ho jate hain, code maintain karna mushkil hota hai.

    // (B) DOM Event Handler Property (`onclick`):
    if (btn) {
        btn.onclick = function () {
            console.log("First onclick handler");
        };
        // Problem: Agar aap doosra `btn.onclick = ...` likhenge to pehla wala overwrite ho jayega!
    }

    // (C) addEventListener() (Recommended Modern Tareeqa):
    // Syntax: element.addEventListener("eventName", callbackFunction);
    function handleButtonClick() {
        console.log("Button clicked via addEventListener!");
    }

    if (btn) {
        btn.addEventListener("click", handleButtonClick);
        // Ek hi element par multiple listeners add kar sakte hain (overwrite nahi hota):
        btn.addEventListener("click", () => {
            console.log("Second listener also runs!");
        });

        // (D) removeEventListener() :-
        // Listener hatane ke liye wahi named function reference pass karna zaroori hai (anonymous function remove nahi ho sakta):
        btn.removeEventListener("click", handleButtonClick);
    }

    // Why addEventListener() is preferred?
    // 1. Multiple handlers attach ho sakte hain bina overwrite kiye.
    // 2. `removeEventListener()` se control milta hai.
    // 3. Capturing/Bubbling phase options (`{ capture: true }`, `{ once: true }`) support karta hai.



    // ==========================================
    // 3. EVENT OBJECT
    // ==========================================
    // Jab event trigger hota hai, browser automatically callback function ko ek `event` (ya `e`) object pass karta hai jisme event ki saari details hoti hain.

    // Sample HTML: <div id="box"><button id="inner-btn">Save</button></div>
    // <a id="home-link" href="https://example.com">Go Home</a>

    const box = document.getElementById("box");
    if (box) {
        box.addEventListener("click", function (event) {
            console.log("Event Type          :", event.type);          // "click"
            console.log("event.target        :", event.target);        // Jis element par actually click hua (e.g. #inner-btn)
            console.log("event.currentTarget :", event.currentTarget); // Jis element par listener laga hai (#box)
        });
    }

    // event.preventDefault() :-
    // Element ke default browser behavior ko rokne ke liye use hota hai (jaise link click par page navigate hona ya form submit par page reload hona).
    const homeLink = document.getElementById("home-link");
    if (homeLink) {
        homeLink.addEventListener("click", function (e) {
            e.preventDefault(); // Link open nahi hoga
            console.log("Default navigation prevented!");
        });
    }



    // ==========================================
    // 4. EVENT PROPAGATION (CAPTURING, TARGET, BUBBLING)
    // ==========================================
    // Jab ek nested child element par event hota hai, to wo 3 phases se guzarta hai:
    // 1. Capturing Phase : Event top (`document` -> `html` -> `body` -> parent) se target element tak niche aata hai.
    // 2. Target Phase    : Event actual target element par pahunchta hai.
    // 3. Bubbling Phase  : Event target se wapas upar (parent -> `body` -> `document`) bubble hota hai. (Default mode!)

    // Sample HTML: <div id="parent"><button id="child">Child</button></div>
    const parent = document.getElementById("parent");
    const child = document.getElementById("child");

    if (parent && child) {
        // Bubbling (default: capture = false):
        parent.addEventListener("click", () => {
            console.log("Parent Bubbling Phase");
        });

        // Capturing (`{ capture: true }` ya `true` pass karne par):
        parent.addEventListener("click", () => {
            console.log("Parent Capturing Phase");
        }, true);

        child.addEventListener("click", (e) => {
            console.log("Child Clicked (Target Phase)");

            // e.stopPropagation() :-
            // Event ko aage parent/ancestors tak bubble (ya capture) hone se rokta hai:
            e.stopPropagation();

            // e.stopImmediatePropagation() :-
            // Propagation rokne ke sath-sath isi element par lage BAQI listeners ko bhi chalne se rok deta hai:
            // e.stopImmediatePropagation();
        });
    }



    // ==========================================
    // 5. EVENT DELEGATION
    // ==========================================
    // Event Delegation :- Har child element par alag-alag event listener lagane ke bajay, sirf unke ek common PARENT element par ek listener lagana aur `event.target` se check karna ki kis child par click hua.
    //
    // Benefits:
    // 1. Memory aur performance save hoti hai (1000 `<li>` par 1000 listeners ke bajay sirf 1 listener).
    // 2. Baad mein dynamically add kiye gaye naye child elements par bhi automatically kaam karta hai!

    // Sample HTML:
    // <ul id="task-list">
    //   <li>Learn HTML</li>
    //   <li>Learn CSS</li>
    //   <li>Learn JS</li>
    // </ul>

    const taskList = document.getElementById("task-list");
    if (taskList) {
        taskList.addEventListener("click", function (e) {
            // Check karo ki click actually `<li>` tag par hua hai ya nahi:
            if (e.target.tagName === "LI") {
                console.log("Task clicked:", e.target.textContent);
                e.target.classList.toggle("completed");
            }
        });
    }



    // ==========================================
    // 6. FORM HANDLING
    // ==========================================
    // Sample HTML:
    // <form id="signup-form">
    //   <input type="text" id="username" placeholder="Username" />
    //   <input type="email" id="email" placeholder="Email" />
    //   <button type="submit">Register</button>
    // </form>

    const signupForm = document.getElementById("signup-form");
    const usernameInput = document.getElementById("username");
    const emailInput = document.getElementById("email");

    if (signupForm) {
        signupForm.addEventListener("submit", function (e) {
            e.preventDefault(); // Form submit hone par page reload hone se rokta hai!

            // `.value` se input field ka data read karna:
            const username = usernameInput.value.trim();
            const email = emailInput.value.trim();

            console.log("Submitted Username:", username);
            console.log("Submitted Email   :", email);

            // `.reset()` se form ki saari fields clear karna:
            signupForm.reset();
        });
    }



    // ==========================================
    // 7. FORM VALIDATION
    // ==========================================
    // Validation ke 2 tareeqe hote hain:
    // 1. Browser Built-in Validation (HTML attributes: `required`, `minlength`, `maxlength`, `type="email"`).
    // 2. Custom JavaScript Validation (Full control, custom UI error messages aur complex rules ke liye).
    //
    // Difference:
    // - Browser validation browser ke default popup dikhata hai (design customize nahi kar sakte).
    // - Custom JS validation mein hum apni marzi se error styling aur error messages DOM mein dikha sakte hain.

    // Sample HTML:
    // <form id="login-form" novalidate>
    //   <input type="email" id="login-email" required />
    //   <input type="password" id="login-pass" required minlength="6" maxlength="20" />
    //   <p id="error-msg"></p>
    //   <button type="submit">Login</button>
    // </form>

    const loginForm = document.getElementById("login-form");
    const loginEmail = document.getElementById("login-email");
    const loginPass = document.getElementById("login-pass");
    const errorMsg = document.getElementById("error-msg");

    if (loginForm) {
        loginForm.addEventListener("submit", function (e) {
            e.preventDefault();

            const emailVal = loginEmail.value.trim();
            const passVal = loginPass.value.trim();

            // 1. Empty field check:
            if (emailVal === "" || passVal === "") {
                errorMsg.textContent = "Sabhi fields bharna zaroori hai!";
                return;
            }

            // 2. Basic Email validation:
            if (!emailVal.includes("@") || !emailVal.includes(".")) {
                errorMsg.textContent = "Valid email address enter karein!";
                return;
            }

            // 3. Password length check:
            if (passVal.length < 6) {
                errorMsg.textContent = "Password kam se kam 6 characters ka hona chahiye!";
                return;
            }

            errorMsg.textContent = "";
            console.log("Validation Passed! Logging in:", emailVal);
        });
    }



    // ==========================================
    // 8. INPUT EVENTS
    // ==========================================
    // Sample HTML: <input type="text" id="search-box" />
    // <select id="city-select"><option value="indore">Indore</option></select>

    const searchBox = document.getElementById("search-box");
    const citySelect = document.getElementById("city-select");

    if (searchBox) {
        // (A) `input` event :- Har ek character type ya delete karte hi TURANT fire hota hai (Real-time search/preview ke liye best).
        searchBox.addEventListener("input", (e) => {
            console.log("Live typing:", e.target.value);
        });

        // (B) `change` event :- Jab input ki value change ho jaye aur user field se bahar click kare (blur kare), ya `<select>` dropdown option badle tab fire hota hai.
        searchBox.addEventListener("change", (e) => {
            console.log("Final changed value:", e.target.value);
        });

        // (C) `focus` event :- Jab user input field par click/tab karke focus kare.
        searchBox.addEventListener("focus", () => {
            searchBox.style.outline = "2px solid blue";
        });

        // (D) `blur` event :- Jab user input field se focus hataye (bahar click kare).
        searchBox.addEventListener("blur", () => {
            searchBox.style.outline = "none";
        });
    }

    if (citySelect) {
        citySelect.addEventListener("change", (e) => {
            console.log("Selected city:", e.target.value);
        });
    }



    // ==========================================
    // 9. KEYBOARD AND MOUSE EVENTS
    // ==========================================
    // Mouse Events: `click`, `dblclick`, `mousedown` (button dabate hi), `mouseup` (button chhodte hi).
    // Keyboard Events: `keydown` (key press karte hi), `keyup` (key release karte hi).
    // `event.key` :- Batata hai ki kaun si key press hui hai (e.g., "Enter", "Escape", "a", "ArrowUp").

    const actionBtn = document.getElementById("action-btn");
    if (actionBtn) {
        actionBtn.addEventListener("dblclick", () => console.log("Double clicked!"));
        actionBtn.addEventListener("mousedown", () => console.log("Mouse button pressed down"));
        actionBtn.addEventListener("mouseup", () => console.log("Mouse button released"));
    }

    // Global keyboard shortcut example:
    document.addEventListener("keydown", function (e) {
        console.log("Key pressed:", e.key);
        if (e.key === "Enter") {
            console.log("Enter key dabayi gayi!");
        } else if (e.key === "Escape") {
            console.log("Escape key -> Modal/Popup close karo!");
        }
    });

    document.addEventListener("keyup", function (e) {
        console.log("Key released:", e.key);
    });

} else {
    console.log("Note: Events aur Forms examples browser environment mein `document` object ke sath run hote hain.");
}

console.log("\n========================================");
