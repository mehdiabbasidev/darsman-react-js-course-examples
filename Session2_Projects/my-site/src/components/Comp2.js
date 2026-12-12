import React, { Component } from "react";

class Comp2 extends Component {
  style1 = { background: "red", color: "#ff0" };
  render() {
    return (
      <>
        <h1 style={this.style1}>Hello</h1>
      </>
    );
  }
}

export default Comp2;
