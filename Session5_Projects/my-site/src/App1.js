import React, { Component } from "react";
import Comp1 from "./components/Comp1";

class App1 extends Component {
  constructor(props) {
    super(props);
    this.state = {
      flag: true,
    };
  }

  changeFlagHandler = () => {
    this.setState({ flag: !this.state.flag });
  };

  render() {
    return (
      <>
        <h1>App1</h1>
        {this.state.flag && <Comp1 />}
        <button onClick={this.changeFlagHandler}>change Flag Handler</button>
      </>
    );
  }
}

export default App1;
