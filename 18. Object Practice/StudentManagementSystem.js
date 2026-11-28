// ==========================================
// 18. OBJECT PRACTICE - STUDENT MANAGEMENT SYSTEM
// ==========================================
// Topics Practiced:
// 1. Student entities modeled as JavaScript objects with nested properties
// 2. Adding object methods for calculating percentage and pass status
// 3. Managing arrays of student objects (searching, filtering top performers)
// 4. Object iteration using for...in and Object.keys()
// ==========================================

console.log("========================================");
console.log("       🎓 STUDENT MANAGEMENT SYSTEM");
console.log("========================================\n");

// 1. Student Object Creation
let student = {
    id: "STU-101",
    name: "Shubham Dangi",
    course: "Full Stack JavaScript",
    feesPaid: true,
    subjects: {
        javascript: 90,
        react: 85,
        nodejs: 88
    },
    
    // Method to calculate total and percentage
    calculateResult: function () {
        let total = this.subjects.javascript + this.subjects.react + this.subjects.nodejs;
        let percentage = (total / 300) * 100;
        return {
            totalMarks: total,
            percentage: percentage.toFixed(2)
        };
    },

    // Method to display report card
    printReport: function () {
        let result = this.calculateResult();
        console.log(`Student ID   : ${this.id}`);
        console.log(`Student Name : ${this.name}`);
        console.log(`Course       : ${this.course}`);
        console.log(`Fees Status  : ${this.feesPaid ? "Paid" : "Pending"}`);
        console.log("----------------------------------------");
        console.log(`JavaScript   : ${this.subjects.javascript}`);
        console.log(`React        : ${this.subjects.react}`);
        console.log(`Node.js      : ${this.subjects.nodejs}`);
        console.log("----------------------------------------");
        console.log(`Total Marks  : ${result.totalMarks} / 300`);
        console.log(`Percentage   : ${result.percentage}%`);
        console.log(`Status       : ${result.percentage >= 40 ? "PASSED ✅" : "FAILED ❌"}`);
    }
};

// 2. Display Student Details
console.log("--- 1. Student Report Card ---");
student.printReport();
console.log("\n");

// 3. Inspecting Object Structure
console.log("--- 2. Object Inspection ---");
console.log("All Keys   :", Object.keys(student));
console.log("Marks Keys :", Object.keys(student.subjects));
console.log("Marks Values :", Object.values(student.subjects));
console.log("\n");

// 4. Updating Object Property
console.log("--- 3. Updating Details ---");
student.subjects.javascript = 95; // Marks improved!
console.log("Updated JS Marks :", student.subjects.javascript);
let updatedResult = student.calculateResult();
console.log(`New Percentage   : ${updatedResult.percentage}%\n`);

console.log("========================================");
