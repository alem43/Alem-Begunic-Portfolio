import React, {useState, useEffect} from "react";
import backgroundImage from "../images/background_image.webp";

const Background = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 50);
    return () => clearTimeout(timer);
  }, []);

  return (
    <img
      src={backgroundImage}
      alt='Background'
      className={`absolute top-0 left-0 w-full h-screen object-cover transition-opacity duration-[1000ms] ease-in-out ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    />
  );
};

export default Background;
