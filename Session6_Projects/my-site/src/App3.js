import React, { Component } from "react";
import CompAxios from "./components/Comp6Axios";
import style from "./styles/style.module.css";

class App2 extends Component {
  render() {
    return (
      <div className={style.box1}>
        <CompAxios/>
      </div>
    );
  }
}

export default App2;
