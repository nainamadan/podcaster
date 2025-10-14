import React, { useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Mainlayout from "./layout/Mainlayout";
import Home from "./pages/Home";
import Categories from "./pages/Categories";
import Profile from "./pages/Profile";
import Signup from "./pages/Signup";
import Signin from "./pages/Signin";
import axios from "axios";
import Addpodcast from "./pages/Addpodcast.jsx";
import { useDispatch } from "react-redux";
import { authActions } from "./store/auth.js";
 import Allpodcast from "./pages/Allpodcast.jsx";
 import CategoryPages from './pages/CategoryPages.jsx'
import Desc from "./pages/Desc.jsx";
const App = () => {
  const dispatch = useDispatch();

  // Check cookie on initial load
  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await axios.get("http://localhost:1000/api/v1/check-cookie", {
          withCredentials: true,
        });
        if (res.data.message === true) {
          dispatch(authActions.login());
        }
      } catch (err) {
        console.error("Cookie check failed:", err);
      }
    };
    fetch();
  }, [dispatch]);

  return (
    <Routes>
      {/* Main Layout Routes */}
      <Route path="/" element={<Mainlayout />}>
        <Route index element={<Home />} />
        <Route path="categories" element={<Categories />} />
        <Route path="profile" element={<Profile />} />
          <Route path="add-podcast" element={<Addpodcast />} />
            <Route path="all-podcasts" element={<Allpodcast />} /> 
             <Route path="categories/:cat" element={<CategoryPages />} /> 
              <Route path="desc/:id" element={<Desc/>} /> 
      </Route>

      {/* Auth Pages — now directly accessible */}
      <Route path="/signup" element={<Signup />} />
      <Route path="/login" element={<Signin />} />
    </Routes>
  );
};

export default App;
