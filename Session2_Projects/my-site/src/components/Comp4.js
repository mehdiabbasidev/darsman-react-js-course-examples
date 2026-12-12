import React from "react";
import mystyle from "../styles/comp4.module.css"
import Comp5 from "./Comp5";

const Comp4 = () => {
  return (
    <>
      <div className={mystyle.box}>
        <h1>Mehdi Abbasi</h1>
        <Comp5/>
      </div>
    </>
  );
};

export default Comp4;
