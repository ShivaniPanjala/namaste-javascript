//closures(most asked interview question) - a function bind together with its lexical environment 
// or  function along with its lexical scope forms a closure
    function x() {
        var a = 9;
        function y() {
            console.log(a);//9
        }
        y(); 
    }
    x();
//Inside y it forms a closure with the variable which were part of x lexical scope
// the function y was bind to the variables of x that means it forms a closure. It has access to its parent's lexical scope


// functions are the heart of javascript 
// we can pass functions as arguments to another function - this is not supported in other programming languages
    function x() {
        var a = 9;
        
        y(); 
    }
    x(function y() {
        console.log(a);//9
    });
// we can also return the functions
    function x() {
        var a = 9;
        function y() {
            console.log(a);//9
        }
        return y;  // here y is the whole function, when you say return y it returns whole function
    }
    x();// when you invoke this x it returns y and returns y to place where function was invoked

                or 
    function x() {
        var a = 9;
        return function y() {
            console.log(a);//9
        }
    }
    x(); 
     
            or 
    
    function x() {
        var a = 9;
        function y() {
            console.log(a);//9
        }
        return y; // when you return y it not only returns the function, it returns function along with its lexical scope
    }
    var z = x(); 
    console.log(z); // y() {
                    //     console.log(a);
                    // }
    z(); // 7
    
    
    // js is syncrhonous after running the line no. 53 x is gone, x is no longer in the call stack, x's execution context is no longer in the call stack, all the variables everything is gone,
    // what happens to y ?
    //z contains this function y
    // here we have returned a function , now it no longer resides inside x
    // so how will this behave in other lexical scope
    // z has a reference to function y
    // so how will this behave outside the scope
    // now we can use z outside the scope (x)
    // when we call function z() it will try to find out 'a', but a is not there in the global scope, x is not there after line no. 53
    // when we invoke z what will it print will it print undefined / null / other value
    // it prints 7 here comes closures
    // when the function is returned from another functions they still maintains their lexical scope, they remember where they are actually present, x is no longer there but still this y fun remembers its lexical scope

    function x() {
        var a = 9;
        function y() {
            console.log(a);
        }
        a = 100;
        return y; // returns reference of a
    }
    var z = x(); 
    console.log(z); 
    z(); //100
    

//accessing variables of one more level of parent from the depest function
    function z(){
        var b = 100;
        function x() {
            var a = 9;
            function y() {
                console.log(a, b); // accessing parents scope and also parent's parent scope
            }
           y();
        }
        x();
    }
    z();

// uses of clousers
// 1. module design pattern
// 2. currying
// 3. function like once
// 4. memoize
// 5. maintain state in  async world
// 6. setTimeout
// 7. Iterators
// and many more...

// disadvantages
// over consumption of memory in closures bcz evry time a closure is formed it consumes a lot of memory and those closed over variables are not garbage collected till the program expires 
// if not handled properly than it can also lead to memory leaks

// what is garbage collector and what does it do?
// garbage collector is a program in the browser or the js engine which freezes the unutilized memory 
// in pgrm lang like c c++ it is upto developers how we take memory, how we have access to the memory and how we allocate memory and how we deallocate memory is upto developers 
// but in high level programming like javascript most of the work is done with js engine 
// so there is a garbage collector in js, this garbage colllector whenever there is some unused variables gc takes it out of memory, freeze up the memory whenever this variables are no longer needed 

// how are closures and garbage collector related to each other ? what is the relation b/w garbage collector and closures ?
function a () {
let x = 10;
    return function b() {
        console.log(x);
    } // function b forms closure with the variable x
}
var y = a(); 
y();

// once the function a execution is completed the variable x should be garbage collected bcz it is no longer needed
// but when the variable is used by any inner function and it is returned
// if x is being reffered by any inner function and is just returned so that means it cannot freeup b
// y is a copy of b function, b has closure with x so we cannot be free up because we may some where use y so we cannot free the memory of x until we know that we no longer need it 

// if we form more closures it accumulates lot of memory and these variables are not garbage collected 
// but some of the modern browsers and js engines suppose v8 and chrome what they do is they basically have smart garbage collection mechanism where it some how finds these variables are un reachable they smartly collectes these garbage variabiles

// what does it mean smartly collects garbage variables 
function a () {
    let x = 10, z = 25;
        return function b() {
            console.log(x);
        } // function b forms closure with the variable x, z
    }
var y = a(); 
y();
//z is not being used so when b fun is returned, z is garbage collected smartly and x is not 
// though b fun forms a clouser with x and z 