import React from "react";
import {useInView} from "react-intersection-observer";
import instagram from "../images/instagram.svg";
import github from "../images/github.svg";

const FadeInParagraph = ({children}) => {
  const {ref, inView} = useInView({
    triggerOnce: true,
    threshold: 0.8,
  });

  return (
    <span
      ref={ref}
      className={`fade-in ${inView ? "visible" : ""}`}
      style={{display: "block", marginBottom: "0.5rem"}}>
      {children}
    </span>
  );
};

const Connect = () => {
  const isDark =
    typeof document !== "undefined" &&
    document.documentElement.classList.contains("dark");
  return (
    <section
      id='connect'
      className=' flex mx-auto dark:text-[#fffafa] text-[#121212] font-bodoni w-full justify-center items-center pt-48 relative flex-col'>
      <h2 className='text-[6.75rem] tracking-wide soft-text-h1 absolute -left-[15%] top-1/2 rotate-90 flex '>
        CONNECT
      </h2>
      <h3 className='text-2xl leading-loose soft-text-p text-[#5B0000]'>
        <FadeInParagraph>
          Contact me on Upwork to discuss your website needs.
        </FadeInParagraph>
      </h3>
      <a
        href='https://www.upwork.com/freelancers/~01abb632abe0959be4'
        className='text-9xl leading-normal tracking-wide soft-text-h1 cursor-pointer underline-animation my-20'
        target='_blank'>
        <FadeInParagraph>Let's start your project</FadeInParagraph>
      </a>
      <h4 className='leading-loose soft-text-p text-xl'>
        <FadeInParagraph>Get in touch</FadeInParagraph>
      </h4>
      <FadeInParagraph>
        <div className='flex w-32 justify-between mt-12'>
          <a href='https://www.instagram.com/alem.b06/' target='_blank'>
            <img
              src={instagram}
              alt='instagram'
              className={`${
                isDark === "dark" ? "invert" : "invert-0"
              } w-7 cursor-pointer`}
            />
          </a>
          <a href='https://github.com/alem43' target='_blank'>
            <img
              src={github}
              alt='github'
              className={`${
                isDark === "dark" ? "invert" : "invert-0"
              } w-7 cursor-pointer`}
            />
          </a>
        </div>
      </FadeInParagraph>
      <span className='text-center tracking-wide text-sm soft-text-p mt-64 text-[#5B0000]'>
        <FadeInParagraph>
          ©2025 Alem Begunić All rights reserved
        </FadeInParagraph>
      </span>
    </section>
  );
};

export default Connect;
