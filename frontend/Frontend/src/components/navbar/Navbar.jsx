import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaGripLines, FaTimes } from "react-icons/fa";
import { useSelector } from "react-redux";

const Navbar = () => {
  const [openMenu, setOpenMenu] = useState(false);
  const isloggedin = useSelector((state) => state.auth.isloggedin);
  const navLinks = [
    { name: "Home", link: "/" },
    { name: "Categories", link: "/categories" },
    { name: "All Podcasts", link: "/all-podcasts" },
    //  { name: "Profile", link: "/profile" },
  ];

  return (
    <>
      {/* Top Navbar */}
      <nav className="z-50 px-4 md:px-8 lg:px-12 py-3 flex items-center justify-between bg-white shadow">
        {/* Logo */}
        <Link to="/" className="flex items-center text-2xl font-semibold">
          <img
            className="h-10 me-3"
            src="https://cdn-icons-png.flaticon.com/128/10433/10433049.png"
            alt="logo"
          />
          Podcaster
        </Link>

        {/* Links (Desktop) */}
        <div className="hidden lg:flex gap-6">
          {navLinks.map((item) => (
            <Link
              key={item.name}
              to={item.link}
              className="text-xl font-semibold hover:text-blue-500 transition"
            >
              {item.name}
            </Link>
          ))}
        </div>

        {/* Buttons (Desktop) */}
       {!isloggedin&&( <div className="hidden lg:flex gap-4">
          <Link
            to="/login"
            className="px-4 py-2 border border-black rounded-full hover:bg-black hover:text-white transition"
          >
            Login
          </Link>
          <Link
            to="/signup"
            className="px-4 py-2 bg-black text-white rounded-full hover:bg-white hover:text-black border border-black transition"
          >
            SignUp
          </Link>
        </div>)}
{isloggedin &&(
   <Link
            to="/profile"
            className="px-4 py-2 border border-black rounded-full hover:bg-black hover:text-white transition"
          >
            Profile
          </Link>
)}
        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpenMenu(!openMenu)}
          className="lg:hidden text-4xl"
        >
          {openMenu ? <FaTimes /> : <FaGripLines />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {openMenu && (
        <div className="fixed inset-0 bg-white z-40 flex flex-col items-center justify-center gap-6">
          {navLinks.map((item) => (
            <Link
              key={item.name}
              to={item.link}
              onClick={() => setOpenMenu(false)}
              className="text-3xl font-semibold hover:text-blue-500 transition"
            >
              {item.name}
            </Link>
          ))}
          {!isloggedin?<><Link
            to="/login"
            onClick={() => setOpenMenu(false)}
            className="text-2xl border border-black px-4 py-2 rounded hover:bg-black hover:text-white transition"
          >
            Login
          </Link>
          <Link
            to="/signup"
            onClick={() => setOpenMenu(false)}
            className="text-2xl bg-black text-white px-4 py-2 rounded hover:bg-white hover:text-black border border-black transition"
          >
            SignUp
          </Link></>:<>
          <Link
            to="/profile"
            className="px-6 py-4 border border-black rounded-full hover:bg-black hover:text-white transition font-bold bg-green-200"
          >
            Profile
          </Link></>}
        </div>
      )}
    </>
  );
};

export default Navbar;
