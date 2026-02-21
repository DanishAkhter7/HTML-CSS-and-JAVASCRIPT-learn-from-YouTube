// //Object
 let student = {
     name: "Danish Akhter",
     age : 22,
     cgpa : 3.8,
     pass : true,
 };
 student.cgpa += 0.2;
 console.log(student.cgpa);


//Conditions
/*let mode = "blue";
let color;
if(mode==="dark"){
    console.log("Black");
}
else if(mode==="blue"){
    console.log("blue");
}
else{
     console.log("White");
};
 console.log(color);*/


 /*let age = 78;
 if(age<18){
    console.log("you are Child");
 }
  else if(age>=50){
    console.log("you are Senior");
 }
 else{
     console.log("you are Junior");
 };*/

//Even or Odd
/*let number = 22;
if (number%2 ===0) {
    console.log(number = "Even");
}else{
    console.log(number = "Odd")
}*/

//practice
/*let num = prompt("Enter a Number: ");
if (num %5 ===0) {
    console.log(num, "is Multiple of 5")
}else(
    console.log(num, "is not Multiple of 5")
);*/

//For Loop
/*for(let i = 1; i<=5; i++){
    console.log("Apna College")
} */

//While Loop
/*let num = 5;
let i = 1;
while (i<=10) {
    console.log(num + " x " + i + " = " + (num*i));
    i++;
};*/ 

//Do while Loop
/*let i = 1;
do {
    console.log("Danish Akhter")
    i++;
} while (i<=15);  */

//For of Loop: use for String or Array and not use for Object
/*let str = "Javascript";
let size = 0;
for (let val of str) {
    console.log("val =", val)
    size++;
}
console.log("String Size =", size) */
 
//For in Loop: use for object or Array
 /*let student ={
    name : "Danish Akhter",
    age : 22,
    cgpa : 3.8,
    isPass : true,
 };
 for(let key in student){
    console.log("key =", key, "Value =", student[key]);
 };*/

 //Practice 0 t0 100 nmbr print
 /*let count = 0;
 for(let num=0; num<=100; num++){
    if(num % 2 === 0){//Even number condition
        console.log("number =",num)
         count++;
    }
 };
 console.log("Total Number is Even =", count);  */

 //Prctice guess the game Number 
 /* let gameNum = 25;
 let userNum =  prompt("Guess a Game Number: ");
 while (userNum != gameNum) {
      userNum =  prompt("You Enter a Wrong number: Guess Again Number");
 };

 console.log("Congratulations you Enter a Correct numbeer: ");*/

 // Templete Literals: it is a specail String to embedd expression with $ sings. simple srting to crate bactics.
 //Example:
  /* let obj ={
    item : "pen", 
    price : 20,
  } 
  console.log("The Cost of", obj.item, "is", obj.price, "rupees");
  //use templete literals
  console.log(`The Cost of ${obj.item} is ${obj.price} rupees`)*/

  //String Methods:
 /* let name = "Danish Akhter";
  let newName = name.toUpperCase();
  //name = name.toLowerCase();
  console.log(name);
  console.log(newName);*/

  //let str = "Danish Akhter  3";
  //console.log(str.trim());// trim to remove white space last and start spce only
  //console.log(str.slice(0, 6));// to break words through indices

//A merthod to join two string 
/*let str1 = "Apna";
let str2 = "College";
let res = str1.concat(str2);
console.log(res);*/

//to replace word this method
/*let obj = "hello";
console.log(obj.replace("lo","p")); */

//practice
/* let fullName = prompt("Enter your Full Name without Spaces:");
userName = (`@${fullName}${fullName.length}`);
console.log(userName); */

//Array
/*let heroes = ["Danish", "Ammar", "Ali", "Sajid"];
for(let index = 0; index < heroes.length; index++) {
    console.log(heroes[index])
};  */

//Average
/*let marks = [100,100,100,100,100];
let sum = 0;
for(let val of marks){
    sum +=  val;
}
 let avg = sum/marks.length;
 console.log(avg);*/

 //practice to find each item 10% off

/* let items = [100,780,689,555,300,900,];
 for (let i = 0; i < items.length; i++) {
    let offer = items[i] / 10;
    items[i] -= offer;    
 };
console.log(items); */

//METHODS OF ARRAY
//1. Push 2. Pop 3. ToString 4.Concat 5.UnShift 6.Shift    //Unshfit is as it is Push method like, Shift is as it is pop method like.
//7. Slice method 8. Splice method

//1. Push: is use for adding something in array at end
 
//Example:
/*let fruits = ["Apple","Orange","Banana","Lemon","Papiya"];
fruits.push("Mango", "Watermelon");
console.log(fruits);  */

//2. Pop: is use for delete item in end and also return item.
//Example:

/* let fruits = ["Apple","Orange","Banana","Lemon","Papiya"];
console.log(fruits);
let deleteItem = fruits.pop("papiya");
console.log(fruits);
//return:
console.log("Deleted Item = ",deleteItem);  */

//3. ToString: Convert Array to String
//et fruits = ["Apple","Orange","Banana","Lemon","Papiya"];
//console.log(fruits);
//console.log(fruits.toString());

//4.Concat: join multiple Arrays return result
/*let marvelHeroes = ["Spidermen","Thor","Ironmen"];
let dcHeroes = ["Supermen","Batmen"];
 let heroes = marvelHeroes.concat(dcHeroes);
console.log(heroes); */

//7. Slice method is return a piece of the Array or also to break a Array,
/*let marvelHeroes = ["Spidermen","Thor","Ironmen","batmen", "Spidermen"]
let heroes = marvelHeroes.slice(0,3);
console.log(heroes);*/

//8. Splice method change orginal Array(add,remove,replace) and there are three parameters of Slice method [Starting number, delete number, adding or replace number ]
//Example of Delete
/*let marvelHeroes = ["Spidermen","Thor","Ironmen","batmen", "Spidermen"]
let val = marvelHeroes.splice(1,2);
console.log(marvelHeroes); 
console.log("Deeted =",val);*/

//Example of Replace
/*let marvelHeroes = ["Spidermen","Thor","Ironmen","batmen", "Spidermen"]
let val = marvelHeroes.splice(1,2,"Monkeymen","Tarzenmen");
console.log(marvelHeroes); 
console.log("Replace =",val);*/

//Example of Add;
/*let marvelHeroes = ["Spidermen","Thor","Ironmen","batmen", "Spidermen"]
let val = marvelHeroes.splice(0,0,"Monkeymen","Tarzenmen");
console.log(marvelHeroes); */

//Practice 
//Delete
/* let copmanies = ["Bloombergg","Microsoft","Ubber","Google","Netflix"]
let val = copmanies.splice(1);
console.log(val);
console.log("Deleted =",copmanies); */

//Replace
/*let copmanies = ["Bloombergg","Microsoft","Ubber","Google","Netflix"]
let val = copmanies.splice(2,1,"Ola");
console.log("Replace =",val);
console.log(copmanies);*/

//Add in end so use push method
/*let copmanies = ["Bloombergg","Microsoft","Ubber","Google","Netflix"]
let val = copmanies.push("Amazon");
console.log(copmanies);*/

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

/* 2. function info (msg){
    console.log(msg)
};
info("Danish Akhter to learn J.S"); */

// Sum of two number
/* function sum(x,y) {
    console.log(x+y)
}
sum(40,30);

//Sum of two nuber with return
function sum(x,y) {
    s = x+y;
    return s;
}
let val = sum(40,50);
console.log("Sum of two Number is: ",val); 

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

//Practice: Create a function using the "function" keyword that take a string as an argument and return the number of vowels in string
/*function vowels(str){
    let count = 0;
    for (const char of str) {
        if(char === "a" || char === "e" || char === "i" || char === "o" || char === "u" ){
            count++;
        }
    }
     console.log("The Totals Vowels of",count);
}
vowels("danish akhter"); */

//Array methods
//1. ForEach method: when we perform a work for every element of array then we used, or it check every index of array. it is aloop type method but its parameter in use and other function argument. 
//let array = [1,2,3,4,5];
/*array.forEach(function printVal(val){
    console.log(val);
}); */
//Same Arrow function use
/* array.forEach((val)=>{
    console.log(val);
});  */
 
//  let array = ["Sindh","Balochistan","KPK","Punjab"]
/* array.forEach((val)=>{
    console.log(val.toUpperCase());
}); */
//Same
/* array.forEach(function infoUpper(val){
    console.log(val.toUpperCase())
}); */

// Print the given number of square using forEach loop

//let nums = [1,2,5,8,6,7,3]
/* nums.forEach((num) =>{
    console.log(num*num);
}); */
// Same But Second way to use for each loop but varaible pass in it for each loop
/* let calculateSquare =(num) =>{
    console.log(num*num);
};
nums.forEach(calculateSquare); */

//2. MAP: map and foreach method are more similar but difference is map is  create a new array with the result of some operations. but foreach simple use. OR   create a new array with the result of some operations. the value its callback returns are used to perform new array.
 /* let nums = [4,2,8,9,5,7];
 let newArray = nums.map(function info (val) {
    return val*2;
 })
  console.log(newArray) */
  //3. Filter: create a new array of element that give true for a condition/filter.
  //example: all even elements 
   /* let nums = [1,2,3,4,5,6,7]
   let evenNum = nums.filter((val)=>{
    return val % 2  === 0; 
   });
   console.log(nums);
   console.log(evenNum); */
   //4. Reduce: perform some operations and reduces the array to asingle value. it returns that single value. OR input more but to work one or store single value then we use reduce method. callback function two values take previous, current but return previous.
//  let nums = [1,2,3,4,5]
/* const add = nums.reduce(function sum(result, current) {
    return result + current;
} )
console.log(add); */
//using Arrow function of reduce of sum
/* let add = nums.reduce((prev, currentVal)=>{
    return prev + currentVal;
})
console.log(add); */

//to find Maximum value using reduce method of array
/* let nums = [1,2,3,4,5,8,99]
const output = nums.reduce((prev, current)=>{
    return prev > current ? prev : current;
});
console.log(output); */

//Practice: We are given array of marks of students. filter out of the marks of student that scored 90+.
/* let marks = [80,75,55,66,90,91,95,96,85,98]
const highMarks = marks.filter((val)=>{
    return val > 90;
});
console.log("High marks of Students",highMarks); */

//Practice: Take a number n as input from user. create an array of numbers 1 to n.  Use the reduce method to calculates sum of all numbers in the array. use the reduce method to calculate product of all numbers in the array  
/* let nums = prompt("Enter a Number: ");
let arr = [];
for (let i = 1; i <= nums; i++) {
   arr[i-1] = i;
} 
 console.log(arr);
 let sum = arr.reduce((prev, current)=>{
    return prev + current;
   });
  console.log("Sum of all Array Number = ",sum);

let product = arr.reduce((prev, current)=>{
    return prev * current;
   });   
   console.log(`Factorial of ${nums} is = ${product}` ); */
   //console.dir(document.body);

  /* let heading = document.getElementById("heading")
   console.dir(hea.dir);*/


   //DOM Manipulating concept start lec : 6. it is use to Access Element and change there value

   //let heading = document.getElementById("heading");
   //console.dir(heading);

  /* let heading = document.getElementsByClassName("head-class");
   console.log(heading);
   console.dir(heading);*/
   
  /* let pera = document.getElementsByTagName("p");
   console.dir(pera);
   console.log(pera); */
   
   //Query Selector use for class, id and also peragraph
   // this is for only one elemnt and use only element  
   /* let elem = document.querySelector("p")
   console.dir(elem);
   console.log(elem); */

// this is use for all alaments
  /* let elem = document.querySelectorAll(".head-class");
   console.dir(elem);
   console.log(elem); */

   //DOM Manipulating Properties: its through change ther value
  // tagName = Return tag for element node
   //Example:
  /* let firstelem = document.getElementById("myId");
   console.dir(firstelem); */
//also in browser print div.tagName then show tag name

   //Inner text: returns the text content of the element and all its childrens
  /* let div = document.querySelector("#div2");
   console.dir(div); */
   //also in browser print div.innertext then show list item
    //div.innertext = "abcd", change value of content

   //Inner HTML: return the plain text or HTML content in the element 
   /* let div = document.querySelector("#div2");
   console.dir(div); */
   //also in browser print div.innerHTML then show list item
  
   //Pactice questuons
  //1.  Create a H2 headings elements with text, "Hello Javascript". Append "from Apna College Student" to this text using JS.
  /* let h2 = document.querySelector("h2")
  console.dir(h2);
  h2.innerText = h2.innerText+" " + "From Apna College"; */

//2. Create three div with common class name - "box". Access them & Add some unique text to each of them. -->
 /* let box = document.querySelectorAll(".box");
console.log(box); */
/* box[0].innerText = "New Unique Value";
box[1].innerText = "New Unique Value";
box[2].innerText = "New Unique Value"; */
// Same But Using Loop.
/* let idx = 1;
for(div of box){
div.innerText = ` new Unique value ${idx} `;
idx++;
 } */

 //Lecture 7 DOM Attribute.

// getattribute(attr): to get the attribute value
 /* let div = document.querySelector(".rand");
 console.log(div);
 let clas = div.getAttribute("class");
console.log(clas); */

//setAttribute(att,newattr): to set the attribute value
/* let div = document.querySelector(".rand");
 console.log(div.setAttribute("class","newClass")); */

 //Style attribute:  use for changing div or class style also its css 
/* let div = document.querySelector("#box")
console.dir(div);
div.style.backgroundColor = "blue";
div.innerText = "Hello!";
div.style.fontSize = "30px"; */

// INSERT OR ADD ELEMNT:- 2 tareeke se element add krte he 1st create element 2nd add elemnt
//1. let ele = document.createElement("div") its formula through element create
//2. 4 way to add element;
//1. node.appened(el) adds at the end of node(inside)
//2. node.prepend(el) adds at the start of node(inside)
//3. node.before(el) adds before the node (outside)
//4. node.after(el) adds sfter the node (outside)
//Create and add botton
/*  let btn = document.createElement("button")
 console.dir(btn) 
 btn.innerText = "Click me";
//Add
 let div = document.querySelector(".box2")
 div.append(btn); 

  //Create and add heading
  let h3 = document.createElement("h3")
  console.log(h3)
  console.dir(h3)
  h3.innerText = "Hi! I am New!"
  //Add
  let div2 = document.querySelector(".box2")
  div.before(h3) */

  //Removing Attrribute use
  /* let pera = document.querySelector(".pera")
  pera.remove(); */

  // Lecture 8: Events
  // Events:- the change in the state of an object is known as an Events. or Events are fired to notify code of "Intersting changes" that may effect code exuction.
  //  More Usefull Events:
  // 1. Mouse events (click, double click etc)
  // 2. Keyboard events (Keypress, keyup, keydown)
  // 3. Form Events (Submit etc)
  // 4. Print event and many more

// Event handle through javascript 
/*let btn1 = document.querySelector("#btn1")
btn1.onclick = () => {
    console.log("Button was click"); alert("Hello JS");
    let a =25;
    a++;
    console.log(a)//26
}; */
// Topic: EVENT OBJECT:
// it is a special object that has details about the event. or All event handlers have access to the events ojects properties and methods. 
/* let btn2 = document.querySelector("#btn2")
btn2.onclick = (e) => {
    // console.log("Click on Button3 ")
    console.log(e)
    console.log(e.target)
    console.log(e.type)
}   */

// Event Listener=> Same Event pr multiple kam krwa skte he. How to use node.addEvent.listener(event, function)  
/* btn3 = addEventListener("click",() =>{
    console.log("Button Was Clicked - Handler1")
});
btn3 = addEventListener("click",() =>{
    console.log("Button Was Clicked - Handler2")
});
const handler3 = () =>{
    console.log("Button Was Clicked - Handler3")
};
btn3 = addEventListener("click", handler3) //The callback refrence should be same to remove
btn3 = addEventListener("click",() =>{
    console.log("Button Was Clicked - Handler4")
});
btn3 = removeEventListener("click", handler3)//The callback refrence should be same to remove */

// Practice: create a toggle button that change the screen to dark-mode when clicked & light-mode when clicked again
/*let modbtn = document.querySelector("#mode");
let body = document.querySelector("body");

let currMode = "lite";

modbtn.addEventListener("click", () =>{
  if (currMode === "lite") {
   currMode = "Dark";
   body.classList.add("dark")
   body.classList.remove("lite")
}  else {
   currMode = "lite";
   body.classList.add("lite")
   body.classList.remove("dark")
}
console.log(currMode);
}); 
