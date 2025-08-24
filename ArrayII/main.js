/*
    Array methods:

        forEach()  // dùng để duyệt qua từng phần tử của mảng
        every()    // dùng để duyệt từng phần tử phải thõa mãi theo điều kiện nào đó
        some()     // chỉ cần 1 điều kiện trog mảng thỏa mãn đk là trả về đúng
        find()     // Tìm kiếm 1 phần tử trả về
        filter()   // Tìm kiếm tất cả phần tử trả về 
        map()      // Chỉnh sửa và thay đổi trong mảng
        reduce()   // Nhận giá trị duy nhất sau khi tính toán và xử lý trong 1 array

 */


var courses = [
    {
        id: 1,
        name: 'Javascript',
        coin: 200
    },
    {
        id: 2,
        name: 'HTML, CSS',
        coin: 0
    }, 
    {
        id: 3,
        name: 'Ruby',
        coin: 300
    }, 
    {
        id: 4,
        name: 'PHP',
        coin: 0
    }, 
    {
        id: 5,
        name: 'ReactJS',
        coin: 0
    },
];




    // courses.forEach(function(course, index){
    //     console.log(index, course)
    // })



    // var isFree = courses.every(function(course, index){
    //     console.log(index);
    //     return course.coin === 0;
    // })
    // console.log(isFree)
    
    
    // var isFree = courses.some(function(course, index){
    //     console.log(index)
    //     return course.coin === 0;
    // })
    // console.log(isFree);
    
        


    // var course = courses.find(function(course, index){
    //     console.log(index)
    //     return course.name === 'PHP';
    // });
    // console.log(course);
    


    // var listCourse = courses.filter(function(course, index){
    //     // console.log(index)
    //     return course.name === 'PHP' || course.coin  === 0;
    // })
    // console.log(listCourse)
    
   

    // var newCourse = courses.map(function(course, index, originArray){
    //     return {
    //         id: course.id,
    //         name: `Khóa học: ${course.name}`,
    //         coin: course.coin,
    //         coinText: `Gía: ${course.coin}`,
    //         index: index,
    //         originArray: originArray
    //     };
    // })
    // console.log(newCourse)

     

    
//     var totalCoin = courses.reduce(function(total, course){
//         return total + course.coin;
//     }, 0)
//     console.log(totalCoin);
// /////
//     var totalCoin = courses.reduce((a, b) =>
//         a + b.coin, 0)
//     console.log(totalCoin);




    
// var sports = [
//     {
//         name: 'Bơi lội',
//         gold: 11
//     },
//     {
//         name: 'Boxing',
//         gold: 3
//     },
//     {
//         name: 'Đạp xe',
//         gold: 4
//     },
//     {
//         name: 'Đấu kiếm',
//         gold: 5
//     },
// ]

// function getTotalGold(sports) {
//     var totalCoin = sports.reduce(function(a, b){
//        return a+b.gold
// }, 0)
//     return totalCoin
// }

// // Expected results:
// console.log(getTotalGold(sports)) // Output: 23




// Flat - "Làm phẳng" mảng từ Depth array - "Mảng sâu"

// var depthArray = [1, 2, [3, 4], 5, 6, [7, 8, 9]];

// var flatArray = depthArray.reduce(function(flatOutput, depthItem){
//     return flatOutput.concat(depthItem);
// }, [])

// console.log(flatArray);

 // Lấy ra các khóa học đưa vào 1 mảng mới

 var topics = [
    {
        topic: "Front-end",
        courses:[
            {
                id: 1,
                title: "Html, CSS"
            },
            {
                id: 2,
                title: "Javascipt"
            }
        ]
    },
    {
        topic: "Back-end",
        courses:[
            {
                id: 1,
                title: "PHP"
            },
            {
                id: 2,
                title: "NodeJS"
            }
        ]
    }

 ]

//  var newCourses = topics.reduce(function(courses, topic){
//     return courses.concat(topic.courses)
//  }, [])
//  console.log(newCourses)



// var watchList = [
//     {
//       "Title": "Inception",
//       "Year": "2010",
//       "Rated": "PG-13",
//       "Released": "16 Jul 2010",
//       "Runtime": "148 min",
//       "Genre": "Action, Adventure, Crime",
//       "Director": "Christopher Nolan",
//       "Writer": "Christopher Nolan",
//       "Actors": "Leonardo DiCaprio, Joseph Gordon-Levitt, Elliot Page, Tom Hardy",
//       "Plot": "A thief, who steals corporate secrets through use of dream-sharing technology, is given the inverse task of planting an idea into the mind of a CEO.",
//       "Language": "English, Japanese, French",
//       "Country": "USA, UK",
//       "imdbRating": "8.8",
//       "imdbVotes": "1,446,708",
//       "imdbID": "tt1375666",
//       "Type": "movie",
//     },
//     {
//       "Title": "Interstellar",
//       "Year": "2014",
//       "Rated": "PG-13",
//       "Released": "07 Nov 2014",
//       "Runtime": "169 min",
//       "Genre": "Adventure, Drama, Sci-Fi",
//       "Director": "Christopher Nolan",
//       "Writer": "Jonathan Nolan, Christopher Nolan",
//       "Actors": "Ellen Burstyn, Matthew McConaughey, Mackenzie Foy, John Lithgow",
//       "Plot": "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
//       "Language": "English",
//       "Country": "USA, UK",
//       "imdbRating": "8.6",
//       "imdbVotes": "910,366",
//       "imdbID": "tt0816692",
//       "Type": "movie",
//     },
//     {
//       "Title": "The Dark Knight",
//       "Year": "2008",
//       "Rated": "PG-13",
//       "Released": "18 Jul 2008",
//       "Runtime": "152 min",
//       "Genre": "Action, Adventure, Crime",
//       "Director": "Christopher Nolan",
//       "Writer": "Jonathan Nolan (screenplay), Christopher Nolan (screenplay), Christopher Nolan (story), David S. Goyer (story), Bob Kane (characters)",
//       "Actors": "Christian Bale, Heath Ledger, Aaron Eckhart, Michael Caine",
//       "Plot": "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, the caped crusader must come to terms with one of the greatest psychological tests of his ability to fight injustice.",
//       "Language": "English, Mandarin",
//       "Country": "USA, UK",
//       "imdbRating": "9.0",
//       "imdbVotes": "1,652,832",
//       "imdbID": "tt0468569",
//       "Type": "movie",
//     },
//     {
//       "Title": "Batman Begins",
//       "Year": "2005",
//       "Rated": "PG-13",
//       "Released": "15 Jun 2005",
//       "Runtime": "140 min",
//       "Genre": "Action, Adventure",
//       "Director": "Christopher Nolan",
//       "Writer": "Bob Kane (characters), David S. Goyer (story), Christopher Nolan (screenplay), David S. Goyer (screenplay)",
//       "Actors": "Christian Bale, Michael Caine, Liam Neeson, Katie Holmes",
//       "Plot": "After training with his mentor, Batman begins his fight to free crime-ridden Gotham City from the corruption that Scarecrow and the League of Shadows have cast upon it.",
//       "Language": "English, Urdu, Mandarin",
//       "Country": "USA, UK",
//       "imdbRating": "8.3",
//       "imdbVotes": "972,584",
//       "imdbID": "tt0372784",
//       "Type": "movie",
//     },
//     {
//       "Title": "Avatar",
//       "Year": "2009",
//       "Rated": "PG-13",
//       "Released": "18 Dec 2009",
//       "Runtime": "162 min",
//       "Genre": "Action, Adventure, Fantasy",
//       "Director": "James Cameron",
//       "Writer": "James Cameron",
//       "Actors": "Sam Worthington, Zoe Saldana, Sigourney Weaver, Stephen Lang",
//       "Plot": "A paraplegic marine dispatched to the moon Pandora on a unique mission becomes torn between following his orders and protecting the world he feels is his home.",
//       "Language": "English, Spanish",
//       "Country": "USA, UK",
//       "imdbRating": "7.9",
//       "imdbVotes": "876,575",
//       "imdbID": "tt0499549",
//       "Type": "movie",
//     }
//   ];
// function calculateRating(list) { 

//     var lists = list.filter(function (movie) { 
  
//       return movie.Director == "Christopher Nolan" 
  
//     }) 
  
//     var avgTotal = lists.reduce((a, b) => { 
  
//       return a + +b.imdbRating; 
  
//     }, 0) 
  
//     return avgTotal / (lists.length) 
//   }
  
//   console.log(calculateRating(watchList));


var numbers = [1, 2, 3, 4, 5]
var result =numbers.reduce((total, number) =>{
     return total  + number
}, 10)
console.log(result)