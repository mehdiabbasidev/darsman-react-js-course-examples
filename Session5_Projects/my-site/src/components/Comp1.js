import React, { Component } from "react";

class Comp1 extends Component {
  constructor(props) {
    super(props);
    this.state = {
      name: "Mehdi",
    };
  }

  // static getDerivedStateFromProps(){
  //   console.log("getDerivedStateFromProps Called...")
  //   return null;
  // }

  changeNameHandler = () => {
    this.setState({ name: "Sara" });
  };

  render() {
    return (
      <div style={{ margin: "10px", border: "1px solid #000", padding: "5px",width:"200px" }}>
        <h3>Name is : {this.state.name}</h3>
        <button onClick={this.changeNameHandler}>Change Name</button>
      </div>
    );
  }

  // componentDidMount() {
  //   setTimeout(() => {
  //     this.setState({ name: "Ali" });
  //   }, 3000);
  // }


  
  // shouldComponentUpdate(){
  //   return true;
  // }

  getSnapshotBeforeUpdate(prevProps, prevState) {
    console.log("Prev Name : " + prevState.name);
    return null;
  }

  componentDidUpdate() {
    console.log("Current Name : " + this.state.name);
  }


  componentWillUnmount() {
    alert("Component Removed...");
  }
}

export default Comp1;
