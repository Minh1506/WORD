// Object trong Javascript



// var emailKey = 'email';

// var myInfo = {
//     name: 'Duc Minh',
//     age: 22,
//     address: 'Vinh, Nghệ An',
//     [emailKey]: 'minhphui2002@gmail.com',
//     getName: function(){
//         return this.name;
//     },
//     getAge: function(){

//     }
// };
// console.log(myInfo);







// Object constructor
// function User(firtName, lastName, avatar){
//     this.firtName = firtName;
//     this.lastName = lastName;
//     this.avatar = avatar;

//     this.getName = function(){
//         return `${this.firtName} ${this.lastName}`
//     }
// }

// var author = new User('Bui', 'Duc', 'Avatar');
// var user = new User('Son', 'Dang', 'Avatar');

// author.title = 'ahihihihihihi';
// user.comment = 'abcdefghiklmnotkis';


// console.log(author.getName());
// console.log(user.getName());




/*

Object prototype - Basic




 */
// function User(firtName, lastName, avatar){
//         this.firtName = firtName;
//         this.lastName = lastName;
//         this.avatar = avatar;
    
//         this.getName = function(){
//             return `${this.firtName} ${this.lastName}`
//         }
//     }
// User.prototype.className = 'F8';
// User.prototype.getclassName = function(){
//     return this.className;
// }
// var author = new User('Bui', 'Duc', 'Avatar');
// var user = new User('Son', 'Dang', 'Avatar');

// console.log(author.className);
// console.log(user.getclassName());



// Đối tượng Date

// var date = new Date();

// var year = date.getFullYear();
// var month = date.getMonth() + 1;
// var day = date.getDate();

// console.log(`${day}/${month}/${year}`);


/*
Math object
cách dùng(console.log(Math.))
    -Math.PT //(sô PI 3.14)
    -Math.round() //(Làm tròn số thập phân thành số nguyên)  
    -Math.abs()  //(Gía trị tuyệt đối)
    -Math.ceil() //(Làm tròn trên cho số thập phân thành số nguyên)
    -Math.floor() //(Làm tròn dưới)
    -Math.random() //(Tạo số ngẫu nhiên)
    -Math.min() //(Trả về số nhỏ nhất trong dãy số)
    -Math.max() //
    

*/

// console.log(Math.floor(5.8));







    /* VD Key  and Value in Object*/
// Key(name, age, isStudent, hobbies, address)
//Value(Minh()String, 23(Number), false(Boolean), ['coding',gaming](Array), {city:'Vinh', Country:'Vietnam'}(Object))
let person = {
    name: 'Minh',
    age: 23,
    isStudent: false,
    hobbies: ['coding', 'Gaming'],
    address: {
        city: 'Vinh',
        country: 'Vietnam',
    },
    /* Methods in Object */
    infor: function() {
        return `Xin chào, tôi là ${this.name}, ${this.age} tuổi, đến từ ${this.address.city}.`;
    }  
};



/* Các thao tác với Object */
//1 Thêm, cập nhật các thuộc tính tronh Object
    // person.dog = 'cho';
    // person.name = 'Tuan';
//2 Xóa thuộc tính trong Object
    // delete person.name;
//3 Lấy danh sách keys và values
    // console.log(Object.keys(person));
    // console.log(Object.values(person));
    // console.log(Object.entries(person));

//4  Duyệt Object với for...in
    for(let key in person){
        console.log(`${key}: ${person[key]}`);
    }

console.log('Name:', person.name);
console.log('Age:', person.age);z
console.log('isStudent:', person.isStudent);
console.log('hobbies:',person.hobbies[0]);
console.log('address:',person.address.city);
console.log('infor:', person.infor());


