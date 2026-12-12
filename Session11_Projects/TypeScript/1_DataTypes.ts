// var num1: number;
// let num2: number;
// const num3: number = 4000;
// num1 = 100;
// num2 = 300;
// console.log(num1);
// console.log(num2);
// console.log(num3);


// //----------------------------------------------------------------------
// var num1: number=90;
// const str1: string = "mehdi";
// const str2: string = 'abbasi';
// const str3: string = `Test Test Test Test Test Test ${num1} Test Test Test Test Test Test  `;
// console.log(str1);
// console.log(str2);
// console.log(str3);


// //----------------------------------------------------------------------
// let flag: boolean = true;
// if (flag) {
//   console.log("Yes");
// }


// // //----------------------------------------------------------------------
// let noValue: null = null;
// console.log(noValue);


// // //----------------------------------------------------------------------
// let emptyValue: undefined = undefined;
// console.log(emptyValue);


// //----------------------------------------------------------------------
// let bigNum: bigint = 12344876348762348632878658742364873254728n;
// console.log(bigNum);


// //----------------------------------------------------------------------
// let x: any = false;
// x = "Mehdi Abbasi";
// x = 150;
// console.log(x);

// if (x <= 200) {
//   console.log(`x  is : ${x}`);
// }
// console.log(typeof(x));


// //----------------------------------------------------------------------
// let y: unknown = "mehdi";
// y = true;
// y = 300;
// console.log(y);
// if (typeof y === "number" && y <= 400) {
//   console.log(`Number is : ${y}`);
// }


// //----------------------------------------------------------------------
// let numbers: number[] = [1, 2, 3, 4, 5];
// let names: string[] = ["ali", "reza", "mehdi"];
// let mixArray: (number | string)[] = [1,2,3, "mehdi", 40,6, "reza","ahmad"];

// console.log(numbers);
// console.log(names);
// console.log(mixArray);

// numbers.forEach(element => {
//     console.log(element);
// });

// names.map(element=>{
//     console.log(element);
// });

// for (let i = 0; i < mixArray.length; i++) {
//     const element = mixArray[i];
//     console.log(element);
// }


// //----------------------------------------------------------------------
// let tuple1: [ string ,number, boolean,number]= ['Mehdi',100, false,18];
// console.log(tuple1)

// tuple1.forEach(element => {
//     console.log(element);
// });

// tuple1.map(element=>{
//     console.log(element);
// });

// for (let i = 0; i < tuple1.length; i++) {
//     const element = tuple1[i];
//     console.log(element);
// }

// tuple1.push(300000);
// console.log(tuple1)



// let tuple2: readonly [ string,number, boolean]= ['Ali',50, true];
// console.log(tuple2)
// // tuple2.push(300000);          //Error


// //----------------------------------------------------------------------
// let z: number | string;
// z = "ali";
// console.log(z);
// z = 2000;
// console.log(z);
// // z=true;                      //Error


// //----------------------------------------------------------------------
// type Person = {
//     name: string;
//     age: number;
// };

// let p1:Person;
// p1={name:"ali",age:23}
// console.log(p1);
// console.log(p1.name);
// console.log(p1.age);

// let p2:Person;
// p2={name:"ali",age:23}
// p2.name="mehdi";                    
// p2.age=44;
// console.log(p2);


// //----------------------------------------------------------------------
// enum Colors{Red,Green,Blue,Yellow};

// let color:Colors;
// color=Colors.Blue;
// console.log(color);

// switch (+color) {
//     case Colors.Red:
//         console.log("Color is Red");
//         break;
//     case Colors.Green:
//         console.log("Color is Green");
//         break;
//     case Colors.Blue:
//         console.log("Color is Blue");
//         break;
//     case Colors.Yellow:
//         console.log("Color is Yellow");
//         break;
//     default:
//         console.log("Error");
//         break;
// }