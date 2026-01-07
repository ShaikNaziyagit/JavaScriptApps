// 80-90
// 80-70
// 70-60
let avgMarks=66;
let grade;
if(avgMarks>90){
grade="A";
}
else if(avgMarks<=90 && avgMarks>80){
    grade="B";
}
else if(avgMarks<=80 && avgMarks>70){
    grade="C";
}
else if(avgMarks<=70 && avgMarks>60){
    grade="D";
}
else{
    console.log("Not eligible for grade");
}
console.log("grade:",grade);
