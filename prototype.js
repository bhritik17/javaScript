/*

In JS, after creating objects, if we modify our class afterwards so we can also get same changes to our existed objects also
because classes are just as wrapper over the functions (JS is object linked to an object, the reason being is prototypes).

Prototypes, its a mechanism in JS by which one object can share properties to another object.


whenever we run our js code, js will make an function named Object and will create an unknown identity on its own
which we can access by doing Object.prototype and if we do Object.constructor we will get same Object object function.

Now whenever we make an object js will make an unknown identity, again we can access this entity by doing
objectName.Prototype , Now this entity will have all the member functions.
Now js will link our created object entity with the Object enitity.

now whenever we create an object using class and new keyword, our new keyword will establish a linking 
between our newly created object and that objectName.Prototype entity so it can share properties with newly 
created object.

Now how to access the member function through an object directly, how to access hiddenlink between 
the newly created object and our class/function's entity that has member function : 
objectName.__proto__   (will contain all member function)
objectName.__proto__.memberFunction,,, this is also known as dunder proto in js world

Object.Prototype = Will access unknown entity in which all memberfunctions are available
objectName.__proto__ = Will access the unknown identity so we can modify/add our memberfunction

Interesting fact, here Object.prototype is at the top level of prototype chain,
if we do Object.prototype.__proto__.someFunction = () = {};  // throws error - gives null because there is nothing, this is the end!!!

So basically in js, an object can inherit new created properties in an class after its creation this is what makes JS OOPS
different from other language,

this similar kind of stuff we can do in ruby also, there is an concept of monkey patching.

This whole concept is usefull to understand inheritance concept in OOPS

Now Extends keyword,
if we want a class to inherit other class properities we uses extends.
now our other class.prototype will point to main class.prototype




*/