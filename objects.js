//objects in js
const movie_info = {
    title : "akhanda2",
    director : "boyapati",
    hero : "bala krishna",
    heroine : "samyukta"
};
//console.log(movie_info);

//accesing elements --> dot operator,[string form of key]
// console.log(movie_info.director);
// console.log(movie_info["hero"]);//accessor

//accesing all elements -->for in
// for (let x in movie_info){
//     console.log(x + " : " + movie_info[x]);
// }

//advanced methods (ES 6) 
//object.keys()
// console.log(Object.keys(movie_info));//gives array of keys 
// Object.keys(movie_info).forEach((val) => {
//     console.log(val);
// });

//object.values()
// console.log(Object.values(movie_info));//gives array of values
// Object.values(movie_info).forEach((val) => {console.log(val);});

//object.entries()
// console.log(Object.entries(movie_info));//gives as [[key , val]]
// Object.entries(movie_info).forEach((entry) => {
//     console.log(entry[0] +" : " + entry[1]);
// })


//for of + Object.entries(object)
// for (let [key,val] of Object.entries(movie_info)){
//     console.log(key,val);
// }

//nested object
// const myObj = {
//     name: "John",
//     age: 30,
//     cars: [
//       {name:"Ford", models:["Fiesta", "Focus", "Mustang"]},
//       {name:"BMW", models:["320", "X3", "X5"]},
//       {name:"Fiat", models:["500", "Panda"]}
//     ]
//   }

// for (let x of myObj.cars){
//     console.log(x.models[0]);
// }

//cart object
const cart_items = {
    products : [
        {pid : 1 ,pname : "drone", price : 10000},
        {pid : 2 ,pname : "voltas ac", price : 40000}
    ],
    shipping_address : {
        srt_name : "Ibrahim khan street",
        Area : "Tenali",
        pin_code : 522202
    },
    user_info : {
        u_id : 2005,
        u_name : "Naziya"
    }


};
console.log(cart_items.user_info.u_name);

//ease,assign