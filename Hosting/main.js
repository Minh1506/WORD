
/* Hoisting variable */

// x = 5; // Assign 5 to x
// elem = document.getElementById("demo").innerHTML = x;// Display x in the element
// var x; // Declare x

console.log(a); // undefined
var a = 10;

console.log(b); // ReferenceError: Cannot access 'b' before initialization
let b = 20;



/* Hoisting function */
// sayHello(); // ✅ Chạy bình thường
// function sayHello() {
//     console.log("Hello, world!");
// }

// sayHi(); // ❌ Lỗi vì chỉ có biến được hoisted, không phải hàm
// var sayHi = function() {
//     console.log("Hi, world!");
// };


