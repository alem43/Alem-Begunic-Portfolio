import React from "react";
import {useState} from "react";
import {LuSun, LuMoon} from "react-icons/lu";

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
    <div className='flex gap-2 p-2 rounded'>
      <button onClick={() => toggleTheme(isDark ? "light" : "dark")}>
        {isDark ? <LuSun /> : <LuMoon />}
      </button>
    </div>
  );
};

export default DarkLightButton;
