
const product = {name : "iphone", price : 100000};
console.log(product);  // gives object (Set of key value pairs)
// console.log(name);  // gives error
// console.log(price);  // gives error
const {name, price} = product; // object destructuring : unpack and create new variables
console.log(product);  // object remains same
console.log(name);  // new variable
console.log(price);  // new variable



