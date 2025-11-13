import React from "react";
import Line from "../images/line.png";

const Hero = () => {
  const isDark =
    typeof document !== "undefined" &&
    document.documentElement.classList.contains("dark");
  return (
    <section className=' pt-32 h-[25rem] cursor-default'>
      <div className='h-[17rem] flex flex-col text-center justify-between dark:text-[#fffafa] text-[#121212] font-bodoni '>
        <h1 className='text-9xl leading-normal tracking-wide soft-text-h1'>
          Alem Begunić
        </h1>
        <h2 className='text-2xl leading-relaxed soft-text-p flex justify-between items-center max-w-[1000px] mx-auto'>
          <img
            src={Line}
            alt='line'
            className={`transition-all duration-300 w-36 ${
              isDark ? "invert-[100]" : "invert-0"
            }`}
          />
          <span className='italic'>
            Performance / SEO / Accessability Specialized Developer
          </span>
          <img
            src={Line}
            alt='line'
            className={`transition-all duration-300 w-36 ${
              isDark ? "invert-[100]" : "invert-0"
            }`}
          />
        </h2>
      </div>
    </section>
  );
};

export default Hero;
