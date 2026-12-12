// class Person {
//     name: string;
//     family: string;
//     age:number;
//     constructor(name: string,family:string,age:number) {
//         this.name = name;
//         this.family=family;
//         this.age=age;
//     }
//     printInfo() {
//         console.log(`Name : ${this.name}\nFamily : ${this.family}\nAge: ${this.age}`);
//     }
// }

// let p1=new Person('Ali','rezaie',23);
// p1.printInfo()

// let p2=new Person('mehdi','abbasi',44);
// p2.printInfo();

//----------------------------------------------------------------------
// class Person {
//     private name: string;
//     private family: string;
//     private age:number;
//     constructor(name: string,family:string,age:number) {
//         this.name = name;
//         this.family=family;
//         this.age=age;
//     }
//     public printInfo() {
//         console.log(`Name : ${this.name}\nFamily : ${this.family}\nAge: ${this.age}`);
//     }

//     private testMethod1(){
//         console.log("Private Access Modifiers");
//     }

//     protected testMethod2(){
//         console.log("Protected Access Modifiers");
//     }

//     static testMethod3(){
//         console.log("Static Access Modifiers");
//     }
// }

// let person1=new Person('mehdi','abbasi',44);
// person1.printInfo();

// // person1.testMethod1();    Error
// // person1.testMethod2();    Error
// // person1.testMethod3();    Error
//  Person.testMethod3();

// //----------------------------------------------------------------------
// class Person {
//     private name: string;
//     private family: string;
//     private age:number;
//     constructor(name: string,family:string,age:number) {
//         this.name = name;
//         this.family=family;
//         this.age=age;
//     }
//     public printInfo() {
//         console.log('----------------------------------------------------------');
//         console.log(`Name : ${this.name}\nFamily : ${this.family}\nAge: ${this.age}`);
//     }

//     public setName(name: string){
//         this.name = name
//     }

//     public getName(){
//        return this.name
//     }

//     public setFamily(family: string){
//         this.family = family;
//     }

//     public getFamily(){
//        return this.family
//     }

//     public setAge(age: number){
//         this.age = age;
//     }

//     public getAge(){
//        return this.age
//     }
// }

// let person1=new Person('mehdi','abbasi',44);
// person1.printInfo();
// person1.setName("reza");
// person1.setFamily('Rezaie')
// person1.setAge(23)
// person1.printInfo();

// //----------------------------------------------------------------------
// class Calculator {
//   add(x: number, y: number): number;

//   add(x: string, y: string): string;

//   add(x: any, y: any): any {
//     if (typeof x === "number" && typeof y === "number") {
//       return x + y;
//     } else if (typeof x === "string" && typeof y === "string") {
//       return x + " " + y;
//     }
//   }
// }

// const calculator = new Calculator();
// console.log(calculator.add(5, 3));
// console.log(calculator.add("Mehdi", "Abbasi"));






// // //----------------------------------------------------------------------
// class Animal {
//     private name: string;
//     constructor(name: string) {
//         this.name = name;
//     }
//     public showName(): void {
//         console.log(this.name);
//     }
// }

// /////////////////////////////////////////////
// class Cat extends Animal {
//     constructor(name: string) {
//         super(name);
//     }

//     eating(): void {
//         console.log("the cat eating");
//     }
// }

// /////////////////////////////////////////////
// class Dog extends Animal {
//     constructor(name: string) {
//         super(name);
//     }

//     walking(): void {
//         console.log("the dog walking");
//     }
// }

// /////////////////////////////////////////////
// const myCat = new Cat("Milo");
// const myDog = new Dog("Max");

// myCat.showName();
// myCat.eating();

// myDog.showName();
// myDog.walking()

// //----------------------------------------------------------------------
class Animal {
    private name: string;

    constructor(name: string) {
        this.name = name;
    }

    showName(): void {
        console.log(this.name);
    }

    speaking(): void {
        console.log("######################################");
    }
}

/////////////////////////////////////////////
class Cat extends Animal {
    constructor(name: string) {
        super(name);
    }

    eating(): void {
        console.log("the cat eating");
    }

    speaking(): void {
        console.log(`the cat is talking`);
    }
}

/////////////////////////////////////////////
class Dog extends Animal {
    constructor(name: string) {
        super(name);
    }

    walking(): void {
        console.log("the dog walking");
    }


}

/////////////////////////////////////////////
const myCat = new Cat("Milo");
const myDog = new Dog("Max");

myCat.showName();
myCat.eating();
myCat.speaking();

myDog.showName();
myDog.walking();
myDog.speaking();
