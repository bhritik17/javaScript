/*

Call, Apply, Bind in JS

these three functions are very useful function helps us to manipulate the value pointed by this. keyword

Generally this keyword points to the call side when used inside normal functions, but in the case of arroow functions
its resolves lexically, now this is an default behaviour if we want to change this we use these three methods that is: call, apply, bind

if we want this to manually point an object then we use call method :
const obj = {
    firstName : "Ritik",
    greet : function (){
        console.log("Hey, My name is : ",this.firstName);
    }
}

const newObj = {firstName : "Raj"};

obj.greet();  // this will point to the same object

obj.greet.call(newObj);  // now this will point to the passed object
# if we do not pass any obj then this. will refers to global object, and our function expression expecting parameters
then we pass them comma separated : obj.greet.call(newObj, parameter1, parameter2)

Apply method, here apply works same as call the only difference is while passing parameters, we pass it as an array
just like this : obj.greet.apply(newObj, [parameter1, parameter2])

Bind method, here bind works same way will change the reference for this keyword but here it will return a function
without invoking it. 
const fun = obj.greet.bind(newObj); // returns the function in which this keyword will be referring to newObj
fun();

newObj.prototype = Object.create(existingObject.prototype);    : intresting method to create new object which will get linked to prototype of existing object,
so it can perform inheritance and can share properties.

If we are using inheritance (extends), and we are calling child constructor first so we also have to call parent constructor
by using super(value) so we can have all the properties of parent class also.




*/



