//without clouser
let counter = 1;//global variable
const cResult = () => {
    let counter = 0;//local variable
    counter++;
    return counter;
}

console.log(cResult());
console.log(cResult());
console.log(cResult());

