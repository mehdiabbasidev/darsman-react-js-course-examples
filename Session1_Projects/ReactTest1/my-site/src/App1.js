import React, { Component } from "react";
import PropsTest from "./components/PropsTest2";

class App extends Component {
  state = {};
  render() {
    return (
      <>
        <PropsTest name="mehdi" family="abbasi" age="43">Lorem ipsum dolor sit.</PropsTest>
        <PropsTest name="ali" family="rezaie" age="23">Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis, cum.</PropsTest>
        <PropsTest name="reza" family="tavakoli"age="41">Lorem, ipsum dolor.</PropsTest>
      </>
    );
  }
}

export default App;
