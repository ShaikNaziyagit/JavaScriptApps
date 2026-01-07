let str = "Vignan Lara";//literal syntax
let str1 = new String("Vignan Uni");//object syntax
str1 = str1.toString();//converts object into stringliteral

console.log(str,str1)

//length
console.log(str.length);

//accessing characters
console.log(str[4]);
console.log(str.charAt(4));
console.log(str.at(-4));
console.log(str.charCodeAt(4));//gives ascii value

//concat
console.log(str.concat(str1));
console.log(str+str1);

//finding index
console.log(str.indexOf('a'));//first index
console.log(str.lastIndexOf('a'));//last index

//existence checking
console.log(str.includes('a'));//boolean
console.log(str.startsWith('vi'));
console.log(str.endsWith('ra'));

//extracting part
console.log(str.slice(2,5));
console.log(str.slice(-5,-2));
console.log(str.substring(3,6));//no negative indexing

//replacing 
console.log(str.replace('a','x'));
console.log(str.replaceAll('a','x'));

//case change
console.log(str.toLowerCase());
console.log(str1.toUpperCase());





