function calculateOrderTotal(items, discount){
    let total = 0;
    for (let i = 0; i < items.length; i++) {
        total += items[i].price * items[i].quantity;
    }
    total -= discount;
    return total;
}
let order = {customer: "layla" ,items: [{price: "250 EGP", quantity: 2}, {price: 100, quantity: 1}]}
console.log(calculateOrderTotal(order.items, "50"));
console.log(order.shippingAddress.city);
