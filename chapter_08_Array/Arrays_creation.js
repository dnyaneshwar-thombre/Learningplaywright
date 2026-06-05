let fruits = [];
let fruits_fresh= ["apple","banana","cherry"];
console.log(fruits_fresh);
let arr=[10,20,30,40,50,60];
console.log(arr.length);
console.log(arr[0]);
console.log(arr[3]);
console.log(arr[6]);

//js array can hold any type of data
let mix=[1,'c',"hello", true, null, undefined];
console.log(mix);

// Array constructor
let scores= new Array(3);
let scores2 =new Array(1,2,3);

let num= new Array(10,20,30,40,50);
console.log(num);

let test=Array.of(10,20,30,40);
console.log(test);
console.log(test[0]);
console.log(test.length);

let char=Array.from("hello");
console.log(char);