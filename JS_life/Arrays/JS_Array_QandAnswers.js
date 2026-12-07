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


// ============================================================
//& PART 2: STUDENT MARKS
// ============================================================

//& Given array:

// const students = [
//     { name: "Aditi", marks: 85 },
//     { name: "Rahul", marks: 35 },
//     { name: "Sneha", marks: 92 },
//     { name: "Priya", marks: 78 },
//     { name: "Kiran", marks: 65 }
// ];


//& Q6. Filter students who passed (marks greater than or equal to 35).

// Answer:

// let passed = students.filter((student) => {
//     return student.marks >= 35;
// });

// console.log(passed);

//? Output:

//? [
//?     { name: "Aditi", marks: 85 },
//?     { name: "Rahul", marks: 35 },
//?     { name: "Sneha", marks: 92 },
//?     { name: "Priya", marks: 78 },
//?     { name: "Kiran", marks: 65 }
//? ]


//& Q7. Find the student who scored the highest marks.

// Answer:

// let topper = students.reduce((max, curr) => {
//     return curr.marks > max.marks ? curr : max;
// });

// console.log(topper);

//? Output:
//? { name: "Sneha", marks: 92 }


//& Q8. Calculate the average marks.

// Answer:

// let total = students.reduce((acc, curr) => {
//     return acc + curr.marks;
// }, 0);

// let average = total / students.length;

// console.log(average);

//? Output:
//? 71


//& Q9. Create a new array containing only student names.

// Answer:

// let names = students.map((student) => {
//     return student.name;
// });

// console.log(names);

//? Output:
//? ["Aditi", "Rahul", "Sneha", "Priya", "Kiran"]


//& Q10. Sort students based on marks in descending order without modifying the original array.

// Answer:

// let sortedStudents = [...students].sort((a, b) => {
//     return b.marks - a.marks;
// });

// console.log(sortedStudents);

//? Output:

//? [
//?     { name: "Sneha", marks: 92 },
//?     { name: "Aditi", marks: 85 },
//?     { name: "Priya", marks: 78 },
//?     { name: "Kiran", marks: 65 },
//?     { name: "Rahul", marks: 35 }
//? ]


// ============================================================
//& IMPORTANT ARRAY METHODS
// ============================================================

//~ 1. map()
//    Creates a new array by transforming each element.

//~ 2. filter()
//    Returns a new array containing elements that match a condition.

//~ 3. find()
//    Returns the first element that matches a condition.

//~ 4. reduce()
//    Reduces an array into a single accumulated result.

//~ 5. sort()
//    Sorts the elements of an array.

//~ 6. Spread operator (...)
//    Expands array elements or object properties. It can be used to
//    make a shallow copy, as in [...students].


// ============================================================
//& PRACTICE QUESTIONS
// ============================================================

// 1. Find students who scored above 75.
// 2. Find the student who scored the lowest marks.
// 3. Calculate the total marks of students who passed.
// 4. Find products whose quantity is greater than 1.
// 5. Calculate the total price of each product using map().

// End of notes.
