//! Math_Object

//& Math.PI

// let Pi = Math.PI
// console.log(Pi); //? 3.141592653589793

//& 1. Math.round
//~ value <.5 rounds down the value
//~ value >=.5 rounds up the value

// console.log(Math.round(10.2)); //? 10
// console.log(Math.round(10.5)); //? 11

//& 2. Math.floor
//~ Always rounds down the value
// console.log(Math.floor(10.5)); //? 10
// console.log(Math.floor(10.9)); //? 10

//& 3. Math.ceil
//~ Always rounds up the value
// console.log(Math.ceil(10.00002)); //? 11
// console.log(Math.ceil(10.1)); //? 11

//& 4. Math.trunc
//~ Removes the decimal point.
// console.log(Math.trunc(10.574)); //? 10

//! Min & Max
//& 5. Math.min
// console.log(Math.min(1,2,3,4,5,6,7)); //? 1

//& 6. Math.max
// console.log(Math.max(1,2,3,4,5,6,7)); //? 7
// console.log(Math.max([1,2,3,4,5])); //? NaN

//! pow & sqrt
//& 7. Math.pow
// console.log(Math.pow(2,3)); //? 8
// console.log(Math.pow(5,2)); //? 25

//& 8. Math.sqrt
// console.log(Math.sqrt(16)); //? 4
// console.log(Math.sqrt(8)); //? 2.8284271247461903

//& 9. Math.cbrt
//~ cuberoot
// console.log(Math.cbrt(8)); //? 2
// console.log(Math.cbrt(27)); //? 3
// console.log(Math.cbrt(200)); //? 5.848035476425732

//& 10. Math.random()
//~ 0(inclusive)-->1(exclusive) Always gives new random value.
// console.log(Math.random());

//~ 0-10 range
// console.log(Math.random()*10); //? 0.45693744554584304

//~ 1-10 range
// console.log(Math.random()*10+1); //? 1.741874031217853

//~ range between specified values.
// let max = 50
// let min = 30
// console.log(Math.floor(Math.random() * (max - min + 1)) + min);

//& 11. Math.abs()
//~ Ignores the Negative value.
// console.log(Math.abs(-10.09556));
