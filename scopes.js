/*


//

JS PILLARS :

Scopes and Closure
Coercion and types
Object & Classes
Async Programming


Scopes: related to vision / enhances
In JS, we use the concept of scopes to figure out where the function or variable is accessible / visible
It determines the accessbility of function/ variable so we can use it

Scoping mechanism : compilation and interpretation

Most language divided into two categories: 
- Compiled language  : c, c++ etc..    to run these program we use software that is compiler
- Interpreted language

Compiler takes whole code, analyzes it for errors, if there are no errors then it will convert the code into executeable binary 
but if there is any single error,  it will not convert any of the code into executable binary.

Interpreted Language, Pure interpreted language (bash~terminal language), it executes our code directly without analyzing whole code, 
execute code line by line, while executing if any error comes, execution will stops but before that error everyline will execute.

Hybrid Languages, Uses both compilation and interpretation for the final excecution of code (java, javaScript, python etc..) 
Java runs in 2 phases, first compile if no issue, then convert into Bytecode, then another software (jvm), does interpretation and does
final execution.
Java code is platform independent, can run same code on linux, macOS, Windows because of JVM (java virtual machine)

In a nutshell,   compiler takes whole code if it is correct then execute but interpretor executes code line by line untill error comes up.


Now, JS Code runs in two phases: 
Phase 1: Compilation and Scope Resolution Phase
Phase 2: Interpretation or execution phase

Scope Resolution : allocating scope to individual variable/ function
Types Of Scopes in JS : Global Scope, Function Scope, Block Scope

Global Scope : As name suggests, variable will be accessible from anywhere/throughout in the program.
let x  = 10;

(function(){
    console.log(x);
}())                          
/////// here x is global scope variable, able to access variable inside function 

function scope : declaring variable inside function, accesible only inside function
block scope : declaring inside block, if, {} .... only accessible inside block

Module Scope ( will do later while studying NodeJs)

Scope of the variable also depends on how it is initialised/ declared (var, let, const)

var helps us to declare function scoped & global scoped variable
let and const helps us to declare block scoped variable

var nothing = 10;
{var nothing = 5};
console.log(nothing);     // var is cool guy! 

javaScript does scope resolution using lexical scoping mechanism
Lexical Scoping : scope of the variable is decided during compile time
In JS, scope is decided during compile time (phase 1) 
and values are allocated to the variable while interpretation (phase 2)
As javaScript runs in two phases.

var : cannot declare function or block scope.

function scope vs block scope, In function scope, we can declare variable anywhere in the function it will be accessible.
(function(){
    console.log(x);
    var x = 5;
}())


Autoglobals, if a variable is informally declared (without let, const, var) then js will automatically allot global scope to this variable.

(function(){
    x = "Something";   // this is global scope variable
}())

console.log(x);

function test (){
    x = "Something";   // this is global scope variable
}

console.log(x);
test();

// important concept, this will throw error because x is consider as rhs (informally declared) which means value will not allot to it 
at the time of interpretation unless we call function manually, if we call it afterwards value gets assigned then it will work : 

function test (){
    x = "Something";   // this is global scope variable
}

test();
console.log(x);


"use strict"   : stops formation of autoglobal/ sloppy mode


from the scope perspective, both let and const works same way
let and const inside a function scope will have a block scope

Temporal Dead Zone : Area where we cannot access variable (before declaration for block scoped variable) // TDZ

Hoisting : consequence of scoping mechanism as js executes code in two phases, looks like js already know about variable before declaration
but its not, before execution phase while alloting the scopes to variable js knows it, this stuff termed as hoisting, this word is not
offical word present in official documentation.  ex. using them before it is declared (var)

Function Expression :
let myFun = function fun(){
    // ....
} 
myFun();          
Here we are creating a function but first valid token is not a function keyword hence we called this type 
instruction as function expression

// notes

*/





















