import React, { Component } from "react";
import Comp5 from "./components/Comp5";

class App2 extends Component {
  render() {
    const divStyle={
        display: 'flex',
        justifyContent:'space-around'
      };
    return (
      <div style={divStyle}>
        <Comp5 />
        <Comp5 />
        <Comp5 />
      </div>
    );
  }
}

export default App2;
