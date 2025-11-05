import React from "react";
import {Link} from "react-scroll";
import DarkLightButton from "./DarkLightButton";

const isDark =
  typeof document !== "undefined" &&
  document.documentElement.classList.contains("dark");

const Navbar = () => {
  return (
    <header className='font-bodoni w-full'>
      <nav className='flex max-w-[1920px] m-auto justify-between align-center h-20 items-center px-10 dark:text-[#fffafa] text-[#121212] soft-text-p text-lg'>
        <div className='w-64 flex justify-between'>
          <Link
            to='profile'
            smooth={false}
            duration={500}
            className='underline-animation cursor-pointer'>
            Profile
          </Link>
          <Link
            to='collection'
            smooth={false}
            duration={500}
            className='underline-animation cursor-pointer'>
            Collection
          </Link>
        </div>
        <DarkLightButton />
        <div className='w-64 flex justify-between '>
          <Link
            to='metrics'
            smooth={false}
            duration={500}
            className='underline-animation cursor-pointer'>
            Metrics
          </Link>

          <Link
            to='connect'
            smooth={false}
            duration={500}
            className='underline-animation cursor-pointer'>
            Connect
          </Link>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
