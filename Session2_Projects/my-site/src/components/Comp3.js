import React from "react";
import Radium from 'radium'

const style1={
    backgroundColor:"yellow",
    color:"blue",
    border:"1px solid #ccc",
    padding:"5px",
    margin:"5px",
    ":hover":{
        color:"black",
        backgroundColor:"red"
    }
}

const Comp3 = () => {
  return (
    <>
      <h1 style={style1}>Mehdi Abbasi Darsman.com</h1>
    </>
  );
};

export default Radium(Comp3);
