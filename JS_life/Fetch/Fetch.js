//! Fetch--> inbuilt that deal with data.. push,pop, retrive, all crud operations.
//& Fetch is an inbuilt method in JavaScript used to communicate with servers and retrieve or send data.
// - Fetch is used to communicate with APIs.
// - It helps us get data from a server or send data to a server.
// - It returns a Promise.

//! API--> act as a bridge between the systems/servers. 
// fetch accepts the API (application programming interface) => that consists some data.
//& API (Application Programming Interface) acts as a bridge between two systems or applications to communicate and exchange data.

//~ For example:
// - Frontend = Our application.
// - API = Bridge between frontend and server.
// - Backend = Server that handles data.

//! Handling Fetch method.
//~ it is a post method
// let data = fetch ('',{
//     method: 'POST'
// })

//~  default method of fetch is=> get (to retrive the data.)
// let data = fetch ('https://api.github.com/users')
// console.log(data); //? Promise { <pending> }

//~ to handle fetch by using the promise & json method.. we have to use two .then() & .catch()
//~ json method (to handle the non-readable data)

// let data = fetch ('https://api.github.com/users')
// .then((result)=>{
//     return result.json()
// })
// .then((finalData)=>{
//     console.log(finalData);
// })
// .catch((err)=>{
//     console.log(err);
// })


//~1. handling fetch by .then() and catch()
//~ Using Promise (.then() and .catch())

//& Important points:
// 1. Fetch is an inbuilt method used to communicate with APIs.
// 2. Fetch returns a Promise.
// 3. By default, Fetch uses the GET method to retrieve data.
// 4. We use .then() to handle the fulfilled Promise.
// 5. We use two .then() methods:
//    - First .then() receives the server response.
//    - Second .then() receives the converted data.
// 6. .json() method converts the response body into JavaScript data.
// 7. .catch() is used to handle rejected Promises or errors.

//& example
// let data = fetch('https://api.github.com/users')
// .then((result)=>{
//     return result.json()    
// })
// .then((finaldata)=>{
//     console.log(finaldata);
// })
// .catch((err)=>{
//     console.log(err);
// })


//~2. handling fetch by async and await.
//~ Using Async and Await (try...catch)

//& async: It is a keyword used before a function to make it an asynchronous function.

//& await: It is used inside an async function to wait until a Promise is settled.

//~ In simple words:
// - async allows us to use await inside a function.
// - await waits for the Promise to settle before moving to the next statement.

//& Important points:
// 1. async is a keyword used before a function to make it asynchronous.
// 2. await is used inside an async function.
// 3. await waits for the Promise to settle.
// 4. First await waits for the Fetch response.
// 5. Second await waits for the JSON conversion.
// 6. try contains the code that may produce an error.
// 7. catch handles errors if an awaited Promise is rejected.
// 8. Async and await make asynchronous code easier to read and understand.


// let data = fetch('https://api.github.com/users')
// async function handlingData() {
//     try {
//         let result = await  data
//         let finalData =await result.json()
//         console.log(finalData);          
//     } catch (err) {
//         console.log(err);
//     }
// }
// handlingData()




//! Promise: We use .then() to handle the result step by step and .catch() to handle errors.

//! Async/Await: We use await to wait for the result and try...catch to handle errors.