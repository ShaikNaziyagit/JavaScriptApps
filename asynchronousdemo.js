console.log("First");
setTimeout (() => {
    console.log("second");
},2000);
setTimeout (() =>{
    console.log("Third");
},0);//even 0 as it is callback it is handled by libuvthreadpool to callbackqueue to callstack by(event loop) .
console.log("Fourth");
