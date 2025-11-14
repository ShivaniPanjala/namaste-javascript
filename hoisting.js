// hoisting- access a variable even before it is intialized, the memory is allocated to the variables & functions even before a single line of code is executed  

console.log(x); //in Memory Creation phase for 'x' memory is assigned but value is stored as undefined

console.log(getName); //prints the whole function

console.log(getName2); //here it prints undefined as getName2 is a variable which stores the value returned by arrow function.

console.log(getName3); //here it prints undefined

var x=7;

function getName() {
    console.log("Function");
}

var getName2 = () => {
    console.log("Arrow function");
}

var getName3 = function() {
    console.log("another way of function declaration");
}
