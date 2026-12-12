import React, { useState } from "react";
import Login from "./Login";
import Register from "./Register";

const Comp13CustomHook2 = () => {
  const [accountig,setAccountig]=useState(false);

  const changeLable=()=>{
    return accountig ? "Register": "Login";
  }


  return <div>
      {accountig ? <Register/>: <Login/>}
      <button onClick={()=> setAccountig(!accountig)}>{changeLable()}</button>
  </div>;
};

export default Comp13CustomHook2;
