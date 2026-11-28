// ==========================================
// 16. ARRAY PRACTICE - BANK TRANSACTION SYSTEM
// ==========================================
// Topics Practiced:
// 1. Array of transactions iteration with forEach()
// 2. Filtering deposits and withdrawals using filter()
// 3. Calculating total net balance and highest debit using reduce()
// 4. Transforming statements into formatted strings using map()
// ==========================================

console.log("========================================");
console.log("       🏦 BANK TRANSACTION SYSTEM");
console.log("========================================\n");

let transactions = [
    { id: "TXN101", type: "deposit", amount: 5000, category: "Salary" },
    { id: "TXN102", type: "withdraw", amount: 1200, category: "Shopping" },
    { id: "TXN103", type: "withdraw", amount: 450, category: "Food" },
    { id: "TXN104", type: "deposit", amount: 2000, category: "Freelance" },
    { id: "TXN105", type: "withdraw", amount: 800, category: "Bills" }
];

// 1. filter() - Saare withdrawals alag nikalna:
let withdrawals = transactions.filter(txn => txn.type === "withdraw");
console.log("--- 1. All Withdrawals (filter) ---");
console.log(withdrawals);
console.log(`Total Withdrawals Count : ${withdrawals.length}\n`);

// 2. map() - Transaction amounts ki formatted list:
let txnSummaries = transactions.map(txn => `${txn.id}: ${txn.type.toUpperCase()} of ₹${txn.amount} (${txn.category})`);
console.log("--- 2. Transaction Summaries (map) ---");
txnSummaries.forEach(summary => console.log(summary));
console.log("\n");

// 3. reduce() - Total Balance Calculate karna:
let totalBalance = transactions.reduce((balance, txn) => {
    if (txn.type === "deposit") {
        return balance + txn.amount;
    } else {
        return balance - txn.amount;
    }
}, 0);
console.log("--- 3. Account Balance (reduce) ---");
console.log(`Final Account Balance : ₹${totalBalance}\n`);

// 4. find() - Specific high value expense search karna (> ₹1000):
let highExpense = transactions.find(txn => txn.type === "withdraw" && txn.amount >= 1000);
console.log("--- 4. Big Withdrawal Search (find) ---");
console.log(highExpense);
console.log(`Alert : Found high spending on ${highExpense.category} of ₹${highExpense.amount}\n`);

// 5. some() & every() - Validation checks:
let hasSuspiciousTxn = transactions.some(txn => txn.amount > 50000);
console.log("--- 5. Security Checks ---");
console.log(`Any transaction > ₹50,000? : ${hasSuspiciousTxn ? "YES ⚠️" : "NO ✅"}`);

let allValidAmounts = transactions.every(txn => txn.amount > 0);
console.log(`All transactions valid (> 0)? : ${allValidAmounts ? "YES ✅" : "NO ❌"}`);