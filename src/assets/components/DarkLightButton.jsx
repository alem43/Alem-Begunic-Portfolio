import React, {useState, useEffect} from "react";
import logoDark from "../images/logo-dark.png";
import logoLight from "../images/logo-light.png";

const DarkLightButton = () => {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const html = document.documentElement;
    const storedTheme = localStorage.getItem("theme");
    if (storedTheme) {
      html.classList.toggle("dark", storedTheme === "dark");
      setIsDark(storedTheme === "dark");
    } else {
      setIsDark(html.classList.contains("dark"));
    }
  }, []);

  const toggleTheme = () => {
    const html = document.documentElement;
    const newMode = isDark ? "light" : "dark";
    html.classList.toggle("dark", newMode === "dark");
    localStorage.setItem("theme", newMode);
    setIsDark(newMode === "dark");
  };

  return (
    <div className='flex gap-2 p-2 rounded hover:scale-110 active:scale-90 transition-transform duration-100 cursor-pointer'>
      <button onClick={toggleTheme}>
        <img src={isDark ? logoLight : logoDark} alt='logo' className='w-10' />
      </button>
    </div>
  );
};

export default DarkLightButton;
