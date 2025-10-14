import React, { useState, useEffect } from "react";
import axios from "axios";
import {useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux'
import { authActions } from "../../store/auth";
const Header = () => {
    const dispatch = useDispatch();
     const navigate = useNavigate();
  const [userdata, setUserdata] = useState(null);
const logouthandler=async()=>{
  const res=await axios.post("http://localhost:1000/api/v1/logout",{withCredentials:true})
  console.log(res)
  dispatch(authActions.logout())
  navigate("/")
}
  useEffect(() => {
    const fetchDetails = async () => {
      try {
        const res = await axios.get("http://localhost:1000/api/v1/user-details", {
          withCredentials: true,
        });
        setUserdata(res.data.user);
      } catch (err) {
        console.error("Failed to fetch user details:", err);
      }
    };
    fetchDetails();
  }, []);

  // Show nothing or a loader if user data is not yet fetched
  if (!userdata) return null;

  return (
    <div className="bg-green-900 rounded flex items-center justify-between p-4">
      <div className="flex flex-col items-center md:items-start ml-5">
        <p className="text-zinc-300">Profile</p>
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-white">
          {userdata.username}
        </h1>
        <p className="text-zinc-300 mt-2">{userdata.email}</p>
      </div>
      <div className="mt-4">
        <button className="bg-white rounded px-5 py-2 text-zinc-800 font-semibold hover:shadow-md hover:shadow-gray-500 transition duration-300 mr-5" onClick={logouthandler}>
          Logout
        </button>
      </div>
    </div>
  );
};

export default Header;
