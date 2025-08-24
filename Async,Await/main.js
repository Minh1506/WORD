/* cú pháp */
// async function myFunction() {
//     return "Hello";
//   }

/* VD */

// async function myFunction() {
//     let myPromise =   new Promise(function(resolve, reject){
//         resolve("Hi");
//     }); 
//     let  result = await myPromise
//     return result;
// }





// myFunction().then(function(success){
//     console.log(success);
//     document.getElementById("some").innerHTML =  success;
// });


1
/* VD */
async function myFunction() {
const myPromise = new Promise(function(resolve, reject){
    let x = 4;

    if(x < 9){
        resolve("Thành công");
    }else{
        reject("Thất bại");
    }
});
return myPromise
}

myFunction().then(function(success){
        console.log(success);
    },
    function(error){
        console.log(error);
    }
);



