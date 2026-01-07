//arrays in js 
//ways to create an array
// let pNames = ["Realme","LG","Samsung","vivo"];//literal syntax -->recommended
// let prices = new Array(50000,20000,10000,40000);//object syntax
//to get array values
// console.log(pNames[2]);
// for (let name of pNames){
//     console.log(name);
// }
// //using for each method -->call back function

// let names = pNames.forEach((val) => {
//     console.log(val);
// })

//two add elements
//push method , unshift method ,splice method
// pNames.push("One plus");
// for (let name of pNames){
//     console.log(name);
// }

// pNames.unshift("poco");
// for (let name of pNames){
//     console.log(name);
// }
// pNames.splice(2,0,"oppo","moto");//(index,no of elements to delete,elements to add)
// for (let name of pNames){
//     console.log(name);
// }


// //to delete --> pop method, shift  method,splice method,delete operator
// pNames.pop();
// for (let name of pNames){
//     console.log(name);
// }


// pNames.shift();
// for (let name of pNames){
//     console.log(name);
// }


// pNames.splice(2,1);
// for (let name of pNames){
//     console.log(name);
// }


//delete operator -->only value is removed but not memory
// delete pNames[3];
// for (let name of pNames){
//     console.log(name);
// }


//portion of array
//slice method
// console.log(pNames.slice(2,4));
// console.log(pNames.slice(-4,-2));


//to search
//indexOf , lastindexOf, findIndex,includes,findLastIndex

// console.log(pNames.indexOf("Samsung"));
// console.log(pNames.includes("Samsung"));//boolean

//sort
// console.log(pNames.sort());
//console.log(pNames.reverse());


//array advanced methods (ES 6)
//map,filter,reduce,some,every

//reduce
// let sum = prices.reduce((total,current) => {
//     return total+=current},0);
// console.log(sum);

//map
// let offerprices = prices.map((value) =>{ return value-=5000;});
// console.log(offerprices);

//to concat
// const pNames1=["moto","poco","oneplus"];
// console.log(pNames.concat(pNames1));

//spread operator
// let brands = [...pNames,...pNames1];
// console.log(brands);


//practice
//filter
let arr1 = [456,345,234,678,578];
let filter_arr = arr1.filter((val) => { return val>500;} );
console.log(filter_arr);

//some
let some_gt_500 = arr1.some((val) => {return val>500;});
console.log(some_gt_500);

//every
let every_gt_500 = arr1.every((val) => {return val>500;});
console.log(every_gt_500);

//flat ,flatmap-->(flat+map)
let nest_arr = [2,[3,[4,[5,[6]]]]];
console.log(nest_arr.flat(2));

//join,toString,toLocaleString
let c_arr = ['s','t','r','i','n','g'];
let st = c_arr.join(',');//s,t,r,i,n,g
let st1 = c_arr.join('');//string
let st2 = c_arr.toString();//s,t,r,i,n,g
let st3 = c_arr.toLocaleString();//s,t,r,i,n,g
console.log(st,st1,st2,st3);

//others --> fill,from,of,isArray