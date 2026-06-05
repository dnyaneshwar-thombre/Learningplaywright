let arr=[1,2,3,4];
console.log(arr);

//Adding elements at last to an array
arr.push(5);
console.log(arr);

//Removing elements at last from an array
arr.pop();
console.log(arr);

let arr1=["apple","banana","cherry"];
arr1.push("date");
console.log(arr1);
arr1.pop();
console.log(arr1);

//Adding elements at the beginning of an array
arr.unshift(0);
console.log(arr);

//Removing elements at the beginning of an array
arr.shift();
console.log(arr);

arr1.unshift("bell");
console.log(arr1);
arr1.shift();
console.log(arr1);

//Adding elements at specific index
let num=[1,2,3,4,5,6];
num.splice(1,2); //remove 2 elements from index 1
console.log(num); 
num.splice(2,0,99); //add 99 at index 2
console.log(num);

//remove 2 elements from index 1 and add 10 and 20 at index 1
num.splice(1,2,10,20); 
console.log(num);
