/*

Classes :
Classes are the blueprint on a set of real life entities.
Classes represent how man entity going to look like(properties they posses) and behave(actions we can perform on them)
Properties(features of entity) are also called data members in technical terms.
(Actions we can do the entity) is member functions.


Objects :
Using classes the final entity that we develop is called as objects.

Constructor : Every Class in JS has special member function called as constructor.
Whenever creating an object using a class, constructor that is member function will get automatically called.
Initially there will be always a constructor whenever creating a class which is called default constructor.
Afterwards we can change its implementation.

let constructor = 10;
console.log(constructor);      /// CRAZY THING : Constructor is not a keyword (Reserved word)

we can create object expression/ object literal independently without using class, but if we are
creating object using class, we have to use "new" keyword and whenever we do this constructor 
will be called automatically.

Working of new keyword : 4-Step Procedure
- It will create an absolutely plain and new object
- It will calls the constructor and will pass the newly created object inside this. keyword
but not as an parameter, hence this. keyword has access to the newly created object,
Now As constructor have this keyword and this keyword has access to the new object,
hence constructor can have reference to the object through this keyword, can use it inside it.
- new triggers - prototypes - will see 
- From the constructor, if object is manually returned then this manual returned object is stored
in the called variable, apart from the object if we return something else like varibale or anything
then in that case constructor will ignore it and and return the value inside this. keyword
NOTE: array is also an object

this. keyword : this. keyword is available to access inside a function, outside a function, and in classes as well
In most of the cases this. keyword refers to call side (call side can be an object, position or new keyword)
basically it refers to the enitity that is calling this. keyword.

Exception : In case of arrow function, this will not refer to the call site.
this. will resolve by lexical scoping

Encapsulation, due to security purpose we cannot allow anyone to access our
data members of our class and modify (we dont want to allocate random values to our data members) 
we can make our data members private, so they are only accessible inside our class 
and no one can modify them outside the class
Implementation to make data members private, using '#' before declaration

After making them private, if we want to access them or modify them,
we use getter-setter methods so no random value will be passed
in getter-setter function, we can write logic for updation.
we can use this method by creating manual function or by using get or set keyword.


class is just a wrapper over functions, it was introduced later on, class keyword is not primitive in relation to js.
Static variable are associated with class not with objects, no we can us that member function or data member outside the class also.
Builder and this. are two different objects, we use builder just for the reference to share values.
We use builder to improve our code and syntax, Same way we use nested class so we r not ended up making
any object that we don't need to create before validation.
In nested class, first we make builder object then we return builder object
and call to our main class constructor only after the validation of the builder object values
the main class object will get created.

In a nutshell, we use builder to so we dont have to create multiple variable we can pass multiple values at once to the builder.
About nested class, we use it so we are not ending up creating any object without validation.

This is the correct way to create classes and object, Always use this.

GRPC

making variable private in class so no once can access it and allocate random values.


Object Destructuring : Object is a set of key-value pairs, we separate variables individually.

const product = {name : "iphone", price : 100000};
console.log(product);  // gives object (Set of key value pairs)
// console.log(name);  // gives error
// console.log(price);  // gives error
const {name, price} = product; // object destructuring : unpack and create new variables
console.log(product);  // object remains same
console.log(name);  // new variable
console.log(price);  // new variable

also, its not mandatory to unpack all the variables

If we want to embedd the property of one object to another so we can use spread operator const newObj = {key:value, ...oldObj}
basically we are destructuring one object from one object into another using spread operator

Nested Destructuting:
const product = {productId : {productId1 : {productId2 : {productId3 : {nestedVariable : "nestedVariable"}}}}}
// console.log(nestedVariable); // gives error - variable is not created yet
const {productId : {productId1 : {productId2 : {productId3 : {nestedVariable}}}}} = product; // object destructuring
console.log(nestedVariable);

rest operator is same as spread operator : ...
rest is opposite to spread, spread unpacks while rest combines

Array Destructuring, based on sequencing or indexing  []










*/

class Product {

    name;
    price;
    category;
    description;
    rating;

    // constructor(){
    //     console.log("constructor testing");
    // }

    addToCart(){
        console.log("Product added to cart");
    }

    removeFromCart(){
        console.log("Product removed from cart");
    }

    displayProduct(){
        console.log("Product displayed");
    }

    buyProduct(){
        console.log("Product bought");
    }
}

let vivo = new Product();   // here Product(), By doing this - we are referring to the constructor


let obj = {
    x : 10,
    y : 5,
    // fn : () => {
    //     console.log(this.x, this.y);
    // }
        
}


