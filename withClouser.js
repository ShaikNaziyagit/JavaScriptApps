//with clouser
const cResult = ( () => {
    let counter = 0;
    return function () {
        counter++;
        return counter;
    }
})();//self invoking functions
console.log(cResult());
console.log(cResult());
console.log(cResult());

