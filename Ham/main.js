/*

1. Hàm?
    - Một khối mã
    - Làm 1 việc cụ thể

2. Loại hàm
    - Built-in
    - Tự định nghĩa

3. Tính chất
    - Không thực thi khi định nghĩa
    - Sẽ thực thi khi được gọi
    - Có thể nhận tham số
    - Có thể trả về 1 giá trị

4. Tạo hàm đầu tiên
*/

// function showDialog() {
//     alert( 'Hi. xin chào các bạn!');
// }

// showDialog();


// Tham số hàm
/*
1. Tham số?
    -Định nghĩa?
    -Kiểu dữ liệu?
    -Tính private?
    -1 tham số
    -Nhiều tham số
2. Truyền tham số
    -1 tham số
    -Nhiều tham số
3. Arguments?
    -Đối tượng arguments
    -Giới thiệu vòng for
*/

// function sum(){
//     for(var sum of arguments){

//     }
// }
// sum('a', 'b')


//Return trong hàm

// confirm('ahihi')

// function cong(a, b){
//     return a + b;
// }
// var result = cong(2, 8);
// console.log(result)


/*
    Các loại function

    1. Declaration(hàm đc gọi trước khi khai báo)
    2. Expression(hàm được gán vào 1 biến, không thể gọi trước khi khai báo)
    3. Arrow function(Cách viết ngắn gọn hơn, không có this riêng)
    4. Anonymous Function(Hàm không có tên, thường dùng làm tham số truyền vào hàm khác)
    5. IIFE(Hàm tự gọi ngay sau khi được định nghĩa)
    6. Callback(Hàm được truyền làm tham số cho một hàm khác)
    7. Async/Await Function(Hàm bất đồng bộ, xử lý Promise dễ hơn)
*/

// 1. Declaration
// function showMessage(){                  // cách khai báo hàm 
//     console.log('Declaration function');
// }

// * VD:
// function sum(a, b){
//     return a + b;
// }
// console.log(sum(5,6));


// 2. Expression
// var showMessage2 = function(){   // khai báo hàm
// }
// console.log('Expression function');


// *VD:
    // const sum = function(a,b){
    //     return a + b;
    // };
    // console.log(sum(4,5));


    // 3. Arrow function
    // VD:

    // const sum = (a,b) => a - b;
    // console.log(sum(5,5));


    // 4. Anonymous Function
    // VD:

    //bản chất: callback là 1 hàm (function). nó được gọi 

    // setTimeout(function(){
    //     console.log('Hello');
    // }, 1000);
    

    // 5. IIFE
    // VD:
    
    // (function() {
    //     console.log("This function runs immediately!");
    // })();

    // 6. Callback
    // VD:
    // function downloadFile(url, callback) {
    //     console.log(`Bắt đầu tải xuống từ ${url}...`);
    //     // Giả lập thời gian tải xuống bằng setTimeout
    //     setTimeout(function() {
    //         console.log(`Tải xuống từ ${url} hoàn tất.`);
    //         callback(); // Gọi hàm callback sau khi tải xuống xong
    //     }, 3000); // Giả lập mất 3 giây để tải xuống
    // }
    
    // function processFile() {
    //     console.log("Bắt đầu xử lý tệp tin...");
    //     // Thực hiện các thao tác xử lý tệp tin ở đây
    //     console.log("Xử lý tệp tin hoàn tất.");
    // }
    
    // // Sử dụng hàm downloadFile với hàm callback processFile
    // downloadFile("https://example.com/file.zip", processFile);


    // 7. Async/Await Function
    // VD:
    // async function fetchData() {
    //     let response = await fetch("https://jsonplaceholder.typicode.com/todos/1");
    //     let data = await response.json();
    //     console.log(data);
    // }
    
    // fetchData();
    


    // setTimeout(function(){
    //     myFunction("I love You !!!");
    // }, 3000);

    // function myFunction(value){
    //     document.getElementById("demo").innerHTML = value;
        
    // }



    function calculate(operator) {
            let num1 = Number(document.getElementById("num1").value);
            let num2 = Number(document.getElementById("num2").value);
            let result;

            switch (operator) {
                case '+':
                    result = num1 + num2;
                    console.log('+',typeof)
                    break;
                case '-':
                    result = num1 - num2;
                    break;
                case '*':
                    result = num1 * num2;
                    break;
                case '/':
                    result = num2 !== 0 ? num1 / num2 : "Không chia được cho 0";
                    break;
            }
            document.getElementById("result").innerText = result;
        }