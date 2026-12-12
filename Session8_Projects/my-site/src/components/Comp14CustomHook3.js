import React, { useState } from "react";
import { useLocalStorage } from "./hooks/useLocalStorage";

const Comp14CustomHook3 = () => {
  const [name, setName] = useLocalStorage("name", "");
  const [family, setFamily] = useLocalStorage("family", "");
  const [age, setAge] = useLocalStorage("age", 20);

  return (
    <div>
      Name :{" "}
      <input
        type="text"
        value={name}
        onChange={(event) => setName(event.target.value)}
      />
      <br />
      Family :{" "}
      <input
        type="text"
        value={family}
        onChange={(event) => setFamily(event.target.value)}
      />
      <br />
      Age :{age}
      <button onClick={()=> setAge(1000)}>Change Age</button>
    </div>
  );
};

export default Comp14CustomHook3;
