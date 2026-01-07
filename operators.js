//operators in js



//arithmetic operators(+,-,*,/,%)
let a=10;
let b=20;
console.log("Addition",a+b);
console.log("Subtraction",a-b);
console.log("Multiplication",a*b);
console.log("Division",a/b);
console.log("Remainder(Modulo)",a%b);
//tricky
console.log(a+b+"hi");//30hi
console.log("hi"+a+b);//hi1020
console.log("20"-"10");
console.log("20"*"10");
console.log("20"/"2");
console.log("20"/2);
console.log(30/"hi");
//comparision(==,!=,===,!==,<,<=,>,>=)
let c=20;//literal syntax
console.log(b==c);
console.log(b===c);
let d=new Number(20);//object syntax
console.log(b==d);
console.log(b===d);
//logical operators(&&,||,!)
let age=18;
let local=true;
let vote;
if(age>=18 && local ){
    vote=true;
    console.log("Please cast your vote");
}
if(!vote){
    console.log("Please check  your vote eligibility");
}
//bitwise(&,|,~,>>,<<):
console.log("5&3:",5&3);
console.log("5|3:",5|3);
console.log("5<<2:",5<<2);
//ternary operator(cond?true:false)
let today="monday";
let holiday=today=="sunday"?true:false;
console.log(today+",so holiday=",holiday);
//assignment (+=,=,-=,>>=)
let r=2;
r<<=2;
 console.log("<<=2:",r);






