import React, { Component } from "react";

class PropsTest1 extends Component {
  render() {
    const divStyle = {
      width: "200px",
      height: "150px",
      border: "1px solid #ccc",
      padding: "5px",
      margin: "10px",
    };
    return (
      <>
        <div style={divStyle}>
          <h3>{this.props.name}</h3>
          <h3>{this.props.family}</h3>
          <h3>{this.props.age}</h3>
        </div>
      </>
    );
  }
}

export default PropsTest1;
