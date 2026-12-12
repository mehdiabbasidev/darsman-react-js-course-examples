import React, { Component } from "react";
import Food from "./Food";
import "../styles/foods.css";
import f1 from "../images/f1.jpg";
import f2 from "../images/f2.jpg";
import f3 from "../images/f3.jpg";
import f4 from "../images/f4.jpg";
import f5 from "../images/f5.png";

class Foods extends Component {
  render() {
    return (
      <div className="foods-container">
        <Food img={f1} title="Title1">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Inventore,
          autem.
        </Food>
        <Food img={f2} title="Title2">
          Lorem ipsum dolor sit amet consectetur adipisicing elit.
        </Food>
        <Food img={f3} title="Title3">
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Cupiditate
          assumenda aliquid soluta.
        </Food>
        <Food img={f4} title="Title4">
          Lorem ipsum dolor sit amet consectetur adipisicing.
        </Food>
        <Food img={f5} title="Title5">
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Quae.
        </Food>
        <Food img={f4} title="Title4">
          Lorem ipsum dolor sit amet consectetur adipisicing.
        </Food>
      </div>
    );
  }
}

export default Foods;
