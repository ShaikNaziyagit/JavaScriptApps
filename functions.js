// //functions in js
// function showMessage(){
//     console.log("hi");
// }
// showMessage();
// //function with parameters[a,b are parameters][10,20 are arguments]
// function sumOfNumbers(a,b){
//     console.log(a+b);
// }
// sumOfNumbers(10,20);
// //return a value from function 
// function mulOfNumbers(a,b){
//     return a*b;
// }
// let x =mulOfNumbers(10,20);
// console.log(x);
// //ES 6 new functions(arrow functions)

// const arrowDemo = () => {
// console.log("arrow function demo");
// }
// arrowDemo();
// //arrow function with parameters
// const addNumbers = (num1,num2) => {
//     console.log(num1+num2);
// }
// addNumbers(20,30);
// // arrow function in a simple way
// const addNums1 = (num1,num2) => num1+num2;
// let ans=addNums1(10,20);
// console.log(ans);
// //with return
// const mulNums1 = (num1,num2) => {return num1*num2}
// let res=mulNums1(10,20);
// console.log(res);
// //without return
// const mulNums2 = (num1,num2) =>  num1*num2
// let res1=mulNums2(10,20);
// console.log(res1);


//rest parameters --> ...c
const printNum = (a,b,...c) => {
    console.log(a);
    console.log(b);
    console.log(...c);
}
printNum(10,30);
printNum(10,20,30,40,50);
//default parameters
const sumNumbers = (a=10,b=30) =>{
console.log(a+b);
}
sumNumbers(10,40);//no default values
sumNumbers();// a,b will be default values
sumNumbers(100);//b = default value

//default parameters should be assigned from right to left
