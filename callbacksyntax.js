//callback func as anonymous func
// let prices = [20000,30000,50000,40000];
// let new_prices = prices.map((val) =>{
//     return val-5000;
// });
// console.log(new_prices);

//callback func with name
function sample () {
    console.log("Hi");
}
function demo (callback) {
    return callback;
}
demo(sample());//parenthesis required as we are calling it
