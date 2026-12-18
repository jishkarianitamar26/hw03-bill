// This code shows how friends are splitting a restaurant bill.
const billText = "222";
const friends = 4;
const wallet = 40; //how much monedy does each friend have
const bill = Number(billText); // Number converts a value into a number
const leftover = bill % friends; // % calculates whats left
const share = (bill - leftover) / friends; // equal share of the bill
const isEven = friends % 2 === 0 // is even stores the info if its true or false
const canPay = wallet >= share && bill > 0; // && = AND
const invalidNumber = Number("ten"); // "ten" cam not be converted into a real number (NAN)
console.log("Each friend pays:", share);
console.log("Leftover:", leftover);
console.log("Is the number of friends even?", isEven);
console.log("Can the friend pay?", canPay);
console.log("Invalid number:", invalidNumber);