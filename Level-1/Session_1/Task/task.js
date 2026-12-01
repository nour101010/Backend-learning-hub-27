/*
 * The Great Pizza Disaster of 2026 🍕
 *
 * Ahmed is starving at 2 AM, and Khaled the delivery guy
 * has lost his way because his GPS stopped working.
 * Help Khaled deliver the pizza before it turns into a frisbee!
 */

// ==========================================
// 1️⃣ Values & Variables
// ==========================================
let studentName = "Ahmed";
const pizzaFlavor = "pepperoni";

// ==========================================
// 2️⃣ Data Types
// ==========================================
let hungerLevel = 10;
let isPizzaHot = true;
let deliveryAddress = "3 63 Main Street, cairo Town";
console.log(typeof hungerLevel); 
console.log(typeof deliveryAddress); 
console.log(typeof isPizzaHot); 

// ==========================================
// 3️⃣ Type Conversion & Coercion
// ==========================================
let Totalprice = 85 ;
let TotalpriceAndtip = Number("85") + 15;
let finalTotal = TotalpriceAndtip + true;

console.log(finalTotal); 


// ==========================================
// 4️⃣ Basic Operators
// ==========================================
let pizzaCost = 85;
let tip = 15;
let totalBill = pizzaCost + tip;
console.log(totalBill); 
let minutesWaiting = 45 + 15;
console.log(minutesWaiting);
 
console.log(`minutesWaiting is ${minutesWaiting % 2 === 0 ? 'even' : 'odd'}`);



// ==========================================
// 5️⃣ Operator Precedence
// ==========================================
console.log(2 + 3 * 4 - 1);   // 13
console.log((2 + 3) * (4 - 1)); // 15



// ==========================================
// 6️⃣ If / Else Statements
// ==========================================
if (isPizzaHot === true && hungerLevel > 7) {
  console.log("OPEN THE DOOR AND SPRINT");
} else if (hungerLevel >= 5 && hungerLevel <= 7) {
  console.log("Walk, you have dignity");
} else {
  console.log("Order sushi next time");
}



// ==========================================
// 7️⃣ Statements & Expressions
// ==========================================
let canEatNow = hungerLevel > 5;
console.log(canEatNow);

if (hungerLevel > 5) {
  console.log("Time to eat!");
}



// ==========================================
// 8️⃣ Strings
// ==========================================
console.log(pizzaFlavor.toUpperCase());     
console.log(pizzaFlavor.length);            
console.log(pizzaFlavor.includes("pepper"));   



// ==========================================
// 9️⃣ Template Literals
// ==========================================
console.log(`${studentName} ordered a ${pizzaFlavor} pizza. Total bill is ${totalBill} pounds after waiting ${minutesWaiting} minutes.`);



// ==========================================
// 🔟 Intro to Arrays & Objects
// ==========================================
let toppings = ["extra cheese", "olives", "mushrooms"];

let order = {
  customer: studentName,
  flavor: pizzaFlavor,
  isDelivered: false
};
// I don't know How to Know if the pizza is delivered or not, so I will set it to true
order.isDelivered = true;

console.log(toppings);
console.log(order);



// ==========================================
// 1️⃣1️⃣ Functions & Arrow Functions
// ==========================================

function calculateTotal(price, tip) {
  return price + tip;
}

const calculateTotalArrow = (price, tip) => {
  return price + tip;
};

let sum1 = calculateTotal(85, 15);
let sum2 = calculateTotalArrow(85, 15);

console.log(sum1); 
console.log(sum2); 
console.log(sum1 === sum2); 



// ==========================================
// 1️⃣2️⃣ Loops
// ==========================================
const stops = ["Ahmed", "Sara", "Mona", "Tarek"];

for (let i = 0; i < stops.length; i++) {
  console.log(`Delivering to ${stops[i]}...`);

  if (stops[i] === "Ahmed") {
    break; 
  }
}

// 🍕 GOOD LUCK! HELP KHALED DELIVER AHMED'S PIZZA! 🍕
