// Q1

// let a = "123";
// let b = Number(a)+7;
// console.log(b);

//==========================

//Q2
// let input=0;

// if (input === 0) {
//     console.log("invalid");
// }

//===========================

//Q3
// for (let i = 1; i <= 10; i++){
//     if (i % 2 ===0) {
//         continue;
//     }
//     console.log(i);
// }

//===========================

//Q4

// let array=[1,2,3,4,5];
// let evenArr = array.filter(function(num){
//     return num % 2 ===0

// });
// console.log(evenArr);

//===========================

// Q5

// let arr1 = [1,2,3];
// let arr2 = [4,5,6];
// let mergArr=[...arr1 , ...arr2];
// console.log(mergArr);

//===========================

// Q6

// let day = 2 ;

// switch (day) {
//     case 1:
//         console.log("Sunday")
//         break;
// case 2:
//         console.log("Monday")
//         break;
//         case 3:
//         console.log("Tuesday")
//         break;
//         case 4:
//        console.log("Wednesday")
//         break;
// }

//===========================

// Q7

// let strings = ["a","ab","abc"];
// let output = strings.map(function(strings){
//     return strings.length;
// });
// console.log(output);

//===========================

//Q8
// let num = 15;
// function check(num){
//     if (num % 3 ===0 && num % 5 === 0) {
//         return "Divisible by both"
//     } }
// console.log(check(num));

//===========================

//Q9

// let a = (num) =>{
//     return num * num ;
// };
// console.log(a(5));

//===========================

//Q10

// const person = {
//     name: "john",
//     age : 25
// };
// const {name , age}= person;
// console.log(`${name} is ${age} years old`);

//===========================
//===========================
//Q11
//
// let sumFunction = (arr)=>{
//     let size=arr.length;
//     let sum=0;
//     for(let i=arr[0];i <= size;i++){
//         sum+=i;
//     }
//     return sum;
// }
// console.log(sumFunction([1,2,3,4,5]));
//===========================

//Q12
//
// let timeFuction= function (){
//     return new Promise(resolve =>setTimeout(()=>{
//         resolve("Success");
//     },3000) )
// }
// timeFuction().then((message)=>{
//     console.log(message);
// }).catch(
//
// )
//===========================

//Q13
// let getGreaterNumber= (arr)=>{
//     let greatest=arr[0];
//     for (let i = 0; i < arr.length; i++){
//         if (arr[i] >  greatest){
//             greatest = arr[i];
//         }
//     }
//     return greatest;
// };
// console.log(getGreaterNumber([1,3,7,2,4]));
//===========================

// Q14 
// const person = {
//     name :"john",
//     age : 30
// };
// console.log(Object.keys(person));
// //===========================

// //Q15

// const a = function split(text){
//    return text.split("The quick bron fox");
// }
// console.log(a);


// Essay

//Q1

/* 
forEach is used only with arrays and we can use it to make a function for each element,we cannot use continue and break,
we use it to make an action on every element.
for...of is used for arrays, stings and any iterable objects we can use continue and break,
we use it for a loop

*/

//Q2
/* 
Hoisting is JS's behaviour of moving declarations to the top of their scope before exection.
tempoeral dead zone (TDZ) is the period between entering a scope and declaring a variable with let or const
*/
//Q3

/* 
== compares values 
=== compares both value and data type 
*/
//Q4
/* A try...catch is a javascript mechanism used to handle runtime errors,it is useful to prevent application crashes,
it is helpful for the user to find out the erros.
*/
//Q5
/* 
type conversion this happens when user is mannually convert types in js, type coersion happens when js 
is converting types by itself
*/