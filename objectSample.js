let product = {
    name : "Vivo T4X",
    price : "15000"
}





// delete product.price;
// console.log(product);

// console.log(product.name);
// console.log(product.price);

// console.log(Object.keys(product));      fetch only properties
// console.log(Object.values(product));    fetch only values

// console.log(Object.entries(product));   fetch both properties as well as values 

// console.log(Object.entries(product).length);  object size

// Mutability - Immuntability

/* 

let x = 10;
x = 11;         // mechanism of updating variable is mutability - we can say, variable is mutuable

const x = 10;
x = 90;         // throws an error - we cannot modify - immutable

const variable needs initialisation 
const x;   // not allowed
const x = undefined;   // allowed

const prevent re-initilisation

Immuntability example : DB connection configuration, secret keys // once they are created generally we do not update them

// object stores in heap memory (pool of unstructured memory)
// object reference(&x556) stores in stack memory


// Object.freeze(objectName), Object.seal(objectName) : makes object fully immutable 

Object.seal : addition/deletion of new key-value pairs is not allowed but it allows to modify them
Object.freeze : it will make object fully immutable - unable to modify/add/delete existing key-value pairs

Object.isFrozen : return true/false, if object is frozen
Object.isSealed : return true/false, if object is Sealed

Object is frozen => object will be sealed for sure
Object is Sealed => Not necessary (object freeze)

Object.preventExtension: half of seal, only prevents addition but deletion is allowed, you will be able to modify

Object.defineProperty: we can freeze an individual key in an object
Object.defineProperty(productName, "keyName", {writable:false/true}) 

console.log(product.price);
Object.defineProperty(product, "price", {writable:true});
product.price = 20000;
console.log(product.price);
Object.defineProperty(product, "price", {writable:false});
product.price = 30000;
console.log(product.price);

console.log(product.price);
console.log(Object.entries(product));
Object.defineProperty(product, "price", {writable:true, configurable:true});
product.price = 20000;
delete product.price;
console.log(product.price);
console.log(Object.entries(product));
product.price = 30000;
console.log(product.price);



//




*/
