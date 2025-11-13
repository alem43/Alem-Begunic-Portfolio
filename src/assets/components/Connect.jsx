import React from "react";
import {useInView} from "react-intersection-observer";
import instagram from "../images/instagram.svg";
import github from "../images/github.svg";
import Line from "../images/line.png";

const FadeIn = ({children}) => {
  const {ref, inView} = useInView({
    triggerOnce: true,
    threshold: 0.6,
  });

  return (
    <div
      ref={ref}
      className={`transition-opacity transition-transform duration-700 ease-out ${
        inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      }`}>
      {children}
    </div>
  );
};

const Connect = () => {
  const isDark =
    typeof document !== "undefined" &&
    document.documentElement.classList.contains("dark");

  return (
    <section className='flex mx-auto dark:text-[#fffafa] text-[#121212] font-bodoni w-full justify-center items-center pt-48 relative flex-col cursor-default'>
      <h2 className='text-[6.75rem] tracking-wide soft-text-h1 absolute -left-[15%] top-1/2 rotate-90 flex'>
        CONNECT
      </h2>
      <h3 className='text-xl leading-loose soft-text-p'>
        <FadeIn>
          <div className='flex justify-between items-center max-w-[1100px] mx-auto'>
            <img
              src={Line}
              alt='line'
              className={`transition-all duration-300 w-48  ${
                isDark ? "invert-[100]" : "invert-0"
              }`}
            />
            <span className='italic'>
              Contact me on Upwork to discuss your website needs.
            </span>
            <img
              src={Line}
              alt='line'
              className={`transition-all duration-300 w-48  ${
                isDark ? "invert-[100]" : "invert-0"
              }`}
            />
          </div>
        </FadeIn>
      </h3>
      <a
        href='https://www.upwork.com/freelancers/~01abb632abe0959be4'
        className='text-8xl leading-normal tracking-wide soft-text-h1 cursor-pointer underline-animation-end my-20 '
        target='_blank'
        rel='noopener noreferrer'>
        <FadeIn>Let's start your project</FadeIn>
      </a>
      <h4 className='leading-loose soft-text-p text-lg'>
        <FadeIn>Get in touch</FadeIn>
      </h4>
      <FadeIn>
        <div className='flex w-32 justify-between my-16'>
          <a
            href='https://www.instagram.com/alem.b06/'
            target='_blank'
            rel='noopener noreferrer'>
            <img
              src={instagram}
              alt='instagram'
              className={`${
                isDark ? "invert" : "invert-0"
              } w-7 cursor-pointer hover:scale-110 hover:invert-[50%] active:scale-90 transition-all duration-200`}
            />
          </a>
          <a
            href='https://github.com/alem43'
            target='_blank'
            rel='noopener noreferrer'>
            <img
              src={github}
              alt='github'
              className={`${
                isDark ? "invert" : "invert-0"
              } w-7 cursor-pointer hover:scale-110 hover:invert-[50%] active:scale-90 transition-all duration-200`}
            />
          </a>
        </div>
      </FadeIn>
      <span
        id='connect'
        className='text-center tracking-wide text-sm soft-text-p mt-32 '>
        ©2025 Alem Begunić All rights reserved
      </span>
    </section>
  );
};

export default Connect;
