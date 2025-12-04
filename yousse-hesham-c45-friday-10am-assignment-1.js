//1
let x ="123";
console.log(Number(x) + 7);
//2
function checkValue (value) {
  if (!value) {
  return "Invalid";
  }
}
console.log(checkValue(0));
//3
for (let i = 0; i < 11; i++) {
  if (i %2 == 0) {
    continue;
  }
  console.log(i);
  ;
}
//4
let arr = [1,2,3,4,5];
let evenarr= arr.filter(even => even %2 == 0);
console.log(evenarr);
//5
const num1 = [1,2,3];
const num2 = [...num1,4,5,6];
console.log(num2);
//6
let key = 2;
switch (key) {
  case 1:
  console.log("sunday");
  break;
  case 2:
  console.log("monday");
  break;
  case 3:
  console.log("tusday");
  break; 
  case 4:
  console.log("wensday");
  break; 
  case 5:
  console.log("thursday");
  break;
  default:
  break;
}
//7
let arr1 = ["a","ab","abc"];
let arr2 = arr1.map(arr2 => arr2.length)
console.log(arr2);
//8
function check(a) {
if (a%3 == 0 && a%5 == 0) {
  console.log("Divisible by both");
}
}
check(15)
//9
const squre = a => console.log(a ** 2);
squre(5)
//10
function format(person) {
  const { name, age } = person; 
  return `${name} is ${age} years old`;
}
const person = { name: 'John', age: 25 };
console.log(format(person));
//11
function add(...num){
  return num.reduce((total, num) => total + num, 0);
}
console.log(add(1,2,3,4,5));
//12
function Success() {
  return new Promise((resolve,) => {
    setTimeout(() => {
      resolve("Success");
    }, 3000);
  });
}
Success()
.then((msg) => console.log(msg));
//13
function maxarr(arr){
  return Math.max(...arr);
}
console.log(maxarr([1,3,7,2,4,5]));
//14
function Keys(obj) {
  return Object.keys(obj);
}
const obj = { name: "John", age: 30 };
console.log(Keys(person));
//15
function split(str) {
  return str.split(" ");
}
console.log(split("the quick brown fox"));
// leetcode
var createCounter = function(init) {
    let value = init;
    return{
        increment: function(){
          value++;
          return value;
        },
        decrement: function(){
          value--;
          return value;
        },
        reset: function(){
          value = init;
          return value;
        }
    }  
};

