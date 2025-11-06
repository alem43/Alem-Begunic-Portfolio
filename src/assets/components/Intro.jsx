import React, {useEffect, useState} from "react";

const Intro = () => {
  const [visible, setVisible] = useState(true);
  const [animate, setAnimate] = useState("fade-in");

  useEffect(() => {
    const shrinkTimer = setTimeout(() => setAnimate("shrink"), 4000);
    const hideTimer = setTimeout(() => setVisible(false), 5500);

    return () => {
      clearTimeout(shrinkTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`fixed top-0 left-0 w-full font-bodoni flex justify-center items-center z-[999]
        text-5xl tracking-widest leading-relaxed cursor-default overflow-hidden
        dark:text-[#121212] text-[#fffafa] dark:bg-[#fffafa] bg-[#121212]
        transition-[height,opacity] ease-[cubic-bezier(0.76,0,0.24,1)]
        ${
          animate === "fade-in"
            ? "h-screen opacity-100 duration-[2000ms]"
            : "h-0 opacity-0 duration-[800ms]"
        }
      `}>
      ALEM BEGUNIĆ PORTFOLIO
    </div>
  );
};

export default Intro;
