//promises logic
// const movieRating = new Promise((resolve,reject) => {
//     let rating = 3.5;
//     if(rating > 4){
//         resolve("Good Movie.");
//     }
//     else{
//         reject("Not a Good Movie.");
//     }
// });


//call Promises
movieRating.then((result) => {
    console.log(result);
}).catch((result) => {
    console.log(result);
})

