import React, {useEffect, useRef, useState} from "react";
import {gsap} from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";
import Background from "./Background";
import SnowBackground from "./SnowBackground";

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
    <section className='flex justify-center items-center h-[75vh] cursor-default scroll-pt-28'>
      {<SnowBackground isDarkMode={isDarkMode} />}
      {isDarkMode && <Background />}
      <div
        ref={textRef}
        className='h-60 flex flex-col text-center justify-between dark:text-[#fffafa] text-[#fffafa] font-bodoni invert-font'>
        <h1 className='text-[200px] leading-normal tracking-wide soft-text-h1 '>
          Alem Begunić
        </h1>

        <h2 className='text-3xl leading-relaxed soft-text-p flex justify-between items-center mx-auto'>
          <span className='italic'>
            Performance / SEO / Accessability Specialized Developer
          </span>
        </h2>
      </div>
    </section>
  );
};

export default Hero;
