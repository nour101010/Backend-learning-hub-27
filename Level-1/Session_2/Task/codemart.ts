/*
 * Part 0 - The Buggy JavaScript
 *
 * 
 * 
 *
 * 
 */

// ============================================================
// Part 1 - Add Types
// ============================================================
/*
function calculateOrderTotal2(items: { price: number; quantity: number }[], discount: number): number {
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
*/

// ============================================================
// Part 2 - Order Status
// ============================================================
type OrderStatus = "pending" | "shipped" | "delivered" | "cancelled";
function updateOrderStatus(status: OrderStatus): boolean {
    if (status === "pending"|| status === "shipped" ){
        return true;
    }else return false;
}
console.log(updateOrderStatus("pending")); 
console.log(updateOrderStatus("delivered")); 
console.log(updateOrderStatus("shipped")); 

// ============================================================
// Part 3 - Warehouse Bins
// ============================================================
type WarehouseBin = [aisle: number, shelf: number];
let variable: WarehouseBin = [1, 2];
console.log(variable);
//variable = [1, "2"];

// ============================================================
// Part 4 - Products and Orders
// ============================================================


// a) Interfaces //
interface Product {Id: string, name: string, price: number, quantity: number};
interface Orderitem {product: Product, quantity: number};
interface order {Id: string,costumer: string, items: Orderitem[],status: OrderStatus, shippedAt?: string,readonly createdAt: string}

// b) Create some data //
let product1: Product = {Id: "101", name: "Product 1", price: 100, quantity: 10};
let pendingOrder: order = {Id: "201", costumer: "layla",status: "pending",createdAt: new Date().toISOString(), items:[{product: product1 , quantity: 2}] };
if (pendingOrder.items[0] !== undefined){
   console.log(pendingOrder.items[0].product.name); // I just wanted to check 
}

// c) Ship it //
pendingOrder.status = "shipped";
pendingOrder.shippedAt = new Date().toDateString();
console.log(pendingOrder);
//pendingOrder.status = "refunded"

// d) Test `readonly` //

//pendingOrder.createdAt = "2020-01-01"
// e) Update the total function //
function calculateOrderTotal1(items: Orderitem[], discount: number = 0): number{
    let total = 0;
    for (const item of items) {
        if(item?.product.price !== undefined && item?.quantity !== undefined)  {
         total += item.product.price * item.quantity;
        }
    }
    return total - discount;
}
console.log(calculateOrderTotal1(pendingOrder.items));

// ============================================================
// Part 5 - Type Narrowing
// ============================================================

const products: Product[] = [product1];
function findProductById(id: string | number): Product | undefined {
    let searchId: string;

    if (typeof id === "number") {
        searchId = id.toString(); // أو String(id)
    } else {
        searchId = id;
    }

    return products.find((item) => item.Id === searchId);
}

const result1 = findProductById("101");
const result2 = findProductById(101);

console.log(result1);
console.log(result2);

const missingResult = findProductById("999");

if (!missingResult) {
    console.log("Product not found!");
} else {
    console.log(`Found product: ${missingResult.name}`);
}






// ============================================================
// Part 6 - Generics
// ============================================================
function getFirst<T>(arr: T[]): T | undefined {
    return arr[0];
}

console.log(getFirst(pendingOrder.items));
console.log(getFirst(["Apple", "Banana", "Orange"]));
console.log(getFirst([]));

interface ApiResponse<T> {
    data: T;
    message: string;
}

const orderResponse: ApiResponse<order> = {
    data: pendingOrder,
    message: "Order retrieved successfully",
};
console.log(orderResponse);

const productResponse: ApiResponse<Product> = {
    data: product1,
    message: "Product retrieved successfully",
};
console.log(productResponse);

// const invalidResponse: ApiResponse<order> = {
//     data: "wrong string data",
//     message: "Error test",
// };





// ============================================================
// Part 7 - Utility Types
// ============================================================



type NewProduct = Omit<Product, "id">;
type ProductPreview = Pick<Product, "id"|"name">;
type ProductUpdate = Partial<NewProduct>; 
type PublicProduct = Omit<Product, "costPrice">;

const newProd: NewProduct = {
    name: "Wireless Mouse",
    price: 400,
    costPrice: 250,
};
console.log(newProd);

const previewProd: ProductPreview = {
    id: "101",
    name: "Wireless Mouse",
};
console.log(previewProd);

const updateFields: ProductUpdate = {
    price: 350,
};
console.log(updateFields);

const publicProd: PublicProduct = {
    id: "101",
    name: "Wireless Mouse",
    price: 400,
};
console.log(publicProd);

function createProduct(input: NewProduct): Product {
    return {
        id: Date.now().toString(), 
        ...input,
    };
}

const created = createProduct(newProd);
console.log("Created:", created);

function updateProduct(product: Product, changes: ProductUpdate): Product {
    return {
        ...product,
        ...changes,
    };
}

const updatedProduct = updateProduct(product1, { price: 999 });
console.log("Original:", product1);
console.log("Updated:", updatedProduct);

function toPublicProduct(product: Product): PublicProduct {
    const { costPrice, ...publicData } = product;
    return publicData;
}

const safeProduct = toPublicProduct(product1);
console.log("Public:", safeProduct);

// console.log(safeProduct.costPrice);




