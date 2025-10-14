import React from "react";
import { Link } from "react-router-dom";

const Categories = () => {
  const cat = [
    {
      name: "Daily Tech News",
      color: "#FF6B6B",
      to: "/categories/technology",
      img: "https://cdn-icons-png.flaticon.com/512/2111/2111482.png",
    },
    {
      name: "Mindful Moments",
      color: "#6BCB77",
      to: "/categories/wellness",
      img: "https://cdn-icons-png.flaticon.com/512/2922/2922506.png",
    },
    {
      name: "History Hour",
      color: "#FFD93D",
      to: "/categories/history",
      img: "https://cdn-icons-png.flaticon.com/512/3062/3062634.png",
    },
    {
      name: "Comedy Central",
      color: "#4D96FF",
      to: "/categories/comedy",
      img: "https://cdn-icons-png.flaticon.com/512/616/616408.png",
    },
    {
      name: "Science Today",
      color: "#FF9F1C",
      to: "/categories/science",
      img: "https://cdn-icons-png.flaticon.com/512/3370/3370870.png",
    },
    {
      name: "True Crime Stories",
      color: "#8338EC",
      to: "/categories/crime",
      img: "https://cdn-icons-png.flaticon.com/512/3144/3144456.png",
    },
    {
      name: "Startup Talks",
      color: "#00BFA6",
      to: "/categories/business",
      img: "https://cdn-icons-png.flaticon.com/512/414/414927.png",
    },
    {
      name: "Music Vibes",
      color: "#FF477E",
      to: "/categories/music",
      img: "https://cdn-icons-png.flaticon.com/512/2111/2111332.png",
    },
  ];

  return (
    <div className="h-screen lg:h-[78vh] px-4 lg:px-12 py-4">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {cat.map((item) => (
          <Link
            key={item.name}
            to={item.to}
            style={{ backgroundColor: item.color }}
            className="relative rounded-lg px-4 py-4 text-xl font-semibold text-white hover:scale-105 shadow-xl transition-all duration-300 h-[22vh] overflow-hidden flex flex-col justify-between"
          >
            {/* Podcast Name */}
            <div>{item.name}</div>

            {/* Cover Image */}
            <div className="w-full flex items-end justify-end">
              <img
                src={item.img}
                alt={item.name}
                className="rounded rotate-12 h-[12vh] md:h-[14vh] lg:h-[16vh]"
              />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Categories;
