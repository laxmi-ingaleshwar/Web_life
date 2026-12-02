//! JSON-- is a lightweight
//  formatter to store and exchange the data between the systems.
//& (JavaScript Object Notation)
// object is heavier than JSON. it wastes some memory.
// object is not understandable by all application. JSON is understandable by each & every applications.
// JSON should enclosed within " "(double quote).
// JSON doesn't allow undefined datatype.
// JSON doesn't allow methods/ functions.
// JSON typeof => string

// let userInfo = {
//     first_name : "somu",
//     last_name : "raj",
//     age : 21,
//     flag: false,
// }

//~ JSON.stringify()--> which helps us to convert javascript object to JSON Data.

// let JSONData = JSON.stringify(userInfo)
// console.log(JSONData); //? {"first_name":"somu","last_name":"raj","age":21,"flag":false}
// console.log(typeof JSONData); //? string
// console.log(JSONData.first_name); //? undefined

//& if we access the data it will give undefined, so we convert JSON back to object to get access data. we use JSON.parse()

//~ JSON.parse()--> converts a JSON Data (string) to a javascript code(object).

// let JSONData = JSON.stringify(userInfo)
// let ConvertData = JSON.parse(JSONData)
// console.log(ConvertData); //? { first_name: 'somu', last_name: 'raj', age: 21, flag: false }
// console.log( typeof ConvertData); //? object
// console.log(ConvertData.first_name); //? somu



