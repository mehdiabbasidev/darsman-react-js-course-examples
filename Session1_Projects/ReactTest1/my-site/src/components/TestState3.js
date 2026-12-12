import React, { Component } from "react";

class TestState3 extends Component {
  constructor() {
    super();
    this.state = {
      counter: 0,
    };
  }

//   countUp = () => {
//     this.setState({ counter: this.state.counter + 1 }, () => {
//       console.log(this.state.counter);
//     });
//   };


countUp = () => {
    this.setState(
        (pervState)=>({
        counter: pervState.counter + 1
    }));
  };




  countFiveUp = () => {
    this.countUp();
    this.countUp();
    this.countUp();
    this.countUp();
    this.countUp();
  };

  render() {
    const { counter } = this.state;
    return (
      <>
        <h1>Counter : </h1>
        <h3>{counter}</h3>
        <button onClick={this.countUp}>Count Up</button>
        <button onClick={this.countFiveUp}>Count Five Up</button>
      </>
    );
  }
}

export default TestState3;
