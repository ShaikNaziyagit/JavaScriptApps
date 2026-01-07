//async await logic
let movieRating = new Promise((resolve,reject) => {
    let rating = 4.5;
    if(rating > 4){
        resolve("Good movie");
    }
    else{
        resolve("Not a good movie");
    }
});
//how to call promise with async await
const movieResult = async() => {
    try{
        console.log(await movieRating);
    }
    catch(err){
        console.log(err);
    }

}
movieResult();