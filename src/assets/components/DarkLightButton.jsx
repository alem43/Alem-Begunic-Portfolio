import React from "react";
import {useState} from "react";
import logoDark from "../images/logo-dark.png";
import logoLight from "../images/logo-light.png";

const DarkLightButton = () => {
  const [_, forceRender] = useState(false);

  const toggleTheme = (mode) => {
    const html = document.documentElement;
    html.classList.toggle("dark", mode === "dark");
    localStorage.setItem("theme", mode);
    forceRender((prev) => !prev);
  };

  const isDark =
    typeof document !== "undefined" &&
    document.documentElement.classList.contains("dark");

  return (
    <div className='flex gap-2 p-2 rounded hover:scale-110 active:scale-90 transition-transform duration-100 cursor-pointer'>
      <button onClick={() => toggleTheme(isDark ? "light" : "dark")}>
        <img src={isDark ? logoLight : logoDark} alt='logo' className='w-10' />
      </button>
    </div>
  );
};

export default DarkLightButton;
