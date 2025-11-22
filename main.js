// Assignment 1
//========================================================
// Q 1
// let sum =Number("123")+7;
// console.log(sum);
//========================================================
// Q 2
// let value =0;
// if (value==0||value==NaN||value==null||value==""||value==undefined||value==false){
//     console.log("Invalid");
    
// }else{
//     console.log("valid");
// }
//========================================================
// Q 3
// for (let i = 0; i < 11; i++){
//     if (i%2==0) {
//         continue;
//     }
//     else{
//         console.log(i);
//     }
// }
//========================================================
// Q 4
// let arr=[1,2,3,4,5];
// for (let i = 0; i < arr.length; i++) {
//    if (arr[i]%2==0) {
//     console.log(arr[i]);
//    }
// } 
//========================================================
// Q 5
// let arr1 = [1, 2, 3];
// let arr2 = [4, 5, 6];
// let merged = [...arr1, ...arr2];
// console.log(merged);
//========================================================
// Q 6 
// let dayNumber=3;
// let dayName;
// switch (dayNumber) {
//   case 1:
//     dayName = "Sunday";
//     break;
//   case 2:
//     dayName = "Monday";
//     break;
//   case 3:
//     dayName = "Tuesday";
//     break;
//   case 4:
//     dayName = "Wednesday";
//     break;
//   case 5:
//     dayName = "Thursday";
//     break;
//   case 6:
//     dayName = "Friday";
//     break;
//   case 7:
//     dayName = "Saturday";
//     break;
//   default:
//     dayName = "Invalid number";
// }
// console.log(dayName);
//========================================================
// Q 7
// let arr = ["a", "ab", "abc"];
// let lengths = arr.map(str => str.length);
// console.log(lengths);
//========================================================
// Q 8
// let number=15;
// if (number%3==0&&number%5==0) {
//     console.log("Divisible by both");
// }else{
//     console.log("not Divisible by both");
// }
//========================================================
// Q 9
// let number =4;
// function SQuare(num){
//     return (num*num);
// }
// let x=SQuare(number);
// console.log(x);
//========================================================
// Q 10
// function formatPerson({ name, age }) {
//   return `${name} is ${age} years old`;
// }
// const person = { name: "Youssef", age: 24 };
// console.log(formatPerson(person));
//========================================================
// Q 11
// function sum(a, b, c, d, e) {
//   return a + b + c + d + e;
// }
// console.log(sum(1,2,3,4,5));
//========================================================
// Q 12
// function message(){
//     setTimeout(()=>{
//         console.log('Success');
//     }, 3000)
// }
// message();
//========================================================
// Q 13
// function maxNum(arr){
//     let maxNumber=[0];
//     for (let i = 0; i < arr.length; i++) {
//         if (arr[i]> maxNumber) {
//             maxNumber=arr[i]
//         }
//     }
//     return maxNumber
// }
// console.log(maxNum([1,25,33,34,65,17]));
//========================================================
// Q 14
// function getKeys(obj){
//     return Object.keys(obj);
// }
// const person={name:"Youssef",age:24};
// console.log(getKeys(person));
//========================================================
// Q 15
// function split(sentence){
//     return sentence.split(' ');
// }
// console.log(split("The quick brown fox"));
//========================================================
// Q  16
//========================================================
// Q 17
// hoisting => It is raising the definition of the variable above the scope.
// او هو رفع الديكليريشن لي اول الاسكوب
// Temporal Dead Zone => It is a buffer zone between the housing and the location of the Faribo definition.
//  هي منطقة عازلة بين الهاوستينك و مكان تعريف الفاريبول او ان الفاريبول متعرف بالفعل بس انا لسة موصلتش لي مكانة
  // input:
    // let x=5;
    // console.log(x);
  // output:
   //let x;
   // x=5;
   // console.log(x);
//========================================================
// Q 18 
// الفرق بين الاكوال و الاكوالتي == / === -> هو في حالت == هوت تساوي الشق الايمن بالشق الايسر فقط في القيمة 
// اما === هوتساوي الشق الايمن بالشق الايسر في القيمه و الداتة تايب معا
//========================================================
// Q 19 
// try هو نوع من الكوندشن او الشرط في حالة كانت القيمة با true يتم تفيذ الشرط اما اذا كان القيمة با false يتم تنفيز catch و اظهار المسيدش المكتوبة او الايرور
//========================================================
// Q 20
// Type Conversion => هو التحويل او الكاستيج من داتا تايب الي داتا تايب اخري 
//example
// let x=5;
// x=String(x);
// console.log(x);
// console.log(typeof x);
// Type Coercion => هي عامليت اوتو تايب كوركشن او تحويل الداتا تايب الي وع داتا طيب مناسب 
//example
// console.log('5'+5);
// console.log('10'-5);
// console.log('5'*3);
//========================================================
