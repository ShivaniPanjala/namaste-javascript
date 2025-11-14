//what is an anonymous function?
//what are first class functions?
//function statement vs function expression vs function declaration


//function statement - write a function keyword and give a name it is function statemnet
function a() {
    console.log("a called")
}
a(); //a called

// Function expression - function acts like a value 
var b = function () {
    console.log("b called")
}
b(); // b called
// difference b/w function statement vs function expression is hoisting  


//What if i call the fun even before a is created similarly for b also
a(); // a called
b(); // type Error : b is not defined
function a() {
    console.log("a called")
}


var b = function () {
    console.log("b called")
}

// during the hoisting phase, memory creation phase a is created a memory and the a fun is assigned to a 
// but in case of function expression this b is treated as any other variable 
//it is assigned undefined intially unitl the js engine hits line no. 28  
// when js engine reaches lines no. 28 then only the value is assined to b
// untill then value of b is undefined so we cannot call b in line no. 22


// function declaration also known as function statement


// ANONYMOUS FUNCTIONS:
// Anonymous functions doesnot have their own identity or function without a name is called a anonymous function
function () {

} // uncaught SyntaxError: Function statement requires a function name 

// to create a Anonymous function like this will result out to be a syntax error 

// why syntax error?
// the Anonymous function looks like function statement but it has no name  
// but according to ecmascript specification a function statement should always have a name  
// so this is a invalid syntax 


// when we cannot create like this what is the use of it ?
// Anonymous functions are used in a place where functions are used as values but in function statement we cannot use the anonymous functions


//NAMED FUNCTION EXPRESSION:
var b = function XYZ() {
    console.log("b called")
}
b(); //b called
XYZ(); // ReferenceError: XYZ is not defined 

// XYZ is not created in the global scope, it is created in local scope 

// if u want to access the function xyz then
var b = function XYZ() {
    console.log(XYZ);
}
b(); // f XYZ() {
//          console.log(XYZ);
//      }



//Difference between parameters and arguments
 var z = function(param1, param2) { // here param1 and param2 identifiers are called parameters
    console.log(param1, param2);
 }
 z(4, 5); // here 4 and 5 are called arguments
  

// FIRST CLASS FUNCTIONS
// First-class functions, also known as FIRST CLASS CITIZENS or FIRST CLASS OBJECTS
// The ability to use functions as values is known as first class functions
// the ability of functions to be used as values and passed as arguments to other functions, returned from another functions, this ability is known as first class functions
var b = function (param1) {
    console.log(param1);
}
b(function () {}); // here we are passing a function as an argument to another function

// Functions can be returned from other functions
function outerFunction() {
    return function innerFunction() {
        console.log("Inner function called");
    }
}
var inner = outerFunction();
inner(); // Inner function called