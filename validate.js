//validation logic
function validate(){
    //request data gathering logic
    let user_name = document.getElementById("usrname").value;
    let password = document.getElementById("pass").value;
    let regex = /[a-z][A-Z]/;//regular expression;
    //validation logic
    if(user_name == ""){
        alert("Please enter username.");
        return false;
    }
    if(password == ""){
        alert("please enter password.");
        return false;
    }
    if(password.length<8 || password.length>12){
        alert("password should be minimum 8 characters and maximum 12 characters");
        return false;
        
    }
    if(!regex.test(password)){
        alert("password should be combination of alpha(small letters,capital letters)");
        return false;
    }
    
    return true;



}