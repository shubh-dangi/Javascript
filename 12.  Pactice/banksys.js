// ==========================================
// 12. PRACTICE - BANK MANAGEMENT SYSTEM
// ==========================================
// Topics Practiced:
// 1. Account state management & user profile tracking
// 2. Transaction types: Deposit, Withdrawal, Transfer
// 3. Loops and conditional rules for multi-step bank actions
// 4. Detailed statement / receipt printing
// ==========================================

let accountName = "";
let balance = 0;
let accountCreated = false;

function createAccount() {
    accountName = prompt("Enter your name:");

    balance = 0;
    accountCreated = true;

    alert("Account created successfully!");
}

function checkBalance() {
    alert(`Your balance is ₹${balance}`);
}

function depositMoney() {
    let amount = Number(prompt("Enter deposit amount:"));

    if (amount > 0) {
        balance = balance + amount;
        alert(`Money deposited! New balance: ₹${balance}`);
    } else {
        alert("Invalid amount!");
    }
}

function withdrawMoney() {
    let amount = Number(prompt("Enter withdrawal amount:"));

    if (amount > 0 && amount <= balance) {
        balance = balance - amount;
        alert(`Money withdrawn! New balance: ₹${balance}`);
    } else {
        alert("Invalid amount or insufficient balance!");
    }
}

function deleteAccount() {
    accountName = "";
    balance = 0;
    accountCreated = false;

    alert("Account deleted successfully!");
}

let choice;

do {
    choice = Number(prompt(
        "===== MY BANK =====\n" +
        "1. Create Account\n" +
        "2. Check Balance\n" +
        "3. Deposit Money\n" +
        "4. Withdraw Money\n" +
        "5. Delete Account\n" +
        "6. Exit\n" +
        "Enter your choice:"
    ));

    switch (choice) {
        case 1:
            if (!accountCreated) {
                createAccount();
            } else {
                alert("Account already exists!");
            }
            break;

        case 2:
            if (accountCreated) {
                checkBalance();
            } else {
                alert("Please create an account first!");
            }
            break;

        case 3:
            if (accountCreated) {
                depositMoney();
            } else {
                alert("Please create an account first!");
            }
            break;

        case 4:
            if (accountCreated) {
                withdrawMoney();
            } else {
                alert("Please create an account first!");
            }
            break;

        case 5:
            if (accountCreated) {
                deleteAccount();
            } else {
                alert("No account found!");
            }
            break;

        case 6:
            alert("Thank you for using My Bank!");
            break;

        default:
            alert("Invalid choice!");
    }

} while (choice !== 6);
