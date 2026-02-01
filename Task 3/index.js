let firstCost = 0.75;
let secCost = 1.2;
let serviceFee = 5;

let kWh = +prompt("please Enter Your kWh");
console.log("Total kWh :" + kWh + "KWH");

let subtotal = 0;

if (kWh <= 100) {
  subtotal = kWh * firstCost;
  console.log("No service fee applied (under 100 kWh)");
} else {
  let first100 = 100 * firstCost;
  let remaining = (kWh - 100) * secCost;
  subtotal = first100 + remaining + serviceFee;

  console.log("Service fee exceeding 100 kWh :" + serviceFee + "EGP");
}

let vat = subtotal * 0.14;
let finalPrice = subtotal + vat;

console.log("Total (Before VAT): " + subtotal + " EGP");
console.log("VAT (14%): " + vat + " EGP");
console.log("Final Bill (Including VAT): " + finalPrice + " EGP");
