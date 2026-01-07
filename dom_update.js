//dom methods
document.getElementById("info").innerHTML="This is an autonomous college";
document.getElementById("01").style.color="red";
document.getElementById("info").classList.add("para");
document.getElementsByClassName("para")[0].style.color="blue";
document.getElementById("info").setAttribute("class","democlass");
//can add class by classlist.add also


//creating elements
let a = document.createElement("h2");
a.innerHTML="Training classes";
document.body.appendChild(a);