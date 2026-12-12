import React from "react";
import Comp1 from "./components/Comp1";
import Comp2 from "./components/Comp2";
import Comp3 from "./components/Comp3";

class App1 extends React.Component {
  render() {
    return (
      <>
        <Comp2 />
        <Comp1 />
        <Comp3 />
      </>
    );
  }
}

export default App1;
