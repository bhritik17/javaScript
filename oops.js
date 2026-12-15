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


