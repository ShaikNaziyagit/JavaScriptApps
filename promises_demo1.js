const bubbleGame = new Promise((resolve,reject) => {
    let a = Math.floor (Math.random()*10)+1;
    if(a > 5){
        resolve("High Score "+ a);
    }
    else{
        reject("Low Score " + a);
    }

});
bubbleGame.then((result) => {
    console.log(result);
}).catch((result) => {
    console.log(result);
})