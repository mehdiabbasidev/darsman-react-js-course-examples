import React, { Component } from "react";
import style from "../styles/style.module.css";
import { Routes, Route, Link, Outlet } from "react-router-dom";

class Accounting extends Component {
  render() {
    return (
      <div className={style["component-box"]}>
        <h1>Accounting</h1>
        <ul>
          <li>
            <Link to="register">Register</Link>
          </li>
          <li>
            <Link to="login">Login</Link>
          </li>
        </ul>

        <div className={style["forms-box"]}>
          {<Outlet />}

          {/* <Routes>
            <Route path="register" element={<Register />}></Route>
            <Route path="login" element={<Login />}></Route>
          </Routes> */}
        </div>
      </div>
    );
  }
}

export default Accounting;
