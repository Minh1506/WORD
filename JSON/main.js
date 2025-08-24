
/* JSON.stringify(Chuyển đổi object wall JSON in JavaScript) */
// const obj = {
//     "name": "Minh",
//     "age": 23
// };
// const jsontring = JSON.stringify(obj);
// console.log(jsontring);


/* JSON.parse(Chuyển đổi JSON wall object in JavaScript) */
const jsontring = '{"name": "Minh","age": 23}';
const obj = JSON.parse(jsontring);
console.log(obj.age);



