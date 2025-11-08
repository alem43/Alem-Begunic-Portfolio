import React, {useEffect, useState} from "react";

const Intro = () => {
  const [animationStage, setAnimationStage] = useState("text-visible");
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const fadeTimer = setTimeout(() => setAnimationStage("text-fade"), 2000);
    const shrinkTimer = setTimeout(() => setAnimationStage("shrink"), 3500);
    const blackFadeTimer = setTimeout(
      () => setAnimationStage("black-fade"),
      4500
    );
    const hideTimer = setTimeout(() => setVisible(false), 6500);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(shrinkTimer);
      clearTimeout(blackFadeTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div className='fixed top-0 left-0 w-full h-screen z-[999] overflow-hidden'>
      {/* Black overlay */}
      <div
        className={`absolute inset-0 bg-black transition-opacity duration-[2000ms] ${
          animationStage === "black-fade" ? "opacity-0" : "opacity-100"
        }`}
      />

      {/* White container */}
      <div
        className={`absolute inset-0 flex justify-center items-center bg-white dark:bg-[#fffafa] transition-[height,opacity] duration-[1000ms] ease-[cubic-bezier(0.76,0,0.24,1)] ${
          animationStage === "shrink" || animationStage === "black-fade"
            ? "h-0"
            : "h-full"
        }`}>
        <div
          className={`font-bodoni text-5xl tracking-widest leading-relaxed cursor-default transition-opacity duration-1000 ${
            animationStage === "text-visible"
              ? "opacity-100"
              : animationStage === "text-fade"
              ? "opacity-0"
              : "opacity-0"
          }`}>
          ALEM BEGUNIĆ PORTFOLIO
        </div>
      </div>
    </div>
  );
};

export default Intro;
