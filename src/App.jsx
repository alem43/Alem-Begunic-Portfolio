import React, {useState, useEffect} from "react";
import {useInView} from "react-intersection-observer";
import Navbar from "./assets/components/Navbar";
import Hero from "./assets/components/Hero";
import Profile from "./assets/components/Profile";
import Collection from "./assets/components/Collection";
import Metrics from "./assets/components/Metrics";
import Connect from "./assets/components/Connect";
import SmoothScroll from "./assets/components/SmoothScroll";
import CustomCursor from "./assets/components/CustomCursor";
import Intro from "./assets/components/Intro";

const FadeInParagraph = ({children}) => {
  const {ref, inView} = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  return (
    <span
      ref={ref}
      className={`fade-in ${inView ? "visible" : ""}`}
      style={{display: "block", marginBottom: "1rem"}}>
      {children}
    </span>
  );
};

function App() {
  return (
    <>
      <CustomCursor />
      <SmoothScroll>
        <Intro />
        <div className='dark:bg-[#121212] bg-[#c3c3c3]'>
          <Navbar />
          <main>
            <Hero />
            <Profile />
            <FadeInParagraph>
              <Collection />
            </FadeInParagraph>
            <Metrics />
            <Connect />
          </main>
        </div>
      </SmoothScroll>
    </>
  );
}

export default App;
