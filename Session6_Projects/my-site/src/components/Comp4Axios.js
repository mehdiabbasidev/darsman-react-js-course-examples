import React, { Component } from "react";
import style from "../styles/style.module.css";
import axios from "axios";

class Comp4Axios extends Component {
  constructor(props) {
    super(props);
    this.state = {
      id: 0,
      title: "",
      body: "",
    };
  }

  inputChangeHandler = (event) => {
    this.setState({ [event.target.name]: event.target.value });
  };

  updatePostHandler = () => {
    axios
      .patch(`https://jsonplaceholder.typicode.com/posts/${this.state.id}`, {
        title: this.state.title,
      })
      .then((response) => console.log(response));
  };

  render() {
    const { id, title, body } = this.state;
    return (
      <div>
        <div className={style["form-control"]}>
          Post Id :{" "}
          <input
            name="id"
            type="number"
            value={id}
            onChange={this.inputChangeHandler}
          />
        </div>
        <div className={style["form-control"]}>
          Post Title :{" "}
          <input
            name="title"
            type="text"
            value={title}
            onChange={this.inputChangeHandler}
          />
        </div>

        <div className={style["form-control"]}>
          Post Body:
          <textarea
            name="body"
            value={body}
            onChange={this.inputChangeHandler}
          />
        </div>
        <div className={style["form-control"]}>
          <button onClick={this.updatePostHandler}>Update Post</button>
        </div>
      </div>
    );
  }
}

export default Comp4Axios;
