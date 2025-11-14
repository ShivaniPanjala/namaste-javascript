 function x() {
    var  i = 100;
    setTimeout(function() {
        console.log(i);
    }, 3000); // prints the value of i after 3 seconds
    console.log('shivani');
 }
 x();

 // output: first prints shivani than after 3 seconds it prints the value of i i.e., 100
 // javascript waits for none
 // function() {
//     console.log(i);
// } this function forms a clouser, so this function remembers the reference to i 
// what does this setTimeout do is it takes this call back function and stores it into some place and attaches timer to it, and the javascript proceeds it doesnot wait for anything it just goes to another line and prints 
// once the timer expires it takes that function puts it again to the call stack and runs it 


// problem : to print in the console 1, 2, 3, 4, 5 after each and every second. 1 after 1second, 2 after 2 seconds, 3 after 3 seconds,.. till 5
function x() {
    for (var i =1; i<=5; i++) {
        setTimeout(function () {
            console.log(i);
        }, i * 1000);
    }
    console.log('set time out');
}
x();
//output:
//set time out
// 6 
// 6
// 6
// 6 
// 6 

// printed in the correct order but the output is not correct 
// this is working in this way because of the closures
// closure is nothing but function along with its lexical scope 
// even when a function is taken out from its original scope and executed in other scope still it remembers its lexical environment 
// when this settimeout takes this function and stores it somewhere and attaches the timer so the function remembers the reference to i not the value of i 
// when the loop runs for the first time makes the copy of this function attaches the timer and also remembers the refernce of i
// similarly this 5 copy this function all of them are pointing to same reference of i 
// all 5 are ponting to same reference of i bacause the environment for all of these functions are same
// 1.  all of this setTimeout call back functions they are refernce to i it referes to the same memory location  
// 2. js doesn't wait for anything it will run the loop again and again setTimeout will store that all these 5 functions and js will move on it doesn't wait for that timer to expire 
// when the timer expires it is too late and the value of i bcz of the loop was constantly running so the i value became 6 
// and when the call back function runs by that time the value of i is 6 
 // that is why it is printing 6 bcz all of this 5 call back functions are spotting to same memory location 

 // fix for above isuse use let i instead of var i
 function x() {
    for (let i =1; i<=5; i++) {
        setTimeout(function () {
            console.log(i);
        }, i * 1000);
    }
    console.log('set time out');
}
x();

// let has the block scope 
// whenever the loop runs this i is a new variable all together 
// each time setTimeout is run this call back function has a new copy of i value with it 
// bcz this let variables are block scoped so and each and every time this setTimeout callback function is called this function forms a closure with the new variable itself
// this copy of i in each iteration is new 
// each and every time this function is called it is referning to different memory location which is their seperate copy of i which is in their scope 

// output: 
// shivani
// 1
// 2
// 3
// 4
// 5



// don't use let only use var then we can write as shown below
function x() {
    for (var i =1; i<=5; i++) {
        function close(x) {
            setTimeout(function () {
                console.log(x);
            }, x * 1000);  
        }
        close(i); // every time you call this close function with this i it creates a new copy of i for itself 
    }
    console.log('set time out');
}
x();



