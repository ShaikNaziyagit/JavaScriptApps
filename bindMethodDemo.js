//bind method
const movieInfo = {
    mDetails : function (){
        return this.hero+" "+this.heroine;
    }
};
const characters = {
    hero : "Prabhas",
    heroine : "Thamanna"
};
let result = movieInfo.mDetails.bind(characters);
console.log(result());