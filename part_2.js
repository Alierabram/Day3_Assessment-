// Complex Validation
let dealerName = 'ABC'; // Example dealer name
let costUgX = 15000;    // Example cost

let isValidRecord = (dealerName.length >= 2) && (costUgX >= 10000);
console.log('Is the record valid?', isValidRecord);

// Date Logging
let saleDate = new Date();
let day = saleDate.getDate();
let month = saleDate.getMonth() + 1; // Add 1 for human-readable month
let year = saleDate.getFullYear();

console.log(`Sale on: ${month}/${day}/${year}`);