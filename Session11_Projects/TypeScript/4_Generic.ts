// function fun1<T>(value :T):T{
//     return value
// }

// console.log(fun1("Ali"));
// console.log(fun1(1000));
// console.log(fun1(true));



// //----------------------------------------------------------------------
// function fun2<T>(value :T):T{
//     console.log("typeof : "+typeof(value));
//     if(typeof value ==='number'){
//         console.log("#############################");
//     }
//     return value;
// }

// console.log(fun2("Ali"));
// console.log(fun2(1000));
// console.log(fun2(true));


// //----------------------------------------------------------------------
// function fun3<T,S>(x:T,y:T,z:S) {
//     console.log(x);
//     console.log(y);
//     console.log(z);
// }


// fun3("ali","rezaie",23);
// fun3(300,100,400);



//----------------------------------------------------------------------
class Test<T>{
    private content: T;
    constructor(x: T) {
        this.content = x;
    }

    getContent(): T {
        return this.content;
    }

    setContent(value:T):void{
        this.content=value;
    }
}


let t1=new Test<string>("ali");
console.log(t1.getContent());


let t2=new Test<number>(30000);
console.log(t2.getContent());



let t3=new Test(true);
console.log(t3.getContent());




