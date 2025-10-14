import React from "react";

const Home = () => {
  return (
    <div className="bg-green-100 px-4 md:px-12 h-screen lg:h-[80vh] flex flex-col justify-center">
      {/* Top Section */}
      <div className="flex flex-col lg:flex-row items-center justify-between gap-6 w-full">
        {/* Left Content */}
        <div className="w-full lg:w-5/6">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
            Create & listen the{" "}
            <span className="flex items-end">
              p
              <img
                src="https://cdn-icons-png.flaticon.com/128/2113/2113324.png"
                alt=""
                className="h-12 md:h-14 lg:h-16 mx-1"
              />
              dcast
            </span>
          </h1>
        </div>

        {/* Scroll Indicator (hidden on mobile) */}
        <div className="hidden lg:flex w-full lg:w-1/6 justify-center lg:justify-end">
          <div className="py-2 md:py-4 px-3 md:px-4 -rotate-90 border border-black text-xl font-semibold rounded-full text-center">
            Scroll down
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="mt-8 lg:mt-12 w-full flex flex-col lg:flex-row items-start lg:items-end justify-between gap-6">
        {/* Left Bottom */}
        <div className="w-full lg:w-1/2 flex flex-col items-center lg:items-start">
          <p className="text-lg md:text-xl font-semibold text-center lg:text-left">
            Listen to the most popular podcasts on just one platform -{" "}
            <b>PODCASTER</b>
          </p>
          <button className="mt-4 px-6 py-3 md:py-4 bg-green-900 text-white font-semibold rounded-full text-sm md:text-base">
            Login to listen
          </button>
        </div>

        {/* Right Bottom */}
        <div className="w-full lg:w-1/2 mt-4 lg:mt-0 flex flex-col items-center lg:items-end">
          <p className="text-lg md:text-xl font-semibold text-zinc-600 text-center lg:text-right">
            Our app contains more than 2000 podcasts
          </p>
        </div>
      </div>
    </div>
  );
};

export default Home;
