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
        ...styles.container,
        opacity: fade ? 1 : 0,
      }}
      className='text-4xl tracking-widest leading-relaxed font-bodoni dark:text-[#121212] text-[#fffafa] dark:bg-[#fffafa] bg-[#121212] cursor-none'>
      ALEM BEGUNIĆ PORTFOLIO
    </div>
  );
};

const styles = {
  container: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100vh",
    fontFamily: "'Bodoni Moda', serif",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontSize: "3rem",
    zIndex: 9999,
    transition: "opacity 0.5s ease",
  },
};

export default Intro;
