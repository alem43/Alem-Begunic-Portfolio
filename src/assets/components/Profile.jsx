import React from "react";
import {useInView} from "react-intersection-observer";

const FadeInParagraph = ({children}) => {
  const {ref, inView} = useInView({
    triggerOnce: false,
    threshold: 0.1,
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

const Profile = () => {
  return (
    <section
      id='profile'
      className='flex mt-10 dark:text-[#fffafa] text-[#121212] font-bodoni w-full h-[750px] justify-center items-center pt-48 relative'>
      <h1 className='text-[6.75rem] tracking-wide soft-text-h1 absolute -left-[12%] top-1/2 rotate-90 flex '>
        PROFILE
      </h1>

      <p className='text-xl soft-text-p text-left leading-normal w-[800px]'>
        <FadeInParagraph>
          Optimizing websites for speed and reach so your business can <br />
        </FadeInParagraph>
        <FadeInParagraph>
          thrive online.
          <br />
        </FadeInParagraph>
        <FadeInParagraph>
          Every line of code I write serves a purpose: speed, clarity, and
          accessibility.
          <br />
        </FadeInParagraph>
        <FadeInParagraph>
          I build digital experiences where performance and precision define
          every interaction, and
          <br />
        </FadeInParagraph>
        <FadeInParagraph>milliseconds matter.</FadeInParagraph>
        <FadeInParagraph>
          I specialize in creating websites that load fast, rank high, and reach
          everyone with flawless
          <br />
        </FadeInParagraph>
        <FadeInParagraph>execution at every layer.</FadeInParagraph>
        <FadeInParagraph>
          Reliable, efficient, and built to perform.
        </FadeInParagraph>
      </p>
    </section>
  );
};

export default Profile;
