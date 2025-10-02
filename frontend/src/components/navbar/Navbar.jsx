// import React, { useState } from 'react';
// import { Link } from 'react-router-dom';
// import { FaGripLines } from "react-icons/fa";
// import { useSelector } from 'react-redux';

// const Navbar = () => {
//   // const isloggedin = useSelector((state) => state.auth.isloggedin);
//   // const role = useSelector((state) => state.auth.role);

//   // const baseLinks = [
//   //   { title: "Home", link: "/" },
//   //   { title: "All Books", link: "/allbooks" },
//   // ];

//   // Role-based links
//   // let protectedLinks = [];
//   // if (isloggedin) {
//   //   if (role === "admin") {
//   //     protectedLinks = [{ title: "Admin Profile", link: "/profile" }];
//   //   } else {
//   //     protectedLinks = [
//   //       { title: "Cart", link: "/cart" },
//   //       { title: "Profile", link: "/profile" },
//   //     ];
//   //   }
//   // }

//   // const links = [...baseLinks, ...protectedLinks];

//   // const [mobilenav, setmobilenav] = useState("hidden");

//   // const toggleMobileNav = () => {
//   //   setmobilenav(mobilenav === "hidden" ? "block" : "hidden");
//   // };

//   return (
//     <>
//       {/* Navbar Desktop */}
//       <nav className="z-50 relative bg-zinc-800 text-white px-8 py-2 flex items-center justify-between">
//         <Link to="/" className="text-2xl font-semibold flex items-center">
//           <img
//             className="h-10 me-4"
//             src="https://cdn-icons-png.flaticon.com/128/10433/10433049.png"
//             alt="logo"
//           />
//           <h1>BookHeaven</h1>
//         </Link>

//         <div className="nav-links-bookheaven block md:flex items-center">
//           {/* Desktop links */}
//           <div className="hidden md:flex gap-x-4 items-center">
//             {links.map((item, i) => (
//               <Link
//                 to={item.link}
//                 key={i}
//                 className="hover:text-blue-500 transition-all duration-300 cursor-pointer"
//               >
//                 {item.title}
//               </Link>
//             ))}

//             {/* Desktop login/signup */}
//             {!isloggedin && (
//               <>
//                 <Link
//                   to="/login"
//                   className="px-2 py-1 border border-blue-500 rounded hover:bg-white hover:text-zinc-800 transition-all duration-300"
//                 >
//                   Login
//                 </Link>
//                 <Link
//                   to="/signup"
//                   className="px-2 py-1 bg-blue-500 rounded hover:bg-white hover:text-zinc-800 transition-all duration-300"
//                 >
//                   SignUp
//                 </Link>
//               </>
//             )}
//           </div>

//           {/* Mobile toggle button */}
//           <button
//             className="block md:hidden text-white text-2xl hover:text-zinc-400"
//             onClick={toggleMobileNav}
//           >
//             <FaGripLines />
//           </button>
//         </div>
//       </nav>

//       {/* Mobile Menu */}
//       <div
//         className={`${mobilenav} bg-zinc-800 h-screen absolute top-0 left-0 w-full z-40 flex flex-col items-center justify-center`}
//       >
//         {links.map((item, i) => (
//           <Link
//             to={item.link}
//             key={i}
//             onClick={toggleMobileNav}
//             className="text-white text-3xl mb-8 font-semibold transition-all duration-300 cursor-pointer"
//           >
//             {item.title}
//           </Link>
//         ))}

//         {/* Mobile login/signup */}
//         {!isloggedin && (
//           <>
//             <Link
//               to="/login"
//               onClick={toggleMobileNav}
//               className="px-2 py-1 text-3xl font-semibold mb-8 border border-blue-500 rounded hover:bg-white text-white hover:text-zinc-800 transition-all duration-300"
//             >
//               Login
//             </Link>
//             <Link
//               to="/signup"
//               onClick={toggleMobileNav}
//               className="px-2 py-1 text-3xl font-semibold bg-blue-500 rounded hover:bg-white hover:text-zinc-800 transition-all duration-300"
//             >
//               SignUp
//             </Link>
//           </>
//         )}
//       </div>
//     </>
//   );
// };

// export default Navbar;

import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = (props) => {
  const navlinks=[
    {
      name:"Home",
      path:"/",
        },
        {
      name:"Categories",
      path:"/category",
        },
        {
      name:"All Podcast",
      path:"/podcast",
        },
  ]
  return (
  <nav className="bg-zinc-800 px-4 md:px-8 lg:px-12 py-2">

    {/* main div */}
    <div className=' flex items-center justify-between'> 
      {/* leftmost div */}
      <div className='w-2/6 '><Link to="/">Podcaster</Link> </div>
      {/* middle div */}
      <div className='w-2/6 flex items-center justify-center space-x-8 '>
      {navlinks.map((item, i) => (
          <Link
            to={item.path}
            key={i}
            className="text-white text-xl mx-4 font-semibold transition-all duration-300 hover:text-blue-400"
          >
            {item.name}
          </Link>
        ))} </div>
      {/* right div */}
      <div className='w-2/6 flex justify-end  items-center'>
       <Link
              to="/login"
              // onClick={toggleMobileNav}
              className="px-2 py-1 text-3xl font-semibold mb-8 border border-black rounded bg-white text-black hover:text-zinc-800 transition-all duration-300"
            >
              Login
            </Link>
       <Link
              to="/signup"
              // onClick={toggleMobileNav}//
              className="px-2 py-1 text-3xl font-semibold bg-blue-500 rounded hover:bg-white hover:text-zinc-800 transition-all duration-300"
            >
              SignUp
            </Link></div>
    </div>
   </nav>
  )
}

export default Navbar




