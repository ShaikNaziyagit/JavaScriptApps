//event logic
let button_1 = document.getElementById("demo");
let button_2 = document.getElementById("demo2");
let header = document.getElementById("h21");
let input1 = document.getElementById("user_name");
let para1 = document.getElementById("p1");
function hi_function(){
    alert("hi");
}
function hello_function(){
    alert("hello");
}
const mouse_hover = () =>{
    header.style.color = "blue";
}
const mouse_out = () =>{
    header.style.color = "red";
}
const change_para = () =>{
let txt = input1.value;
//para1.innerText = txt; -->works
para1.textContent = txt;
}

button_1.addEventListener("click",hi_function);
button_2.addEventListener("click",hello_function);
header.addEventListener("mouseover",mouse_hover);
header.addEventListener("mouseout",mouse_out);
input1.addEventListener("change",change_para);

