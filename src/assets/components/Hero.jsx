import React, {useEffect, useRef} from "react";
import Line from "../images/line.png";
import {gsap} from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const textRef = useRef(null);

  useEffect(() => {
    const text = textRef.current;

    gsap.to(text, {
      scale: 0.5,
      translateY: -50,
      scrollTrigger: {
        trigger: text,
        start: "top center",
        end: "bottom top",
        scrub: true,
      },
      ease: "none",
    });
  }, []);

  const isDark =
    typeof document !== "undefined" &&
    document.documentElement.classList.contains("dark");

  return (
    <section className='flex justify-center items-center h-[75vh] cursor-default scroll-pt-28'>
      <div
        ref={textRef}
        className='h-60 flex flex-col text-center justify-between dark:text-[#fffafa] text-[#121212] font-bodoni invert-font'>
        <h1 className='text-[200px] leading-normal tracking-wide soft-text-h1 '>
          Alem Begunić
        </h1>

        <h2 className='text-3xl leading-relaxed soft-text-p flex justify-between items-center mx-auto'>
          <img
            src={Line}
            alt='line'
            className={`transition-all duration-300 w-96 h-40 invert-font ${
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
