//apply method
const stuInfo = {
    // sRoll : 1001,
    // sName : "Naziya",
    sDetails : function (mobile,branch){
        return this.sRoll+" "+this.sName+" "+mobile+" "+branch;
    }

}
const student = {
    sRoll : 1001,
    sName : "Naziya",
}
console.log(stuInfo.sDetails.apply(student,[123456,"CSE"]));