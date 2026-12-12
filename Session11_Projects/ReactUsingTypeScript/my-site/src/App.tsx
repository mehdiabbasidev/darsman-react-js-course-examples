import React from "react";
import Comp1 from "./components/Comp1";
import Comp2 from "./components/Comp2";
import Comp3 from "./components/Comp3";
import Person from "./dataTypes/types/Person";

const App = () => {
  const people: Person[] = [
    { id: 1, name: "Reza", family: "Abbasi" },
    { id: 2, name: "Ali", family: "Rezaie" },
    { id: 3, name: "Mohammad", family: "Ahmadi" },
  ];

  return (
    <>
      {/* <Comp1 /> */}
      {/* <Comp2 /> */}
      {/* <Comp3 name="mehdi" family="abbasi" avg={17.5}/> */}
      <Comp3 people={people} />
    </>
  );
};

export default App;
