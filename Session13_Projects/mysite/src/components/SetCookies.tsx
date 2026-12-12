import React, { useState } from "react";
import Cookies from "universal-cookie";

const SetCookies = () => {
  const cookies = new Cookies();

  const [name, setName] = useState<string>("");
  const changeHandler = (event: React.ChangeEvent<HTMLInputElement>) => {
    setName(event.target.value);
  };

  const clickHandler=()=>{
    cookies.set("myName",name);
    alert("set cookies...")
  }
  return (
    <div>
      <h1>setCookies</h1>
      <h2>Name: {name}</h2>
      <input type="text" value={name} onChange={changeHandler} />
      <button onClick={clickHandler}>Set Name to Cookies</button>
    </div>
  );
};

export default SetCookies;
