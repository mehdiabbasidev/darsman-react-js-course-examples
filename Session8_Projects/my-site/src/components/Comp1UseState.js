import React, { useState } from "react";
import style from "../styles/style.module.css";

const Comp1UseState = () => {
  const [name, setName] = useState("mehdi");
  const [age, setAge] = useState(43);
  const [flag, setFlag] = useState(false);
  const [number, setNumber] = useState(100);
  const [numbers, setNumbers] = useState([1, 2, 3, 4, 5, 6, 7]);
  const [person, setPerson] = useState({
    name: "sara",
    family: "ahmadi",
    age: 18,
    city: "tehran",
  });

  const changeInfoHandler = () => {
    setName("Ali Reza");
    setAge(23);
    setFlag(!flag);
    setNumber((prevNumber) => prevNumber + 1);

    const x = Math.floor(Math.random() * 100);
    setNumbers([x, ...numbers]);

    setPerson({
      ...person,
      family: "rezaie",
      age: 100,
    });
  };


const changePersonHandler=(event)=>{
  setPerson({...person,[event.target.name]:event.target.value});
}

  return (
    <>
      <div>Name : {name}</div>
      <div>Age : {age}</div>
      <div>Flag : {flag ? "Yes" : "No"} </div>
      <div>Number : {number}</div>

      <div>
        Numbers :
        <ul>
          {numbers.map((num) => (
            <li>{num}</li>
          ))}
        </ul>
      </div>

      <div className={style["person-info"]}>
        Name : {person.name} <br />
        Family : {person.family} <br />
        Age : {person.age} <br />
        City : {person.city} <br />
        <br />
        <div>
          name :{" "}
          <input
            type="text"
            name="name"
            value={person.name}
            onChange={(event)=> setPerson({...person,name:event.target.value})}
          />{" "}
          <br />
          <br />
          family :{" "}
          <input
            type="text"
            name="family"
            value={person.family}
            onChange={changePersonHandler}
          />{" "}
          <br />
          <br />
          age :{" "}
          <input
            type="number"
            name="age"
            value={person.age}
            onChange={changePersonHandler}
          />{" "}
          <br />
          <br />
          city :{" "}
          <input
            type="text"
            name="city"
            value={person.city}
            onChange={changePersonHandler}
          />{" "}
          <br />
          <br />
        </div>
      </div>

      <button onClick={changeInfoHandler}>Change Name</button>
    </>
  );
};

export default Comp1UseState;
