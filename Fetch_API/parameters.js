/*  Query Parameters */
const userId = 1;
fetch(`https://jsonplaceholder.typicode.com/users?id=${userId}`)
    .then(response => response.json())
    .then(data => console.log(data));

/*  Path Parameters */

// const userId = 1;
fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
    .then(response => response.json())
    .then(data => console.log(data));


// Body (Request Payload)
// Body là dữ liệu được gửi trong request, thường dùng với POST, PUT và DELETE.