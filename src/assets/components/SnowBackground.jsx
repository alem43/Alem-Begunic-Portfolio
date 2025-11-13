import React, {useEffect, useRef, useState} from "react";

const SnowBackground = ({isDarkMode}) => {
  const containerRef = useRef(null);
  const FLAKES = 150;
  const [visible, setVisible] = useState(!isDarkMode);

  useEffect(() => {
    setVisible(!isDarkMode);
  }, [isDarkMode]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    container.innerHTML = "";

    for (let i = 0; i < FLAKES; i++) {
      const flake = document.createElement("div");
      flake.className =
        "flake absolute rounded-full bg-white opacity-70 transition-opacity duration-[1500ms]";

      const size = Math.random() * 15 + 5;
      flake.style.width = `${size}px`;
      flake.style.height = `${size}px`;

      const left = Math.random() * 100;
      flake.style.left = `${left}%`;

      const startY = -Math.random() * 700;
      flake.style.top = `${startY}px`;

      const duration = 15 + Math.random() * 55;
      const rotateX = 10 + Math.random() * 40;
      const rotateY = 10 + Math.random() * 40;

      flake.style.animation = `fall ${duration}s linear infinite`;
      flake.style.setProperty("--rotateX", `${rotateX}deg`);
      flake.style.setProperty("--rotateY", `${rotateY}deg`);

      container.appendChild(flake);
    }
  }, []);

  return (
    <div
      ref={containerRef}
      className={`snow fixed inset-0 pointer-events-none overflow-hidden transition-opacity duration-[1500ms] ${
        visible ? "opacity-100" : "opacity-0"
      }`}>
      <h1 className='text-center text-white font-[Varela_Round] text-3xl relative top-1/4 transition-opacity duration-[1500ms]'>
        Let it snow, let it snow, let it snow
      </h1>
    </div>
  );
};

export default SnowBackground;
