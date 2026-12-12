import React, { Component } from "react";

class TestState2 extends Component {
  constructor() {
    super();
    this.state = {
      flag:true
    }
  }

  changeState=() => {
    const {flag}=this.state;
    this.setState({
      flag:!flag
    })
  }

  render() {
    const {flag}=this.state;
    const {title,children}=this.props
    return (
      <>
        <h1>{title}</h1>
        {
          flag ? 
          (
            <>
              <div>
                {children}
              </div>
              <button onClick={this.changeState}>Hide</button>
            </>
          )
          :
          (
            <button onClick={this.changeState}>Show</button>
          )
        }

      </>
    );
  }
}

export default TestState2;
