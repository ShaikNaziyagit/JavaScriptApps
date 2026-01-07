// //loops in js
// //for loop
// // for(let i=1;i<=10;i++){
// //     console.log(i);
// // }
// //while loop
// // let i=1;
// // while(i<=10){
// //     console.log(i);
// //     i+=1;
// // }
// //do while
// let j=1
// do{
//     console.log(j);
//     j+=1;
// }while(j<=10);
// //new loops in ES6
// //for in ,for of-->(they are used to retreive data from iterables i.e:strings,arrays,objects)
// //for of --> values from arrays(directly)
// const p_names=["Real Me","Samsung","LG","Whirlpool","Oppo"];
// for(let x of p_names){
//     console.log(x);
// }
// for(let x in p_names){
//     console.log(p_names[x]);

// }
// const emp_info={
//     eid:"1001",
//     ename:"Rahul",
//     esalary:60000
// };
// for (let x in emp_info){
//     console.log(x+":"+emp_info[x]);
// }
//how to retrieve from string
let college="Vignan";
for (let x in college){
    console.log(x);
}
for (let x of college){
    console.log(x);
}