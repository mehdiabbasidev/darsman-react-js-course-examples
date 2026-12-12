import React, { Component } from "react";
import Comp1 from "./components/Comp1";
import style from "./styles/style.module.css";

class App1 extends Component {
  render() {
    return (
      <div className={style.box1}>
        <Comp1 />
      </div>
    );
  }
}

export default App1;
