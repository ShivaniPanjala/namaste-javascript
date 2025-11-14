// block or compound statement - block is defined by {}
// what is the use of block?
    // block is used to combine multiple javascript statements into a group
    // ex:
    {
        var a =10;
        console.log(a);
    }
// why do we need to group all this statements together?
    // we need to group all this statements together so that we can use multiple statements in a place where js expects only one statement
        // i.e., we group multipile statements together in a block so that we can use it where js expects one statement
        // Example
        if(true) // syntax error
            // why it is a syntax error because the if expects a one statement 
            // one statement can be anything  like if(true) true
            // if want multiple statements we can do that only by grouping them together
            if(true) {
                var a =10;
                console.log(a);
            }

// BLOCK SCOPE
// what all functions and variables we can access in this block that is known as block scope
{
    var a = 10; // hoisted inside the global scope
    let b= 20; // inside the block scope
    const c = 30; // inside the block scope
} 
// let and const are block scoped means they are stored in a seperate memory space which is reserved for this block 
// we cannot access the let and const variables outside the block
    {
        var a = 10; 
        let b= 20; 
        const c = 30; 
        console.log(a); //10
        console.log(b); //20
        console.log(c); //30
    } 
    console.log(a); //10
    console.log(b); // Reference Error : b is not defined i.e., b is not in the global scope
    console.log(c);



// SHADOWING - we have a same named variable outside the block then the block variable shadows the outside variable

// In case of var
    var a = 100;
    {
        var a = 10; // here a is shadowing the global variable a
        let b= 20; 
        const c = 30; 
        console.log(a); //10, here 10 is coming from line no. 50 not from line no. 48 this is known as shadowing 
        console.log(b); //20
        console.log(c); //30
    } 
    console.log(a); // 10 line no. 50 is shadowed and modified the value of line no. 48 a, because they both(line no. 50 & line no. 48) are pointing to the same memory location


// In case of let
    let b = 100; // b has another scope i.e., in script scope
    {
        var a = 10; // global scope
        let b= 20; // here b is shadowing the outside block variable b, b has block scope
        const c = 30; 
        console.log(a); //10
        console.log(b); //20
        console.log(c); //30
    } 
    console.log(b); // 100

// In case of const
    const c = 100; // c has another scope i.e., in script scope
    {
        var a = 10; // global scope
        let b= 20; 
        const c = 30; // here c is shadowing the outside block variable c, c is in block scope
        console.log(a); //10
        console.log(b); //20
        console.log(c); //30
    } 
    console.log(c); // 100

// shadowing behaves in the same way for functions also
    var z = 100;
    function x(){
        var z = 20; 
        console.log(z); //20
    } 
    x();
    console.log(z); // 100

//ILLEGAL SHADOWING

    // cannot shadow let using var
        let a = 20;
        {
            var a = 20; // ReferenceError
        } 
        // if a variable is shadowing something it should not cross the boundary of its scope. 
        //In a particular scope let cannot be redeclared
        // here var should be within this block scope but here var is in global scope 


    //but this is not a illegal shadowing
        let a = 20;
        function x(){
            var a = 20;  // because a is in function scope
        } 

    // cannot shadow const using var
        const a = 20;
        {
            var a = 20; 
        } 

    // var can be shadowed using let
        var a = 20;
        {
            let a = 20; 
        } 


    // let can be shadowed using let
        let a = 20;
        {
            let a = 20; 
        } 
    
    // const can be shadowed using let
    const a = 20;
    {
        const a = 20; 
    } 

// block scope also follows the lexical scope

    const a = 10; // script scope
    {
        const a = 100; // block scope
        {
            const a = 200;  // block scope
            console.log(a); // 200
        } // each and every block has it lexical scope 
        console.log(a); // 100
    } 
    console.log(a) // 20



    const a = 10; // script scope
    {
        const a = 100; // block scope
        {
            console.log(a); // 100
        } 
    } 
