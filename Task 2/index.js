let itemPrice = +prompt("Please enter the product price ");
let itemQuantity = +prompt("Please enter the quantity");
let promoCode = prompt("please enter your promo Code");

let subtotal = itemPrice * itemQuantity;
console.log("Subtotal: " + subtotal + " EGP");

let shipping = 0;

if (subtotal >= 1000) {
  shipping = 0;
  console.log("Shipping Free: " + shipping + " EGP");
} else {
  shipping = 60;
  console.log("Shipping: " + shipping + " EGP");
}

let discountPercent = 0;

if (promoCode === "SAVE2026") {
  discountPercent = 0.1;
  console.log("Coupon Applied: 10% Discount");
} else {
  console.log("Wrong Code Coupon :" + "0 EGP");
}

let costAfterDiscount = subtotal - subtotal * discountPercent;
let totalWithShipping = costAfterDiscount + shipping;

let vat = totalWithShipping * 0.14;

let finalPrice = totalWithShipping + vat;

console.log("VAT (14%): " + vat + " EGP");
console.log("Total to Pay: " + finalPrice + " EGP");
