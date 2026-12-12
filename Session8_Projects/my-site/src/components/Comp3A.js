import React,{useContext} from "react";
import Comp4B from "./Comp4B";
import { TestContext } from "./Comp4B";

const Comp3A = () => {
  return (
    <>
      <Comp4B/>
      <h1>Test is : {useContext(TestContext)}</h1>
    </>
  );
};

export default Comp3A;
