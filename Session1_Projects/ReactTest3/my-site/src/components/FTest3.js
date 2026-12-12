import React from "react";

const FTest3 = ({ name, family, age, children }) => {
  return (
    <>
      <ul>
        <li>Name : {name}</li>
        <li>Family : {family}</li>
        <li>Age : {age}</li>
        <li>Description : {children}</li>
      </ul>
    </>
  );
};

export default FTest3;
