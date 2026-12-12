import React, { Component } from "react";

class TestState1 extends Component {
  constructor() {
    super();
    this.state = {
      name: "mehdi",
      family: "abbasi",
      age: 23,
    };
  }

  changePersonInfo=()=>{
    this.setState(
        {
            name:"ali",
            family:"rezaie",
            age:44
        }
    );
  }

  render() {
    const { name, family, age } = this.state;
    return (
      <>
        <ul>
          <li>{name}</li>
          <li>{family}</li>
          <li>{age}</li>
        </ul>
        <button onClick={this.changePersonInfo}>Change</button>
      </>
    );
  }
}

export default TestState1;
