import React, { Component } from "react";

class PropsTest2 extends Component {
  render() {
    const divStyle = {
      width: "500px",
      height: "200px",
      border: "1px solid #ccc",
      padding: "5px",
      margin: "10px",
    };

    const {name,family,age,children}=this.props;
    return (
      <>
        {console.log(this.props)}
        <div style={divStyle}>
          <h3>{name}</h3>
          <h3>{family}</h3>
          <h3>{age}</h3>
          <p>{children}</p>
        </div>
      </>
    );
  }
}

export default PropsTest2;
