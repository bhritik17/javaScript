// Write a JavaScript function called factorial that calculates the 
// factorial of a non-negative integer using recursion. 
// Test the function with different inputs.


function factorial(x){
    if(x==0) return 1;
    return x*factorial(x-1);
}


console.log(factorial(0));
console.log(factorial(1));
console.log(factorial(2));
console.log(factorial(3));
console.log(factorial(4));
console.log(factorial(5));

