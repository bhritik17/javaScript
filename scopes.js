/*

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
execute code line by line, while executing if any error comes, execution will stops but before error everyline will execute.

Hybrid Languages, Uses both compilation and interpretation for the final excecution of code (java, javaScript, python etc..) 
Java runs in 2 phases, first compile if no issue, then convert into Bytecode, then another software (jvm), does interpretation and does
final execution.
Java code is platform independent, can run same code on linux, macOS, Windows because of JVM (java virtual machine)

In a nutshell,   compiler takes whole code if it is correct then execute but interpretor executes code line by line untill error comes up.


Now, JS Code runs in two phases: 
Phase 1: Compilation and Scope Resolution Phase
Phase 2: Interpretation or execution phase

// notes

*/

