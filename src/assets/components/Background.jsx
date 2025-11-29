import React, {useEffect, useRef} from "react";
import {gsap} from "gsap";
import backgroundImage from "../images/background.jpg";

const Background = () => {
  const imgRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const img = imgRef.current;

    gsap.set(img, {scale: 1.2, force3D: true});

    const handleMove = (e) => {
      const rect = container.getBoundingClientRect();
      const relX = e.clientX - rect.left;
      const relY = e.clientY - rect.top;

      gsap.to(img, {
        duration: 1,
        x: ((relX - rect.width / 2) / rect.width) * -30,
        y: ((relY - rect.height / 2) / rect.height) * -30,
        ease: "power3.out",
      });
    };

    window.addEventListener("mousemove", handleMove);

    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return (
    <div
      ref={containerRef}
      className='absolute top-0 left-0 w-full h-screen overflow-hidden opacity-animation'>
      <img
        ref={imgRef}
        src={backgroundImage}
        alt='Background'
        className='absolute w-full h-full object-cover will-change-transform'
      />

      <div className='absolute bottom-0 left-0 w-full h-[15vh] bg-gradient z-20 pointer-events-none'></div>
    </div>
  );
};

export default Background;
