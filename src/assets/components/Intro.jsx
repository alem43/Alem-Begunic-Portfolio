import React, {useEffect, useState} from "react";

const Intro = () => {
  const [visible, setVisible] = useState(true); // controls DOM presence
  const [fade, setFade] = useState(false); // controls opacity

  useEffect(() => {
    // Start fade-in immediately
    setFade(true);

    // After 5s, start fade-out
    const timer = setTimeout(() => {
      setFade(false);
      // Remove from DOM after fade-out duration (0.5s)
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
      className='text-4xl tracking-widest leading-relaxed font-bodoni'>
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
    backgroundColor: "#fffafa",
    color: "#121212",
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
