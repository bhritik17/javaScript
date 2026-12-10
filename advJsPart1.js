/*
Create a Object in JavaScript and perform the following operations 
Add key-value pairs to the Object 
Check if a specific key exists 
Retrieve the value associated with a given key 
Iterate through all key-value pairs. 
*/

let mySelf ={};
mySelf.name = "Ritik";
mySelf.place = "Mohali";
mySelf.Organisation = "TaskUs";
console.log(Object.hasOwn(mySelf,"place"));
console.log(mySelf.place);
for(let i=0; i<Object.keys(mySelf).length; i++){
    console.log(Object.entries(mySelf)[i]);
}

/*

Create a Map in JavaScript and perform the following operations 
Add key-value pairs to the Map 
Check if a specific key exists 
Retrieve the value associated with a given key 
Iterate through all key-value pairs. 

Create a Map to store contact information (name, age, email, location)
and implement a function to retrieve contact details by name.

You are given an array of numbers named myArray. 
Create a function that takes any number of arguments 
and adds them to the existing array. Use the spread and rest operator.

Create an object car with properties brand, model, and a method displayDetails
that prints "Brand: [brand], Model: [model]". Test the method using this keyword.

Create two objects person1 and person2 with properties name and age. 
Create a function “introduce” that prints "Hello, I'm [name], and I'm [age] years old." 
Use the call method to make person2 introduce itself using the introduce function.

*/

/*

git add advJsPart1.js  
git commit -m "pending questions object-classes"
git push

*/


// pending questions object-classes

