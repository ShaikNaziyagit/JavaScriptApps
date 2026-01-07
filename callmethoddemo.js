//call method
const productInfo = {
    // pId : 1001,
    // pName : "realme",
    pDetails : function (rating,price) {
        return this.pId+" "+this.pName+" "+rating+" "+price;
    }
};
const product = {
    pId : 1001,
    pName : "realme"
};

//binding product with productInfo(uses call method)
//object.function.call(object to be passed)
console.log(productInfo.pDetails.call(product,4,30000));//order matters

