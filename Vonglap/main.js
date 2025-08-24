/*
VÒNG LẶP - Loop

1. for - Lặp với điều kiện đúng 
2. for/in - Lặp qua key của đối tượng
3. for/of - Lặp qua value của đối tượng
4.while - Lặp khi điều kiện đúng
5. do/while - Lặp ít nhất 1 lần, 
sau đó lặp khi điều kiện đúng
*/


// For loop

// for(var i =  1; i <= 10; i++){
//     console.log(i);
// }



// function getTotal(arr){
//     var tong = 0;
//     for(i =0; i<arr.length; i++){
//         tong = tong + arr[i];
//     }
//     return tong;
// }
// console.log(getTotal([1, 2, 3]));       // Output: 6
// console.log(getTotal([4, 5, -3]));      // Output: 6
// console.log(getTotal([4, 5, 3, 5]));    // Output: 17


// var myArray = [
//     'javascipt',
//     'PHP',
//     'Dart',
//     'Ruby',
//     'Python'
// ];

// var arrayLength = myArray.length;

// for(var i = 0; i<arrayLength; i++){
//     console.log(myArray[i]);
// }


// For/in loop

// var myInfo = {
//     name: 'BUI MINH',
//     age: 18,
//     address: 'Hong Linh'
// };

// for (var key in myInfo){
//     console.log(key);
// }


// var languages = [
//     'javascipt',
//     'PHP',
//     'Dart',
//     'Ruby',
//     'Python'
// ];


// for(var key in languages){
//     console.log(languages[key]);
// }


// function run(object){
//     var arr = [];
//     for(var key in object){
//         arr.push(`Thuộc tính ${key} có giá trị ${object[key]}`);
//     }
//     return arr;
// }
// console.log(run({name:'Nguyen Van A', age: 16}));


// For/of loop

// var myInfo =  {
//     name: 'bui minh',
//     age: 23
// };
    
// for(var value of Object.values(myInfo)){
//     console.log(value)
// }


// While loop

// var i = 0;

// while (i < 10 ){
//     i++;
//     console.log(i);
// }


// do/while loop
// var i = 0 ;
// do{
//     i++;
//     console.log(i);
// }while(i <10);


// Break & Continue in Loop

// for (var i = 0; i<10; i++){

//     if(i%2 !==0){
//         continue;
//     }
//     console.log(i);

//     // if (i >=5){
//     //     break;
//     // }

// }



// Vòng lặp lồng nhau - Nested loop

// var myArray = [
//     [1, 2],
//     [3, 4],
//     [5, 6],
// ];

// for (var i = 0; i < myArray.length; i++){
//     for(var j = 0;j < myArray[i].length; j++){
//         console.log(myArray[i][j]);
//     }
// }


/*
Đệ quy 
1. xác định điểm dừng
2. Logic handle => Tạo ra điểm dừng
 */


// function countDown(num){
//     if(num>0){
//         console.log(num);
//         return countDown (num - 1);
//     }
//     return num;
// }
// countDown(5);


// function giaiThua(num) {
//     if(num > 0) {
//         return num * giaiThua(num - 1);
//     }
//     return 1;
// }
// console.log(giaiThua(3));