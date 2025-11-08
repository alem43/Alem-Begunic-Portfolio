import React from "react";

const Hero = () => {
  return (
    <section className=' pt-32 h-[25rem] cursor-default'>
      <div className='h-[17rem] flex flex-col text-center justify-between dark:text-[#fffafa] text-[#121212] font-bodoni'>
        <h1 className='text-9xl leading-normal tracking-wide soft-text-h1'>
          Alem Begunić
        </h1>
        <h2 className='text-2xl leading-relaxed soft-text-p'>
          Performance / SEO / Accessability Specialized Developer
        </h2>
      </div>
    </section>
  );
};

export default Hero;
