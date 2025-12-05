import React from "react";
import {Link} from "react-scroll";
import DarkLightButton from "./DarkLightButton";

const Navbar = () => {
  return (
    <header className='font-bodoni w-full relative z-10'>
      <nav className='flex max-w-[1920px] m-auto justify-between h-20 items-center px-10 dark:text-[#fffafa] text-[#121212] soft-text-p text-lg'>
        <div className='w-64 flex justify-between'>
          <Link
            className='underline-animation cursor-pointer'
            to='profile'
            smooth={true}
            duration={500}>
            Profile
          </Link>
          <Link
            className='underline-animation cursor-pointer'
            to='collection'
            smooth={true}
            duration={500}>
            Collection
          </Link>
        </div>
        <DarkLightButton />
        <div className='w-64 flex justify-between'>
          <Link
            className='underline-animation cursor-pointer'
            to='metrics'
            smooth={true}
            duration={500}>
            Metrics
          </Link>
          <Link
            className='underline-animation cursor-pointer'
            to='connect'
            smooth={true}
            duration={500}>
            Connect
          </Link>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
