import React from "react";
import Cookies from "universal-cookie";

const RemoveCookies = () => {
  const cookies = new Cookies();
  const clickHandler = () => {
    cookies.remove("myName");
    alert("Cookies deleted...")
  };
  return (
    <div>
      <h1>RemoveCookies</h1>
      <button onClick={clickHandler}>Remove Cookies</button>
    </div>
  );
};

export default RemoveCookies;
