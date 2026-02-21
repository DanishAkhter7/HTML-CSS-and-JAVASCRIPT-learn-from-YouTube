// Function:

//Syntax:
/* 1. Function FunctionName(Pr1, Pr2){

}
2. Function FunctionName(){
    
} */

/* 1. function info (){
    console.log("Danish Akhter to learn J.S")
};
info(); */

 /*function info (msg){
    console.log(msg)
};
info("Danish Akhter to learn J.S in Youtube Channel"); */

// Sum of two number
 /*function sum(x,y) {
    console.log(x+y)
}
sum(40,30); */

//Sum of two nuber with return
/*function sum(x,y) {
    s = x+y;
    return s;
}
let val = sum(40,50);
console.log("Sum of two Number is: ",val); */

// Arrow Function : Compact way of Function smallest function or in arrow function store in varaiable also arrow sumbol
/* const arrowMulti = (x,y) => {
    console.log(x*y)
};
arrowMulti(5,10); */

/* const arrowSum = (a,b) =>{
    sum = a+b;
    return sum;
};
console.log("Sum of two Number is: ",arrowSum(5,8)); */

//Array methods
//1. ForEach method: when we perform a work for every element of array then we used, or it check every index of array. it is aloop type method but its parameter in use and other function argument. 
// let array = [1,2,3,4,5,7,9];
/*array.forEach(function printVal(val){
    console.log(val);
}); */
//Same Arrow function use
/* array.forEach((val)=>{
    console.log(val); 
});  */

//   let array = ["Sindh","Balochistan","KPK","Punjab","karachi"]
/* array.forEach((val)=>{
    console.log(val.toUpperCase());
}); */
//Same
 /*array.forEach(function infoUpper(val){
    console.log(val.toUpperCase())
}); */

// Print the given number of square using forEach loop
//let nums = [1,2,5,8,6,7,3]
/* nums.forEach((num) =>{
    console.log(num*num);
}); */
 
  //3. Filter: create a new array of element that give true for a condition/filter.
  //example: print all even elements 
   /*let nums = [1,2,3,4,5,6,7]
   let evenNum = nums.filter((val)=>{
    return val % 2  === 0; 
   });
   console.log(nums);
   console.log(evenNum); */

   //DSA CONCEPT:
//    1. ARRAY, 2. STACK, QUEUE, LINKLIST
// 1.ARRAY
/*let arr = ["Danish",20,"BS(SE)",3142820350]
arr.push("FN: Danish Akhter")
arr.push(506)
arr.pop()
arr.pop()
console.log(arr) */

/*Apply Searching in Array
✅ 1) SEARCHING (Kisi element ko dhundhna)
✔ Real Life Example

Tumhari class me 30 students hain.
Tum “Ali” ko dhoond rahe ho → tum ek ek student check karoge.

Ye hi SEARCHING hoti hai.
✔ Array me kya hota hai?
Hum ek ek index check karte hain:*/
// Search 20
/*let arr = [5,10,20,40]
let target = 20;
for(let i = 0; i<arr.length; i++){
    if(arr[i] === target){
        console.log("Found at Index",i)
    }
} */

/*✅ 2) INSERTING (Naya data add karna)
✔ End me add karna */
/*let arr = [5,10,20,40]
arr.push(45)
console.log(arr)*/

// ✔ Start me add karna
/*let arr = [5,10,20,40]
arr.unshift(2)
console.log(arr) */

// Beech me add karna
/*let arr = [5,10,20,40]
arr.splice(2,0,15)
console.log(arr) */  

/*✅ 3) SORTING (Chhote se bada arrange karna)
1.Assending */
/*let arr = [40, 10, 5, 30]
arr.sort((a,b) => a-b)
console.log(arr) */

/*arr.sort((a, b) => a - b); ka matlab:

Ye function numbers ko compare karta hai:

- Agar a - b < 0 → a pehle aayega  
- Agar a - b > 0 → b pehle aayega  
- Agar a - b === 0 → same hain, order change nahi hoga */


// 2. descending
/*let arr = [5,10,15,20,30,40]
arr.sort((a,b) => b-a)
console.log(arr) */ 

/*✅ 4) DELETING (Data remove karna)
✔ End delete  */
/*let arr = [5,10,15,20,30,40]
arr.pop(40)
console.log(arr) */
// ✔ Start delete:
/*let arr = [5,10,15,20,30,40]
arr.shift(5)
console.log(arr) */
// ✔ Beech se delete:
/*let arr = [5,10,15,20,30,40]
arr.splice(3,1)
console.log(arr)*/


// 2. STACK: LIFO
/*let STACK = ["Danish",20,"BS(SE)",923142820350]
STACK.push(506)
STACK.push(42101)
STACK.pop()
STACK.pop()
console.log(STACK) */

/* 1️⃣ SEARCH
Summary:
- Stack mein search hota hai, lekin direct access nahi hota
- Aapko elements ko pop karke check karna padta hai
- Is wajah se stack mein search slow hota hai compared to arrays or hash tables */

/*let stack = [10, 20, 30];  // 30 is Top element

let searchValue = 20;
let found = false;

for (let i = stack.length - 1; i >= 0; i--) {  
  if (stack[i] === searchValue) {
    console.log("Value found at position:", i);
    found = true;
    break;
  }
}

if (!found) {
  console.log("Value not found in stack");
}*/

// 2️⃣ INSERT → PUSH (Top par add)
/*let STACK = [5,10,15,20,30,40]
STACK.push(50)
STACK.unshift(2)
STACK.splice(4,0,17)
console.log(STACK) */

// 3️⃣ DELETE → POP (peeche se delete)
/*let STACK = [5,10,15,20,30,40]
STACK.pop()
STACK.shift()
STACK.splice(2,1)
console.log(STACK) */

// 4️⃣ SORT:
/*let STACK = [5,10,15,20,30,40]
STACK.sort((a,b) => b-a )
console.log(STACK) */

/*// 3. QUEUE: FIFO
let QUEUE = ["Danish",19,"BS(SE)",923142820350]
QUEUE.push(506)
QUEUE.push(42101)
QUEUE.shift()
QUEUE.shift()
console.log(QUEUE) */

// 1️⃣ INSERT → ENQUEUE (peeche add)
/*let QUEUE = [5,10,15,20,30,40]
QUEUE.push(50)
console.log(QUEUE) */

// Beech se add
/*let QUEUE = [5,10,15,20,30,40]
QUEUE.splice(3,0,18)
console.log(QUEUE) */

// Starting se add
/*let QUEUE = [5,10,15,20,30,40]
QUEUE.unshift(2)
console.log(QUEUE) */

// 2️⃣ DELETE → DEQUEUE (beech se delete)
/*let QUEUE = [5,10,15,20,30,40]
QUEUE.splice(3,1)
console.log(QUEUE) */

// Agee se delete
/*let QUEUE = [5,10,15,20,30,40]
QUEUE.shift()
console.log(QUEUE) */
//peeche se delete
/*let QUEUE = [5,10,15,20,30,40]
QUEUE.pop()
console.log(QUEUE) */

// 3️⃣ SEARCH
/*let queue = [10, 20, 30, 40];

let searchValue = 30;
let found = false;

for (let i = 0; i < queue.length; i++) {
  if (queue[i] === searchValue) {
    console.log("Value found at position:", i);
    found = true;
    break;
  }
}

if (!found) {
  console.log("Value not found in queue");
} */

// 4️⃣ SORT
/*let queue = [40, 30, 20, 10,5,2];
queue.sort((a,b) => a-b)
console.log(queue) */

/* LINKED LIST:
 time comlexity of Array and linked list:
Insert = o(n)     = o(1) 
Search = o(1)     = o(n)  
linked list: Every node connected each other and also in each node two things 1. data, 2, next also also connected next step even it is not null
Mostly use for insertion.  because its time complexity is constant*/



 //Prctice guess the game Number 
  let gameNum = 25;
 let userNum =  prompt("Guess a Game Number: ");
 while (userNum != gameNum) {
      userNum =  prompt("You Enter a Wrong number: Guess Again Number");
 };

 console.log("Congratulations you Enter a Correct numbeer: ");