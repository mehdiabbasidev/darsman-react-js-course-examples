// function sum(num1:number , num2:number): void {
//     let result=num1+num2;
//     console.log(result);
// }

// sum(200,300);
// sum("ali",34);               Error
// let x=sum(100,500)           Error

// //----------------------------------------------------------------------
// function sum(num1:number , num2:number): number {
//     let result:number=num1+num2;
//     return result
// }

// let res:number=sum(100,800);
// console.log(res);

// //----------------------------------------------------------------------
// function printLen(value: string | number): void {
//     if (typeof value === "string") {
//         console.log(`String Length : ${value.length}`);
//     } else if (typeof value === "number"){
//         console.log(`Number : ${value}`);
//     }
// }

// printLen("Mehdi Abbasi");
// printLen(234);

// //----------------------------------------------------------------------
// function sum(num1:number , num2:number,num3?:number): number {
//         let result=num1+num2+(num3 || 0);
//         return result
//     }

// console.log(sum(1,6));
// console.log(sum(1,6,13));

// //----------------------------------------------------------------------
// function sum(a: number, b: number, ...numbers: number[]) {
//   let result: number = a + b;
//   numbers.map((num) => {
//     result += num;
//   });
//   return result;
// }

// console.log(sum(1,2));
// console.log(sum(5,7,18));
// console.log(sum(1,2,334,54,754,76,86,7,68,68,67,658,7,575,67));




// //----------------------------------------------------------------------
// type funcCalc = (num1: number, num2:number) =>number; 

// const sum: funcCalc = function(a: number, b: number): number { 
//                                     return a + b 
//                                 }



// const mul: funcCalc = function(a, b) { 
//                                     return a * b 
//                                 }

// console.log(sum(300,500));
// console.log(mul(300,500));

// //----------------------------------------------------------------------
// type funcCalc = (num1: number, num2:number) => number;

// function MyFunction(fun:funcCalc) {
//     console.log(fun(1,5));
// }

// MyFunction((a,b)=>a+b);
// MyFunction((num1,num2)=>num1*num2-1000)
// MyFunction((x,y)=>x)

// //----------------------------------------------------------------------
// let Print = () => console.log("Mehdi Abbasi");
// Print();

// let sum = (x: number, y: number): number => {
//     return x + y;
// }
// console.log(sum(300,500));
