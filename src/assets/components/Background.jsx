import React from "react";
import backgroundImage from "../images/background_image.webp";

const Background = () => {
  return (
    <img
      src={backgroundImage}
      alt='bg'
      className='bg-cover bg-center absolute w-screen h-screen inset-0 bg-black transition-opacity duration-[3000ms] ease-in-out'
    />
  );
};

export default Background;
