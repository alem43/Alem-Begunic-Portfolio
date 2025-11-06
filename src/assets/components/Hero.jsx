import React from "react";

const Hero = () => {
  return (
    <section className=' pt-36 h-[25rem] cursor-default'>
      <div className='h-[15.5rem] flex flex-col text-center justify-between dark:text-[#fffafa] text-[#121212] font-bodoni'>
        <h1 className='text-[7.5rem] leading-normal tracking-wide soft-text-h1'>
          Alem Begunić
        </h1>
        <h2 className='text-xl leading-relaxed soft-text-p'>
          Performance / SEO / Accessability Specialized Developer
        </h2>
      </div>
    </section>
  );
};

export default Hero;
