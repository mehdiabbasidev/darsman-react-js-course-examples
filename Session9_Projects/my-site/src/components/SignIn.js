import React from "react";
import SignInStyle from "../styles/signin.module.css";
import { useFormik } from "formik"

const SignIn = () => {

  const form=useFormik({
    initialValues:{ username: "", password: "" },
    onSubmit:(values,{setSubmitting}) => {
      console.log(values);
      setTimeout(() => {
        setSubmitting(false)
      }, 4000);
    },
  
    validate:(values) => {
      const errors = {};
      if (!values.username) {
        errors.username = "نام کاربری نم یتواند خالی باشد"
      } else if (values.username.length < 4) {
        errors.username = "نام کاربری حداقل 4 کاراکتر باشد"
      }

      if (values.password.length < 4) {
        errors.password = "رمز عبور باید بیشتر از 4 کاراکتر باشد"
      }
      return errors;
    }
  });
  

  return (
    <>
            <form className={SignInStyle["form"]} onSubmit={form.handleSubmit}>
              <h1>Sign In</h1>
              <div className={SignInStyle["form-control"]}>
                <label htmlFor="username">User Name</label>
                <input type="text" name="username" value={form.values.username} onChange={form.handleChange} onBlur={form.handleBlur}/>
               {form.errors.username && form.touched.username && <span>{form.errors.username}</span> }


              </div>

              <div className={SignInStyle["form-control"]}>
                <label htmlFor="password">Password</label>
                <input type="password" name="password" value={form.values.password} onChange={form.handleChange} onBlur={form.handleBlur}/>
               {form.errors.password && form.touched.password && <span>{form.errors.password}</span> }

              </div>

              <div className={SignInStyle["form-control"]}>
                <button type="submit" disabled={form.isSubmitting}>
                  {form.isSubmitting ? <span>Loading...</span> : <span>Sign In</span>}
                </button>
              </div>
            </form>

    </>
  );
};

export default SignIn;

















// import React from "react";
// import SignInStyle from "../styles/signin.module.css";
// import { Formik, Form, Field, ErrorMessage } from "formik"

// const SignIn = () => {
//   return (
//     <>
//       <Formik
//         initialValues={{ username: "", password: "" }}
        
//         onSubmit={(values,{setSubmitting}) => {
//           console.log(values);
//           setTimeout(() => {
//             setSubmitting(false)
//           }, 4000);
//         }}

//         validate={(values) => {
//           const errors = {};
//           if (!values.username) {
//             errors.username = "نام کاربری نم یتواند خالی باشد"
//           } else if (values.username.length < 4) {
//             errors.username = "نام کاربری حداقل 4 کاراکتر باشد"
//           }

//           if (values.password.length < 4) {
//             errors.password = "رمز عبور باید بیشتر از 4 کاراکتر باشد"
//           }
//           return errors;
//         }}
//       >
//         {
//           ({isSubmitting})=>(
//             <Form className={SignInStyle["form"]}>
//               <h1>Sign In</h1>
//               <div className={SignInStyle["form-control"]}>
//                 <label htmlFor="username">User Name</label>
//                 <Field type="text" name="username" />
//                 <ErrorMessage name="username" > 
//                   {(errorMsg)=><h2 style={{color:"green"}}>{errorMsg}</h2>}
//                 </ErrorMessage>

//               </div>

//               <div className={SignInStyle["form-control"]}>
//                 <label htmlFor="password">Password</label>
//                 <Field type="password" name="password" />
//                 <ErrorMessage name="password" component="span" />
//               </div>

//               <div className={SignInStyle["form-control"]}>
//                 <button type="submit" disabled={isSubmitting}>
//                   {isSubmitting ? <span>Loading...</span> : <span>Sign In</span>}
//                 </button>
//               </div>
//             </Form>
//           )
//         }
//       </Formik>
//     </>
//   );
// };

// export default SignIn;













// import React from "react";
// import SignInStyle from "../styles/signin.module.css";
// import { Formik, Form, Field, ErrorMessage } from "formik"

// const SignIn = () => {
//   return (
//     <>
//       <Formik
//         initialValues={{ username: "", password: "" }}
       
       
//         onSubmit={(values) => {
//           console.log(values);
//         }}


//         validate={(values) => {
//           const errors = {};
//           if (!values.username) {
//             errors.username = "نام کاربری نم یتواند خالی باشد"
//           } else if (values.username.length < 4) {
//             errors.username = "نام کاربری حداقل 4 کاراکتر باشد"
//           }

//           if (values.password.length < 4) {
//             errors.password = "رمز عبور باید بیشتر از 4 کاراکتر باشد"
//           }
//           return errors;
//         }}
//       >
//         <Form className={SignInStyle["form"]}>
//           <h1>Sign In</h1>
//           <div className={SignInStyle["form-control"]}>
//             <label htmlFor="username">User Name</label>
//             <Field type="text" name="username" />
//             <ErrorMessage name="username" > 
//               {(errorMsg)=><h2 style={{color:"green"}}>{errorMsg}</h2>}
//             </ErrorMessage>

//           </div>

//           <div className={SignInStyle["form-control"]}>
//             <label htmlFor="password">Password</label>
//             <Field type="password" name="password" />
//             <ErrorMessage name="password" component="span" />
//           </div>

//           <div className={SignInStyle["form-control"]}>
//             <button type="submit">Sign In</button>
//           </div>
//         </Form>
//       </Formik>
//     </>
//   );
// };

// export default SignIn;



























// import React from "react";
// import SignInStyle from "../styles/signin.module.css";
// import { Formik, Form, Field } from "formik"

// const SignIn = () => {
//   return (
//     <>
//       <Formik
//         initialValues={{ username: "", password: "" }}
//         onSubmit={(values) => {
//           console.log(values);
//         }}

//         validate={(values) => {
//           const errors = {};
//           if (!values.username) {
//             errors.username = "نام کاربری نم یتواند خالی باشد"
//           } else if (values.username.length < 4) {
//             errors.username = "نام کاربری حداقل 4 کاراکتر باشد"
//           }

//           if (values.password.length < 4) {
//             errors.password = "رمز عبور باید بیشتر از 4 کاراکتر باشد"
//           }
//           return errors;
//         }}
//       >
//         {
//           ({errors,touched}) => (
//             <Form className={SignInStyle["form"]}>
//               <h1>Sign In</h1>
//               <div className={SignInStyle["form-control"]}>
//                 <label htmlFor="username">User Name</label>
//                 <Field type="text" name="username" />
//                 {errors.username && touched.username && <span>{errors.username}</span>}
//               </div>

//               <div className={SignInStyle["form-control"]}>
//                 <label htmlFor="password">Password</label>
//                 <Field type="password" name="password" />
//                 {errors.password && touched.password && <span>{errors.password}</span>}
//               </div>

//               <div className={SignInStyle["form-control"]}>
//                 <button type="submit">Sign In</button>
//               </div>
//             </Form>
//           )
//         }

//       </Formik>
//     </>
//   );
// };

// export default SignIn;






































// import React from "react";
// import SignInStyle from "../styles/signin.module.css";
// import { Formik } from "formik"

// const SignIn = () => {
//   return (
//     <>
//       <Formik
//         initialValues={{ username: "mehdi", password: "123" }}
//         onSubmit={(values)=>{
//           console.log(values);
//         }}

//       >
//         {
//           ({values,handleChange,handleSubmit}) => (
//             <form className={SignInStyle["form"]} onSubmit={handleSubmit}>
//               <h1>Sign In</h1>
//               <div className={SignInStyle["form-control"]}>
//                 <label htmlFor="username">User Name</label>
//                 <input type="text" name="username" value={values.username} onChange={handleChange}/>
//                 <span>Error Message</span>
//               </div>
//               <div className={SignInStyle["form-control"]}>
//                 <label htmlFor="password">Password</label>
//                 <input type="password" name="password" value={values.password} onChange={handleChange}/>
//                 <span>Error Message</span>
//               </div>
//               <div className={SignInStyle["form-control"]}>
//                 <button type="submit">Sign In</button>
//               </div>
//             </form>
//           )
//         }

//       </Formik>
//     </>
//   );
// };

// export default SignIn;
