import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useDispatch, useSelector } from 'react-redux'
import {authActions} from '../store/auth'
import Errorpage from './Errorpage'
const Signin = () => {
  const isloggedin=useSelector((state)=>state.auth.isloggedin)
  const [value, setvalues] = useState({
    email: "",
    password: "",
  });
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const change = (e) => {
    const { name, value: fieldValue } = e.target;
    setvalues({ ...value, [name]: fieldValue });
  };

  const submit = async () => {
    try {
      if (!value.email || !value.password) {
        alert("All fields are required");
        return;
      }
const response = await axios.post(
  "http://localhost:1000/api/v1/sign-in",
  value,
  { withCredentials: true } // important!
);

dispatch(authActions.login(
  // {
  //       id: response.data.id,
  //       token: response.data.token,
  //       role: response.data.role
  //     }
    ));


      alert(response.data.message); // "sign in successfully"
      navigate("/"); // redirect after login
    } catch (error) {
      if (error.response) {
        alert(error.response.data.message);
      } else {
        console.error(error);
      }
    }
  };

  return (
    <>{isloggedin?<Errorpage />:<div className="bg-zinc-900 min-h-screen flex justify-center items-center px-4 sm:px-6 py-8">
      <div className="bg-zinc-800 rounded-lg px-6 py-6 w-full sm:w-5/6 md:w-3/6 lg:w-2/6">
        <h2 className="text-2xl text-zinc-200 text-center">Login</h2>

        <div className="mt-6 space-y-4">
          <div>
            <label className="text-zinc-400">Email</label>
            <input
              type="email"
              placeholder="xyz@example.com"
              className="w-full bg-zinc-900 text-zinc-100 mt-2 outline-none rounded px-3 py-3"
              name="email"
              required
              value={value.email}
              onChange={change}
            />
          </div>

          <div>
            <label className="text-zinc-400">Password</label>
            <input
              type="password"
              placeholder="password"
              className="w-full bg-zinc-900 text-zinc-100 mt-2 outline-none rounded px-3 py-3"
              name="password"
              required
              value={value.password}
              onChange={change}
            />
          </div>

          <div className="flex justify-center">
            <button
              className="bg-blue-400 text-white w-full sm:w-auto px-6 py-2 rounded hover:bg-blue-500"
              onClick={submit}
            >
              Login
            </button>
          </div>
        </div>

        <div className="flex items-center gap-3 my-6">
          <div className="flex-1 h-px bg-zinc-600"></div>
          <p className="text-zinc-400 text-sm">or</p>
          <div className="flex-1 h-px bg-zinc-600"></div>
        </div>

        <p className="text-zinc-300 text-center">
          Don't have an account?{" "}
          <Link to="/signup" className="text-blue-400 hover:underline">
            Signup
          </Link>
        </p>
      </div>
    </div>}</>
    
  );
};

export default Signin;
