import React, { useState, useRef, useEffect } from "react";

const Comp11UseRef = () => {
  const inputRef = useRef();

  const [name, setName] = useState("");

  useEffect(() => {
    inputRef.current.focus();
  }, []);

  return (
    <div>
      Name : {name}
      <br />
      <input
        type="text"
        value={name}
        onChange={(event) => setName(event.target.value)}
        ref={inputRef}
      />
    </div>
  );
};

export default Comp11UseRef;
