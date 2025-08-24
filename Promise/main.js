/* VD */
// let myPromise = new Promise(function(myResole, myReject){
//     //"Mã sản xuất" (có thể mất một thời gian)
    
//     myResole();  // Khi thành công
//     myReject();  //khi lỗi
// });


// // "Consuming Code" (Phải chờ một lời hứa hoàn thành)
// myPromise.then(
//     function(value ) {/* mã nếu thành công */},
//     function(error) { /* Mã nếu một số lỗi */ }
// )


/* VD */
// function myDisplayer(some) {
//   document.getElementById("some").innerHTML = some;
// }

// let myPromise = new Promise(function(myResolve, myReject) {
//   let x = 0;

// // some code (try to change x to 5)

//   if (x >6 ) {
//     myResolve("OK");
//   } else {
//     myReject("Error");
//   }
// });

// myPromise.then(
//   function(value) {myDisplayer(value), alert(value), console.log(value);},
//   function(error) {myDisplayer(error), alert(error),console.log(error);}
// );

/* VD */

// const myPromise = new Promise(function(myResole, myReject){
//     setTimeout(function(){
//         myResole("I LOVE YOU");
//     }, 3000);
// });

// myPromise.then(function(value){
//     document.getElementById("some").innerHTML = value;
// });


// VD:

// const myPromise = new Promise(function(resolve, reject){
//     let x = 4;

//     if(x < 3){
//         resolve("Thành công");
//     }else{
//         reject("Thất bại");
//     }
// });
// // c1
// myPromise.then(function(success){
//         console.log(success);
//     },
//     function(error){
//         console.error(error);
//     }
// );
// // c2
// myPromise.then(function(success){
//     console.log(success);
// })
// .catch(function(error){
//     console.error(error);
// });






