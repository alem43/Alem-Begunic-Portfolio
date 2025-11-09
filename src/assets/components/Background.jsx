import React from "react";
import backgroundImage from "../images/background_image.webp";

const Background = () => {
  return (
    <img
      src={backgroundImage}
      alt='Background'
      className='absolute top-0 left-0 w-full h-screen object-cover transition-opacity duration-[3000ms] ease-in-out'
    />
  );
};

export default Background;
