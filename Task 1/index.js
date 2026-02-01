let monthlyPrice = 350;
let ptCost = 200;
let months = +prompt("Enter Number Of Months:");
let wantPT = confirm("Do you want Personal Training? (yes / no)");

let baseCost = months * monthlyPrice;
console.log("Base Cost: " + baseCost + " EGP");

let discountPercent = 0;

if (months >= 12) {
  discountPercent = 15 / 100;
} else if (months >= 6) {
  discountPercent = 10 / 100;
}

let costAfterDiscount = baseCost - baseCost * discountPercent;

let totalWithPT = costAfterDiscount;

if (wantPT == true) {
  totalWithPT = costAfterDiscount + ptCost;
  console.log("Personal Training:" + ptCost + "EGP");
}

let vat = totalWithPT * (14 / 100);

let finalPrice = totalWithPT + vat;

console.log("Discount Applied: " + discountPercent * 100 + "%");
console.log("Vat 14% :" + vat);
console.log("Final Price (Including VAT): " + finalPrice + " EGP");
