//~ handling fetch by .then() and .catch().

// let data = fetch('https://fakestoreapi.com/products')
// .then((result)=>{
    // console.log(result); //? non readable format
    // console.log(result.json); //? non readable format
//     return result.json()  
// })
// .then((finalData)=>{
//     console.log(finalData);
// })
// .catch((err)=>{
//     console.log(err);
// })

   
//~ handling fetch by async and await.

// let data = fetch('https://fakestoreapi.com/products') 
// async function handlingData(){
//     try{
//         let result = await data
//         let finalData = await result.json()
//         console.log(finalData); 
//     }
//     catch(err){
//         console.log(err); 
//     }
// }  
// handlingData()
