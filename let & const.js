// let and const declarations are hoisted

//hoisting - access a varaible b even before it is intialized as shown in the below example
console.log(b); //undefined
let a = 10;
var b = 100;


// let hoisting

// console.log(x); //Error - Uncaught Reference error: cannot access x before intialization
let x = 10;
console.log(x); // 10 we can acess the variable x
var y = 100;

// even before a single line of code is executed we see the js has allocated memory to the variable x
// we have variable x with us in scope & y with us in scope 
// values for this x & y are undefined
// in case of 'var' the variable is in global space but in case of let the variable is in script space
// let & const are also allocated with the memory but they are stored in a different memory space than global
// we cannot access this let & const declarations before we have put in some value in them


//TEMPORAL DEAD ZONE
// Temporal dead zone is the time since when the let variable was hoisted and till it is intialized with some value  the time b/w that is known as temporal dead zone
console.log(m); // reference error
let m = 10;
var n = 100;

// whenever we try to access a variable inside a temporal dead zone it gives us reference error. 
//when the variables are in temporal dead zone we cannot acess them & they can only be accessed only a value is  intialized to them
// anything before line number 27 was the temporal dead zone for 'm'


//Reference Error
console.log(p); //Uncaught ReferenceError: p is not defined. this means when js engines tries to find value of p in the current scope it cannot able to find it
console.log(r); //undefined
console.log(q); // in case of let it throws ReferenceError. Uncaught Reference error: cannot access q before intialization & q is in a temporal dead zone for the time being
let q = 10;
var r = 100;


//Window Object - same as global object(in case of browsers the global object is window)
let c = 10;
console.log(c); // 10 we can acess the variable x
var d = 100;

 window.d // 100
 window.c // undefined because c is not stored in global space it is stored in a special place
 // at global level 'this' is equal to window
 this.d // 100
 this.c // undefined. cannot access let & const variables with 'this' object

// let is little more strict than var 
// we cannot redeclare a let variables

let z = 10;
let z =100; // syntax error: identifier 'z' has already been declared. 

// syntax error - no code will run the js will reject it upfront
// the js engine doesn't run the next line if it sees a syntax error

let t = 10;
var t = 100; // cannot use the same name in the same scope again

var r = 10;
var r = 100;



// CONST declarations

//very much similar to let but it is even more strict than let

// behaves same way in hositing like let

let s ;
const w = 1000;
s = 100; 
console.log(s) // 100. this is fine in case of let


let u = 10;
const e;
e = 100 
console.log(e)// SyntaxError:Missing initializer in const declaration 

//TypeError
let b = 10;
const f = 1000;
f = 100000 // TypeError: assignment to constant variable

//ReferenceError vs SyntaxError vs TypeError

// type error - when the type of a variable is not as expected
// syntax error - there is some problem with the syntax of the Code
// ReferenceError - when js engine tries to find a variable in the memory space and you cannot access it 
