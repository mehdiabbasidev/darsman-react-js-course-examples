import React, { Component } from "react";

class Comp5 extends Component {
  render() {
    const name = "Mehdi";
    const age=43;
    const ulStyle={
        backgroundColor:"yellow",
        fontSize:"1.2rem",
        width:"150px",
    };
    return (
      <>
        <ul style={ulStyle}>
          <li>{name}_{age}</li>
          <li>{name}_{age}</li>
          <li>{name}_{age}</li>
        </ul>
      </>
    );
  }
}

export default Comp5;
