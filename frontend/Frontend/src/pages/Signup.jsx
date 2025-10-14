

// import React, { useState } from 'react'
// import { Link, useNavigate } from 'react-router-dom'
// import axios from 'axios'
// import Errorpage from './Errorpage'
// import { useSelector } from 'react-redux'
// // import { ToastContainer, toast } from 'react-toastify';
// // import 'react-toastify/disr/ReactToastify.min.css';
// const Signup = () => {
//    const isloggedin=useSelector((state)=>state.auth.isloggedin)
//   // starting me sb empty h 
//   const[value,setvalues]=useState({
//     username:"",
//     email:"",
//     password:"",
//   })

//   const navigate=useNavigate();
//   // change fn hoga jo name or values lega target me se or set krdega ..value=>prec avaiable
//   const change=(e)=>{
//     const{name,value: fieldValue}=e.target;
// setvalues({...value,
//   // jo ab change horha h 
//    [name]: fieldValue
// })
//   }

//   const submit = async () => {
//   try {
//     if (!value.username || !value.email || !value.password) {
//       alert("All fields are required");
//       return;
//     }

//     const response = await axios.post(
//       "http://localhost:1000/api/v1/sign-up",
//       value
//     );
//     alert(response.data.message); // "signup successfully"
//     navigate("/login");
//   } catch (error) {
//     if (error.response) {
//       alert(error.response.data.message); // show backend validation msg
//     } else {
//       console.error(error);
//     }
//   }
// };

//   return (
//     <>{isloggedin?<Errorpage/>: <div className="bg-zinc-900 min-h-screen flex justify-center items-center px-4 sm:px-6 py-8">
//       {/* <ToastContainer/> */}
//       <div className="bg-zinc-800 rounded-lg px-6 py-6 w-full sm:w-5/6 md:w-3/6 lg:w-2/6">
//         <h2 className="text-2xl text-zinc-200 text-center">Sign Up</h2>

//         <div className="mt-6 space-y-4">
//           {/* Username */}
//           <div>
//             <label className="text-zinc-400">Username</label>
//             <input
//               type="text"
//               placeholder="username"
//               className="w-full bg-zinc-900 text-zinc-100 mt-2 outline-none rounded px-3 py-3 focus:bg-zinc-900"
//               name="username"
//               required
//               value={value.username}
//               onChange={change}
//             />
//           </div>

//           {/* Email */}
//           <div>
//             <label className="text-zinc-400">Email</label>
//             <input
//               type="email"
//               placeholder="xyz@example.com"
//               className="w-full bg-zinc-900 text-zinc-100 mt-2 outline-none rounded px-3 py-3"
//               name="email"
//               required
//               value={value.email}
//               onChange={change}
//             />
//           </div>

//           {/* Password */}
//           <div>
//             <label className="text-zinc-400">Password</label>
//             <input
//               type="password"
//               placeholder="password"
//               className="w-full bg-zinc-900 text-zinc-100 mt-2 outline-none rounded px-3 py-3"
//               name="password"
//               required
//               value={value.password}
//               onChange={change}
//             />
//           </div>

//           {/* Button */}
//           <div className="flex justify-center">
//             <button className="bg-blue-400 text-white w-full sm:w-auto px-6 py-2 rounded hover:bg-blue-500" onClick={submit}>
//               Sign Up
//             </button>
//           </div>
//         </div>

//         {/* Divider */}
//         <div className="flex items-center gap-3 my-6">
//           <div className="flex-1 h-px bg-zinc-600"></div>
//           <p className="text-zinc-400 text-sm">or</p>
//           <div className="flex-1 h-px bg-zinc-600"></div>
//         </div>

//         {/* Already have an account */}
//         <p className="text-zinc-300 text-center">
//           Already have an account?{" "}
//           <Link to="/login" className="text-blue-400 hover:underline">
//             Login
//           </Link>
//         </p>
//       </div>
//     </div>}</>
   
//   )
// }

// export default Signup




import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import Errorpage from "./Errorpage";
import { useSelector } from "react-redux";

const Signup = () => {
  const isloggedin = useSelector((state) => state.auth.isloggedin);

  const [values, setValues] = useState({
    username: "",
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async () => {
    try {
      if (!values.username || !values.email || !values.password) {
        alert("All fields are required");
        return;
      }

      const response = await axios.post(
        "http://localhost:1000/api/v1/sign-up",
        values
      );

      alert(response.data.message); // e.g., "Signup successfully"
      navigate("/login");
    } catch (error) {
      if (error.response) {
        alert(error.response.data.message); // Show backend validation msg
      } else {
        console.error(error);
        alert("Something went wrong");
      }
    }
  };

  if (isloggedin) return <Errorpage />;

  return (
    <div className="bg-zinc-900 min-h-screen flex justify-center items-center px-4 sm:px-6 py-8">
      <div className="bg-zinc-800 rounded-lg px-6 py-6 w-full sm:w-5/6 md:w-3/6 lg:w-2/6">
        <h2 className="text-2xl text-zinc-200 text-center">Sign Up</h2>

        <div className="mt-6 space-y-4">
          {/* Username */}
          <div>
            <label className="text-zinc-400">Username</label>
            <input
              type="text"
              placeholder="username"
              className="w-full bg-zinc-900 text-zinc-100 mt-2 outline-none rounded px-3 py-3 focus:bg-zinc-900"
              name="username"
              required
              value={values.username}
              onChange={handleChange}
            />
          </div>

          {/* Email */}
          <div>
            <label className="text-zinc-400">Email</label>
            <input
              type="email"
              placeholder="xyz@example.com"
              className="w-full bg-zinc-900 text-zinc-100 mt-2 outline-none rounded px-3 py-3"
              name="email"
              required
              value={values.email}
              onChange={handleChange}
            />
          </div>

          {/* Password */}
          <div>
            <label className="text-zinc-400">Password</label>
            <input
              type="password"
              placeholder="password"
              className="w-full bg-zinc-900 text-zinc-100 mt-2 outline-none rounded px-3 py-3"
              name="password"
              required
              value={values.password}
              onChange={handleChange}
            />
          </div>

          {/* Button */}
          <div className="flex justify-center">
            <button
              className="bg-blue-400 text-white w-full sm:w-auto px-6 py-2 rounded hover:bg-blue-500"
              onClick={handleSubmit}
            >
              Sign Up
            </button>
          </div>
        </div>

        {/* Divider */}
        <div className="flex items-center gap-3 my-6">
          <div className="flex-1 h-px bg-zinc-600"></div>
          <p className="text-zinc-400 text-sm">or</p>
          <div className="flex-1 h-px bg-zinc-600"></div>
        </div>

        {/* Already have an account */}
        <p className="text-zinc-300 text-center">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-400 hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
