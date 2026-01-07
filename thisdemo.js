//this keyword 
const empInfo = {
    Fname : "Naziya",
    Lname : "Shaik" ,
    FullName : function () {
        return this.Fname+" "+this.Lname;
    }
};
console.log(empInfo.FullName());
