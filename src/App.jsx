import React, {useState, useEffect} from "react";
import {useInView} from "react-intersection-observer";
import Navbar from "./assets/components/Navbar";
import Hero from "./assets/components/Hero";
import Profile from "./assets/components/Profile";
import Collection from "./assets/components/Collection";
import Metrics from "./assets/components/Metrics";
import Connect from "./assets/components/Connect";
import SmoothScroll from "./assets/components/SmoothScroll";
import Intro from "./assets/components/Intro";

const FadeInParagraph = ({children}) => {
  const {ref, inView} = useInView({
    triggerOnce: true,
    threshold: 0.8,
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
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark" || !savedTheme) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
    }

    const timer = setTimeout(() => setShowContent(true), 4750);
    return () => clearTimeout(timer);
  }, []);

  const isDark =
    typeof document !== "undefined" &&
    document.documentElement.classList.contains("dark");

  return (
    <SmoothScroll>
      <Intro />
      <div
        style={{
          opacity: showContent ? 1 : 0,
          transition: "opacity 1s ease",
        }}
        className='dark:bg-[#121212] bg-[#e5e5e5]'>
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
  );
}

export default App;
