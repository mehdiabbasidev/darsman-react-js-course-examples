import React, { Component } from "react";
import TestState from './components/TestState2'

class App extends Component {
  render() {
    return (
      <>
        <TestState title="title_1">Lorem ipsum dolor, sit amet consectetur adipisicing elit. Unde inventore eius harum.</TestState>
        <TestState title="title_2">Lorem ipsum dolor sit amet consectetur adipisicing elit. Neque omnis facere nemo similique ad asperiores qui voluptate autem ratione velit.</TestState>
        <TestState title="title_3">Lorem ipsum dolor sit amet consectetur adipisicing elit. Beatae inventore perferendis vel harum, explicabo quia!</TestState>
      </>
    );
  }
}

export default App;