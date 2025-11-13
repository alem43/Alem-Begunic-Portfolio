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
import Background from "./assets/components/Background";
import SnowBackground from "./assets/components/SnowBackground";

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
  const [isDarkMode, setIsDarkMode] = useState(() => {
    return document.documentElement.classList.contains("dark");
  });

  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark" || !savedTheme) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
    }

    setIsDarkMode(document.documentElement.classList.contains("dark"));

    const timer = setTimeout(() => setShowContent(true), 4750);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const update = () => {
      setIsDarkMode(document.documentElement.classList.contains("dark"));
    };

    const observer = new MutationObserver((mutations) => {
      for (const m of mutations) {
        if (m.type === "attributes" && m.attributeName === "class") {
          update();
          break;
        }
      }
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    const onStorage = (e) => {
      if (e.key === "theme") update();
    };
    window.addEventListener("storage", onStorage);

    return () => {
      observer.disconnect();
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  return (
    <SmoothScroll>
      <Intro />
      {<SnowBackground isDarkMode={isDarkMode} />}
      {isDarkMode && <Background />}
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
  );
}

export default App;
