import React, { Component } from "react";
import "../styles/style.scss"


class Comp1 extends Component {
  constructor() {
    super();
    this.state = { name: "mehdi" };
    this.clickHandler2=this.clickHandler2.bind(this);
  }

  clickHandler1() {
    console.log("clickHandler1");
  }

  clickHandler2() {
    console.log("clickHandler2");
    console.log(this.state.name);
  }


  clickHandler3=() =>{
    console.log("clickHandler3");
    console.log(this.state.name);
  }

  clickHandler4=(event) =>{
    console.log("clickHandler4");
    console.log(this.state.name);
    console.log(event.target);
  }


  clickHandler5=(event,x,y) =>{
    console.log("clickHandler5");
    console.log(this.state.name);
    console.log(event.target);
    console.log(x+y);
  }


  render() {
    return (
      <>
        <button onClick={this.clickHandler1}>Click1</button>
        <button onClick={this.clickHandler2}>Click2</button>
        <button onClick={this.clickHandler3}>Click3</button>
        <button onClick={this.clickHandler4}>Click4</button>
        <button onClick={(event)=> this.clickHandler5(event,100,200)}>Click5</button>
      </>
    );
  }
}

export default Comp1;

// import React from "react";

// function clickHandler1(){
//   alert("clickHandler1");
// }

// function Comp1() {
//   return (
//     <>
//       <button onClick={clickHandler1}>Click</button>
//     </>
//   );
// }

// export default Comp1;
