//!-------------- Array methods ------------------

// push , pop , shift , unshift , slice , splice , includes , join , reverse , find , some , every , map , filter , reduce , cancat 

//! ----------- push -----------

// let arr = [23, 55, 50, 55, 33, 35, 66]
// console.log(arr);

// arr.push(99)
// console.log(arr);

//! ----------- pop -----------
// arr.pop()
// console.log(arr);
//! ----------- shift -----------
// arr.shift()
// console.log(arr);
//! ----------- unshift -----------
// arr.unshift(89)
// console.log(arr);
//! ----------- concat -----------
// let arr1 = [23, 55, 50, 55, 33, 35, 66]
// let arr2 = [55, 345, 35, 3445]
// let arr3 = [null, undefined, true, false, "vishal"]

// let addArr = arr2.concat(arr1, arr3);
// console.log(addArr);

//! ----------- slice -----------
// let arr = [23, 55, 50, 55, 33, 35, 66]
//    0    1   2   3   4  5   6

// let newArr = arr.slice(2,4)
// let newArr = arr.slice(2,5)
// let newArr = arr.slice(3)
// console.log(newArr);

// start index -->> includes 
// end index --->> not includes

// does not change original array , return a new array 

//! ----------- splice -----------
// let arr = [23, 55, 50, 55, 33, 35, 66]
//    0    1   2   3   4  5   6

// let returnArr = arr.splice(3,3)
// let returnArr = arr.splice(4)
// let returnArr = arr.splice(4, 0)
// console.log(returnArr);

//! ----------- includes -----------
// let arr = [23, 55, 50, 55, 33, 35, 66]

// let isExist = arr.includes(55)
// console.log(isExist);


// let products = ["Tv", "Fan","Ac"]
// let newitemAdd = "Ac"
// if(!products.includes(newitemAdd)){
//     products.push(newitemAdd)
//     console.log("item Added");
// }else{
//     console.log("item already exist")
// }

//! ----------- reverse -----------
// let arr = [23, 55, 50, 55, 33, 35, 66]
// console.log(arr);

// let reverseArr = arr.reverse()
// console.log(reverseArr);

// for(let i= arr.length-1; i>=0; i--){
//     console.log(arr[i]);   
// }


//! ----------- find -----------
// let arr = [23, 55, 50, 55, 33, 35, 66]

// let findArr = arr.find((item)=> {
//     return item > 30
// })
// console.log(findArr);


//! ----------- sort -----------
// let arr = [23, 55, 50, 55, 33, 35, 66]
// arr.sort((a,b)=>b-a)
// console.log(arr);

//! ----------map ----------------------

// let arr = [23,55,36,56,89,66]
// let returnValue = arr.map((item)=>{
//      if(item % 2 == 0){
//           return item
//      }
// })
// console.log(returnValue);

//! ----------filter ----------------------

// let arr = [23,55,36,56,89,66]
// let returnValue = arr.filter((item)=>{
//      if(item % 2 == 0){
//           return item
//      }
// })
// console.log(returnValue);


//! ----------reduce ----------------------

// let arr = [23, 55, 36, 56, 89, 66]

// let result = arr.reduce((acc ,curentValue)=>{
//      return acc + curentValue
// },0)
// console.log(result);

// acc  , curentValue
//     0       23
//     23      55
//     78      36
//     114     56
//     170     89
//     259     66
//     325


//! ----------some ----------------------

// let arr = [23, 55, 36, 56, 89, 66]

// let result = arr.some((item)=>{
//       return item > 30
// })
// console.log(result);


//! ----------every ----------------------

// let arr = [23, 55, 36, 56, 89, 66]

// let result = arr.every((item)=>{
//       return item > 30
// })
// console.log(result);


//! --------------- string methods ----------------

// includes , slice , split , replace  , toUppercase , toLowercase, trim

// let str = "Hello, my name is vishal singh"

// console.log(str.toUpperCase());
// console.log(str.toLowerCase());
// console.log(str.slice(3,5));

// let splitStr  = str.split(",")
// console.log(splitStr);

// let str2 = "  hello vishal  "
// console.log(str2.length);

// let trimString = str2.trim()
// console.log(trimString.length);

// let str = "Hello, my name is vishal singh vishal"

// let replaceStr = str.replaceAll("vishal" , "rajesh")
// console.log(replaceStr);

// let date = "10-12-2026" // -->> 10/12/2026
// let newDate = date.replaceAll("-", "/")
// console.log(newDate);


//! ---- object-------- 

// let obj = {
//      firstName:"vishal",
//      lastName:"singh",
//      age:44,
//      address:'jaipur'
// }

// console.log(obj["firstName"]);
// console.log(obj.age);

// let keys = Object.keys(obj)
// console.log(keys);

// let value = Object.values(obj)
// console.log(value);


//!------------- date object-------------------

// let crrentDate = new Date()
// console.log(crrentDate.getFullYear());
// console.log(crrentDate.getDay());
// console.log(crrentDate.getHours());
// console.log(crrentDate.toLocaleDateString());

