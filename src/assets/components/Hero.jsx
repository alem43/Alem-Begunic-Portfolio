import React from "react";
import Line from "../images/line.png";

const Hero = () => {
  const isDark =
    typeof document !== "undefined" &&
    document.documentElement.classList.contains("dark");
  return (
    <section className='flex justify-center items-center h-[75vh] cursor-default -pt-20'>
      <div className='h-60 flex flex-col text-center justify-between dark:text-[#fffafa] text-[#121212] font-bodoni '>
        <h1 className='text-[175px] leading-normal tracking-wide soft-text-h1 invert-font'>
          Alem Begunić
        </h1>
        <h2 className='text-3xl leading-relaxed soft-text-p flex justify-between items-center  mx-auto'>
          <img
            src={Line}
            alt='line'
            className={`transition-all duration-300 w-96 h-40 ${
              isDark ? "invert-[100]" : "invert-0"
            }`}
          />
          <span className='italic'>
            Performance / SEO / Accessability Specialized Developer
          </span>
          <img
            src={Line}
            alt='line'
            className={`transition-all duration-300 w-96 h-40 ${
              isDark ? "invert-[100]" : "invert-0"
            }`}
          />
        </h2>
      </div>
    </section>
  );
};

export default Hero;
