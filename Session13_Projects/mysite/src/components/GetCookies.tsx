import React, { useState } from "react";
import Cookies from "universal-cookie";

const GetCookies = () => {
  const [name, setName] = useState<string>("");
  const cookies = new Cookies();
  const clickHandler = () => {
    setName(cookies.get("myName"))
  };
  return (
    <div>
      <h1>GetCookies</h1>
      <h2>name : {name}</h2>
      <button onClick={clickHandler}>Get Name from Cookies</button>
    </div>
  );
};

export default GetCookies;
