//! -------- loop ------------- 
// for , while , do while , for in , for of , forEach

//for loop 

// for(initialization ; condition; increment/ decrement){
//     //code
// }

// let arr = [12, 44, 22, 44, 34]

// for (let i = 0; i < arr.length; i++) {
//     console.log(arr[i]);
// }

// while loop 

// let i = 0;
// while (i <= 5) {
//     console.log(i);
//     i++;
// }

//do  while loop 

// let i = 0;
// do {
//     console.log(arr[i]);
//     i++
// } while (i < arr.length)

// for in loop -->> array index print

// let arr = [12, 44, 22, 44, 34]

// for (let index in arr) {
//     console.log(index);
// }

// for of loop -->> array value print

// for (let value of arr) {
//     console.log(value);
// }

// forEach loop 

// let arr = [12, 44, 22, 44, 34]

// arr.forEach((value, index) => {
//     console.log(index + "-->>" + value);
// })



// ---------- function ----------------

// 1.) function decleration

// function sum() {
//     console.log('hello');
// }
// sum()

// function add(a, b, c) {
//     console.log(a + b + c);
// }
// add(10, 30, 30)


// 2.) function expression

// const expressFn = function (a, b) {
//     console.log(a + b);
// }
// expressFn(33,80)

// 3.) arrow function

// const arrowFn = () => {
//     console.log("hello");
// }
// arrowFn()

// 4.) IIFE(immediate invoke function expression)
// console.log("hello vishal");

// (function (a, b) {
//     console.log(a - b);
// })(2, 4)