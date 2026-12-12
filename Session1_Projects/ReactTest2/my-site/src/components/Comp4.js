import React, { Component } from "react";

class Comp4 extends Component {
  render() {
    const name = "Mehdi";
    const age=43;
    const obj={job:'Teacher'};
    const x=20;
    return (
      <>
        <ul>
          <li>{name}_{age}</li>
          <li>{name}_{age}</li>
          <li>{name}_{age}</li>
          <li>{name}_{age} : {obj.job}</li>
          <li>{x+1000} - {5*5}</li>
        </ul>
      </>
    );
  }
}

export default Comp4;
