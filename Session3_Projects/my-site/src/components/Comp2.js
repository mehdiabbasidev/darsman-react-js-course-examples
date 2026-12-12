import React, { Component } from "react";
import "../styles/style.scss";

class Comp2 extends Component {
  constructor(props) {
    super(props);
    this.state = {
      name: "",
      city: "malayer",
      gender: "male",
      color: "#00fc12",
    };
  }

  nameChangeHandler = (event) => {
    this.setState({ name: event.target.value.toUpperCase() });
  };

  cityChangeHandler = (event) => {
    this.setState({ city: event.target.value });
  };

  genderChangeHandler = (event) => {
    this.setState({ gender: event.target.value });
  };

  colorChangeHandler = (event) => {
    this.setState({ color: event.target.value });
  };

  submitHandler=(event)=>{
    event.preventDefault();
    console.log(this.state.name);
    console.log(this.state.city);
    console.log(this.state.gender);
    console.log(this.state.color);
  }



  render() {
    const { name, city, gender, color}=this.state;
    return (
      <form onSubmit={this.submitHandler}>
        <div className="form-control">
          Name :{" "}
          <input
            type="text"
            value={name}
            onChange={this.nameChangeHandler}
          />
          <p>{name}</p>
        </div>

        <div className="form-control">
          City :
          <select value={city} onChange={this.cityChangeHandler}>
            <option value="tehran">تهران</option>
            <option value="malayer">ملایر</option>
            <option value="hamedan">همدان</option>
            <option value="arak">اراک</option>
            <option value="shiraz">شیراز</option>
          </select>
          <p>{city}</p>
        </div>

        <div className="form-control">
          Gender :
          <input
            type="radio"
            name="gender"
            value="male"
            onChange={this.genderChangeHandler}
            checked={gender === "male"}
          />
          male
          <input
            type="radio"
            name="gender"
            value="female"
            onChange={this.genderChangeHandler}
            checked={gender === "female"}
          />
          female
          <p>{gender}</p>
        </div>

        <div className="form-control">
          <input
            type="color"
            value={color}
            onChange={this.colorChangeHandler}
          />
          <p style={{color:`${color}`}}>{color}</p>
        </div>

        <div className="form-control">
          <input type="submit" value="Register" />
        </div>
      </form>
    );
  }
}

export default Comp2;
