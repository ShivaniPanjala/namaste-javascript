// scope means where we can access specific variable or a function inside our code
//Two Aspects
// 1. What is the scope of variable 'b' ? i.e., where can i access this variable 'b'
// 2. is b inside the scope of function c? means can i access this 'b' inside function c

function a() {
    var b = 10;
    c();
    function c () {
        console.log(b);//10
    }
}

a();
console.log(b);// not defined


//scope is directly dependent on lexical environment
//Whenever the Global execution context is created a lexical environment is also created. 
// Lexical Environment is the local memory + lexical environment of its parent(Lexical parent)
// Lexical means In-hirerachy or In-Sequence
// In code terms 
// 'c Function' is Lexically inside 'a function'
// 'a function' is Lexically inside Global scope
// The Global scope's Lexical environment value is null

//Scope Chain - chain of all this Lexical environments and the parent references
//If the Js engine doesnot find the anything inside the local memory it goes one next level of the scope chain....
