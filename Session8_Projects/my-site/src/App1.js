import React, { useState } from "react";
// import Comp1UseState from "./components/Comp1UseState";
// import Comp2UseEffect from "./components/Comp2UseEffect";
import Comp3A from "./components/Comp3A";

export const NameContext = React.createContext();
export const FamilyContext = React.createContext();
export const AgeContext = React.createContext();

export default function App1() {
  const [flag, setFlag] = useState(true);
  return (
    <>
      <NameContext.Provider value="Ali">
        <FamilyContext.Provider value="Rezaie">
          <AgeContext.Provider value={45}>
            <Comp3A />
          </AgeContext.Provider>
        </FamilyContext.Provider>
      </NameContext.Provider>
    </>

    // <>
    //   {flag && <Comp2UseEffect />}
    //   <br />
    //   <button onClick={() => setFlag(false)}>Remove Comp</button>
    // </>
  );
}
