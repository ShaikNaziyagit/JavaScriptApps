//promises chaining
const bookTicket = () => {
    return new Promise((resolve,reject) => {
        resolve("Ticket Booked" );
    });
};
const popcorn = (msg) => {
    return new Promise ((resolve,reject) => {
        resolve(msg+" Popcorn bought");
    });
};
const buyDrink = (msg) => {
    return new Promise ((resolve,reject) => {
        resolve(msg+" Cool-Drink bought");
    });
};
//linking all the promises
// bookTicket().then((result) => {
//     return popcorn(result)})
//     .then((result) => {
//         return buyDrink(result)})
//         .then((result) => {
//             console.log("movie???..."+result);
//         })
//         .catch((err) => {
//             console.log(err);
//         });


//using async await
async function movie (){
    
}
    