import React, { useState, useEffect } from "react";

const Comp2UseEffect = () => {
  const [number, setNumber] = useState(0);
  const [number2, setNumber2] = useState(0);
  const [name, setName] = useState("Mehdi");

//   useEffect(() => {
//     console.log(number);
//   });


//   useEffect(() => {
//     console.log(number);
//   },[]);

//   useEffect(() => {
//     console.log(number);
//   },[name,number]);

  useEffect(() => {
    console.log(number);
    return () => {console.log("The End...")}
  },[]);


  return (
    <>
      <h1>Number : {number}</h1>
      <button onClick={() => setNumber((prevNumber) => prevNumber + 1)}>
        Count Up
      </button>

      <h1>Number2 : {number2}</h1>
      <button onClick={() => setNumber2((prevNumber) => prevNumber + 1)}>
        Count Up
      </button>

      <h2>Name : {name}</h2>
      <button onClick={()=>setName("Ali Reza")}>Change Name</button>
    </>
  );
};

export default Comp2UseEffect;
