import React, {useEffect, useState} from "react";

const Intro = () => {
  const [visible, setVisible] = useState(true);
  const [fade, setFade] = useState(false);

  useEffect(() => {
    setFade(true);

    const timer = setTimeout(() => {
      setFade(false);
      setTimeout(() => setVisible(false), 500);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div
      style={{
        transition: "opacity 0.5s ease",
        opacity: fade ? 1 : 0,
      }}
      className='fixed top-0 left-0 w-full h-screen font-bodoni flex justify-center items-center z-[999] text-5xl tracking-widest leading-relaxed dark:text-[#121212] text-[#fffafa] dark:bg-[#fffafa] bg-[#121212] cursor-default'>
      ALEM BEGUNIĆ PORTFOLIO
    </div>
  );
};

export default Intro;
