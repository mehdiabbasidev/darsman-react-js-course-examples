import React, { useState, useEffect } from "react";
import registerStyle from "../styles/register.module.css";
import { validate } from "./validate";


const SignUp = () => {
  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    accept: false
  });

  const [errors, setErrors] = useState({});

  const [touched, setTouched] = useState({
    name: false,
    email: false,
    password: false,
    confirmPassword: false,
    accept: false
  });

  useEffect(() => {
    setErrors(validate(data));
  }, [data, touched]);

  const changeHandler = (event) => {
    setData({ ...data, [event.target.name]: event.target.value });
  }

  const checkedChangeHandler = (event) => {
    setData({ ...data, [event.target.name]: event.target.checked })
  }

  const blurHandler = (event) => {
    setTouched({ ...touched, [event.target.name]: true });
  }

  const submitHandler = (event) => {
    event.preventDefault();
    if (!Object.keys(errors).length) {
      console.log("successfully");
    } else {
      console.log("Failed");
      setTouched({
        name: true,
        email: true,
        password: true,
        confirmPassword: true,
        accept: true
      });
    }
  }




  return (
    <>
      <div className={registerStyle["background"]}>
        <div className={registerStyle["shape"]}></div>
        <div className={registerStyle["shape"]}></div>
      </div>
      <form onSubmit={submitHandler} noValidate>
        <h3>Register</h3>

        <label>Name</label>
        <input type="text" placeholder="Name" id="name" name="name" value={data.name} onChange={changeHandler} onBlur={blurHandler} />
        {errors.name && touched.name && <span className={registerStyle["validate-error"]}>{errors.name}</span>}




        <label>Emaile</label>
        <input type="email" placeholder="Email" id="email" name="email" value={data.email} onChange={changeHandler} onBlur={blurHandler} />
        {errors.email && touched.email && <span className={registerStyle["validate-error"]}>{errors.email}</span>}

        <label>Password</label>
        <input
          type="password"
          placeholder="Password"
          id="password"
          name="password" value={data.password} onChange={changeHandler} onBlur={blurHandler}
        />
        {errors.password && touched.password && <span className={registerStyle["validate-error"]}>{errors.password}</span>}

        <label>Confirm Password</label>
        <input
          type="password"
          placeholder="Confirm Password"
          id="confirm-password"
          name="confirmPassword" value={data.confirmPassword} onChange={changeHandler} onBlur={blurHandler}
        />
        {errors.confirmPassword && touched.confirmPassword && <span className={registerStyle["validate-error"]}>{errors.confirmPassword}</span>}


        <div>
          <input type="checkbox" id="accept" name="accept" value={data.accept} onChange={checkedChangeHandler} onBlur={blurHandler} />
          <span className={registerStyle["accept-lable"]}>
            I accept terms and conditions
          </span>
        </div>
        {errors.accept && touched.accept && <span className={registerStyle["validate-error"]}>{errors.accept}</span>}

        <button type="submit">Register</button>
      </form>
    </>
  );
};

export default SignUp;
