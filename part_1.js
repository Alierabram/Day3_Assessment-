// Tonnage Validation
let procurementTonnage = 1200; // example tonnage
let meetsMinimumRequirement = procurementTonnage > 1000;
console.log(meetsMinimumRequirement);

// Strictness Check
let costStr = '5000';
let costNum = 5000;

let looseCheck = (costStr == costNum); 
let strictCheck = (costStr === costNum); 

console.log('Loose check (==):', looseCheck); // true
console.log('Strict check (===):', strictCheck); // false