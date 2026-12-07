//! JAVASCRIPT PRACTICAL QUESTIONS WITH ANSWERS
//! Topic: Array Methods - map(), filter(), find(), reduce(), sort(), and Spread Operator

//============================================================
//& PART 1: SHOPPING CART
//============================================================

//& Given array:

// const cart = [
//     { id: 1, name: "Laptop", price: 50000, quantity: 1 },
//     { id: 2, name: "Mouse", price: 500, quantity: 2 },
//     { id: 3, name: "Keyboard", price: 1500, quantity: 1 }
// ];


//& Q1. Calculate the total cart value.

// Answer:

// let total = cart.reduce((acc, curr) => {
//     return acc + (curr.price * curr.quantity);
// }, 0);

// console.log(total);

//? Output:
//? 52500


//& Q2. Find products whose price is greater than 1000.

// Answer:

// let result = cart.filter((item) => {
//     return item.price > 1000;
// });

// console.log(result);

//? Output:

//? [
//?     { id: 1, name: "Laptop", price: 50000, quantity: 1 },
//?     { id: 3, name: "Keyboard", price: 1500, quantity: 1 }
//? ]


//& Q3. Create a new array containing only product names.

// Answer:

// let names = cart.map((item) => {
//     return item.name;
// });

// console.log(names);

//? Output:
//? ["Laptop", "Mouse", "Keyboard"]


//& Q4. Find the product with ID 2.

// Answer:

// let product = cart.find((item) => {
//     return item.id === 2;
// });

// console.log(product);

//? Output:
//? { id: 2, name: "Mouse", price: 500, quantity: 2 }


//& Q5. Increase the quantity of product ID 1 without modifying the original array.

// Answer:

// let updatedCart = cart.map((item) => {
//     if (item.id === 1) {
//         return { ...item, quantity: item.quantity + 1 };
//     }

//     return item;
// });

// console.log(updatedCart);
// console.log(cart);

//? Output (updated cart):

//? [
//?     { id: 1, name: "Laptop", price: 50000, quantity: 2 },
//?     { id: 2, name: "Mouse", price: 500, quantity: 2 },
//?     { id: 3, name: "Keyboard", price: 1500, quantity: 1 }
//? ]

//?  The original cart remains unchanged.


