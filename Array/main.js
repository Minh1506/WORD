/* 
Mảng trong Javascript - Array

1. Tạo mảng
    - Cách tạo
    - Sử dụng cách nào? Tại sao?
    - Kiểm tra data type?
    console.log(Array.isArray(languages))

2. Truy xuất mảng 
    - Độ dài mảng
    - Lấy phần tử theo index
    console.log(languages[1])
*/
var languages = [
    'Javascript',
    'PHP',
    'Ruby',
];
console.log(languages.join())


/* 
LÀM VIỆC VỚI ARRAY

1. To string
// console.log(languages.toString())//chuyển mảng thành chuỗi

2. Join
console.log(languages.join(', '))

3. Pop
// console.log(languages.pop())//xóa phần từ cuối cùng của mảng và trả về mảng đã xóa

4. Push
// console.log(languages.push('Dart'))//thêm phần tử cuối cùng trong mảng

5. Shift
// console.log(languages.shift())//xóa phần từ đầu tiên của mảng và trả về mảng đã xóa

6. Unshift
// console.log(languages.unshift('Dart'))//thêm phần tử đầu tiên trong mảng

7. Splicing
// languages.splice(1, 2, 'Dart', 'Java')//Xóa phần từ từ điểm xuất phát đển điểm kết thúc và thêm phần tủ vào mảng nếu muốn

8. Concat
// var languages2 = [
//     'ahihi',
//     'ahaha', // nối mảng lại với nhau dùng concat vào console.log(languages.concat(languages2))
//     'ahoho',
// ];

9. Slicing


*/

// console.log(languages.slice(1, 2))

