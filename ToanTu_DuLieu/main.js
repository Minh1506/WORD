/*
Giới thiệu một số hàm built-in

    1. Alert
    2. Console
    3. Confirm
    4. Prompt
    5. Set timeout
    6. Set interval
*/

// 1.Alert
// var fullName = 'DUC MINH'
// alert(fullName)

// 2.Set interval
// setInterval(function(){
// console.log('Day la log' + Math.random())
// }, 1000)

// 3.Confirm
// var fullName = 'DUC MINH'
// console.log(fullName)

// 4.Prompt
// prompt('DUC MINH')

// 5.Set timeout
// setTimeout(function(){
//    alert('thong bao')
// }, 1000)

// 6.Set interval
//  setInterval(function(){
//    console.log('Day la log' + Math.random())
// }, 1000)


/*
Giới thiệu về toán tử trong Javascript

    1. Toán tử số học
    2. Toán tử gán
    3. Toán tử so sánh
    4. Toán tử logic

*/

    // 1. Toán tử số học
    // var  a = 1*2
    // console.log(a)

    // 2. Toán tử gán
    // var fullName = 'BUI MINH';
    // = là tt gán

    // 3. Toán tử so sánh
    // var a = 1;
    // var b = 2;

    // if (a < b){
    //     alert('dung')
    // }

    // 4. Toán tử logic

    // var a = 1;
    // var b = 2;
    // if (a > 0 &&  b > 0){
    //     alert('a&b lớn hơn 0')
    // }


/**
*Boolean
 * */

// var a = 2;
// var b = 3;

// var isSuccess = a==b;
// console.log(isSuccess);

/**
 * If - else
 */

// var isSuccess = 1<2;

// if(isSuccess){
//     console.log('điều kien dung');
// }else{
//     console.log('điều kien sai');

// }


/**
 * toán tử logic
 * 1. && - And
 * 2. || - Or
 * 3. ! - Not
 */

// a = 1;
// b = 2;
// c = 3;

// if ( !(a < 0)){
//     console.log('Dieu kien dung!');
// }


/**
 * Kiểu dữ liệu trong Javascript
 

1. Dữ liệu nguyên thủy -Primitive Data

    - Number
    - String
    - Boolean
    - Undefined
    - Null
    - Symbol

2. Dữ liệu phức tạp - Complex Data

    - Function
    - Object
 */

// Number type
// var a = 1;
// var b = 2;
// var c = 1.5;

// console.log(typeof a)

// String type
// var fullName = 'Son Dang';
// console.log(typeof fullName)


// Boolean type

// var isSuccess = true;
// console.log(typeof isSuccess)

// Undefined type
// var age;
// console.log(typeof age)


// Null
// var isNull = null;
// console.log(typeof isNull)


// Symbol
// var id = Symbol('id');
// var id2 = Symbol('id');
// console.log(typeof id)

// Function
// var myFunction = function(){
//     alert('Hi.ahihi');
// }
// console.log(typeof myFunctions)


//  Object
// var myObject = {
//     name: 'Son Dang',
//     age: 18,
//     adress: 'Ha Noi'

    
// };

// var myArray = [
//     'Javascript',
//     'PHP',
//     'Ruby'
// ];



// TOAN TỬ SO SÁNH - P2

/**
 * ===
 * !==
 */

// var a = 1;
// var b = '1';
// console.log(a == b);


/*
0
''
null
undefined
NaN
false
*/

// var a = 1;
// var b = 2;

// var result = 'a' || '' || 'c' || 'd';

// console.log('result', result)

let a = 3;
 
console.log(typeof a)