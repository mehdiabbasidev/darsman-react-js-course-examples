import React, { useState } from "react";
import "../styles/style.css";

const Animation1 = () => {
  const [btnOpacity, setBtnOpacity] = useState<number>(1);
  const [btnScale, setBtnScale] = useState<number>(1);
  const [rotateState, setRotateState] = useState<boolean>(false);

  const transitionStyle = {
    transition: "all 1s ease-out",
  };

  const btnShowHide = () => {
    setBtnOpacity(btnOpacity === 1 ? 0 : 1);
  };

  const btnChangeScale = () => {
    setBtnScale(btnScale === 1 ? 1.2 : 1);
  };

  const btnRotate = () => {
    setRotateState(rotateState=>!rotateState);
  };

  return (
    <>
      <h2 className="title2">CSS Transform and CSS Transition</h2>
      <div
        className={`box1 ${rotateState ? "boxrotate" : null}`}
        style={{
          ...transitionStyle,
          opacity: btnOpacity,
          transform: `scale(${btnScale})`,
        }}
      >
        Animation1
      </div>
      <div className="box-button">
        <button onClick={btnChangeScale}>
          {btnScale === 1 ? "Zoom In" : "Zoom Out"}
        </button>
        <button onClick={btnShowHide}>
          {btnOpacity === 1 ? "Hide" : "Show"}
        </button>
        <button onClick={btnRotate}>Rotate</button>
      </div>
    </>
  );
};

export default Animation1;
