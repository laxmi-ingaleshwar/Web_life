//! Spread and Rest
//& Spread--> Unpacking the values.
//& Rest--> Packing the values.

//& [...] always use 3dots--> Used with array, object, function.

// let originalarray = ['somu','raja','dev']

// let CoppiedArray = originalarray
// console.log('before adding value');
// console.log(CoppiedArray);
// console.log(originalarray);

// CoppiedArray.push('Anshh')
// console.log('After adding value');
// console.log(CoppiedArray);
// console.log(originalarray);


//? before adding value
//? [ 'somu', 'raja', 'dev' ]
//? [ 'somu', 'raja', 'dev' ]
//? After adding value
//? [ 'somu', 'raja', 'dev', 'Anshh' ]
//? [ 'somu', 'raja', 'dev', 'Anshh' ]

//~ The CoppiedArray will modified the original array.



// let array = ['somu','raja','rani']

// let CoppiedArray = [...array]

// CoppiedArray.push('xyz')
// console.log(CoppiedArray);
// console.log(array);

//?[ 'somu', 'raja', 'rani', 'xyz' ]
//?[ 'somu', 'raja', 'rani' ]
//~ The value which added in the coppied array will not store in original array.
//~ coppied array doesn't modified the original array.


//~ spread Operator
// let a = [1,2,3,4,5]
// console.log(...a); //? 1 2 3 4 5


//~ combine multiple arrays.
// let arr1 = ['raja', 'rani']
// let arr2 = ['ramu', 'somu']
// let NewMergeArray = [...arr1,...arr2]
// console.log(NewMergeArray); //? [ 'raja', 'rani', 'ramu', 'somu' ]


//~ Updaing Array
// let arr1 = ['rani', 'raja']
// let updArray = [...arr1,'flag','police']
// console.log(updArray); //? [ 'rani', 'raja', 'flag', 'police' ]


//~ Min and Max
// let array = [1,2,3,4,5,6]
// console.log(Math.min(...array)); //? 1

// console.log(Math.max(...array)); //? 6


//~ Using Spread with Object..
// let Info1 = {
//     name : 'somu',
//     age : 21,
// }
// let obj = {...Info1}
// console.log(obj);
//? { name: 'somu', age: 21 }


// let Info1 = {
//     name : 'somu',
//     age : 21,
// }
// let Info2 = {
//     name : 'rani',
//     age : 20,
// }

// let newObj = {...Info1,...Info2}
// console.log(newObj);

//? { name: 'rani', age: 20 } (In both object the keys are same, In object key must be unique.. 
//?  so, it will overidden the first object values with 2nd object. )


//~ spread with function

// function addition (a,b,c,d,e){
//     let result = a+b+c+d+e
//     console.log(result);
// }
// let marks = [20,30,40,50,60]

// addition(marks[0],marks[1],marks[2],marks[3],marks[4],) //? 200

// addition(...marks) //? 200 (using spread)

//~ spread with string

// let str = 'javascript'
// console.log(...str); //? j a v a s c r i p t
// console.log([...str]);

//? [
//?   'j', 'a', 'v', 'a',
//?   's', 'c', 'r', 'i',
//?   'p', 't'
//? ]


//! rest
// function addition(name,L_name,...marks) {
//     console.log(name);
//     console.log(L_name);
//     console.log(marks);
// }
// let marks = [20, 30, 40, 50, 60]

// addition('somu','INg',40,50,60)

//? somu
//? INg
//? [ 40, 50, 60 ]

//! rest & destructuring
// let array = [1,2,3,3,4,5885,8948,90]
// let [num1,num2,...others] = array
// console.log(...others); 
//? 3 3 4 5885 8948 90  (first 2 values are destructuring by the name of num1,num2)
//? (after using the rest (...others), we cannot destructuring the values.)


//~ object is not work with ...rest 
// let obj = {
//     name : 'laxmi',
//     age : 21,
//     gender :'female',
//     flag: true,

// }
// let {name,age,...other} = obj
// console.log(other);

//? { gender: 'female', flag: true }