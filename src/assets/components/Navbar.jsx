import React from "react";
import {Link} from "react-scroll";
import DarkLightButton from "./DarkLightButton";

const Navbar = () => {
  return (
    <header className='font-bodoni w-full'>
      <nav className='flex max-w-[1920px] m-auto justify-between h-20 items-center px-10 dark:text-[#fffafa] text-[#121212] soft-text-p text-lg'>
        <div className='w-64 flex justify-between'>
          <a href='#profile' className='underline-animation cursor-pointer'>
            <Link to='profile' smooth={true} duration={500}>
              Profile
            </Link>
          </a>
          <a href='#collection' className='underline-animation cursor-pointer'>
            <Link to='collection' smooth={true} duration={500}>
              Collection
            </Link>
          </a>
        </div>
        <DarkLightButton />
        <div className='w-64 flex justify-between'>
          <a href='#metrics' className='underline-animation cursor-pointer'>
            <Link to='metrics' smooth={true} duration={500}>
              Metrics
            </Link>
          </a>
          <a href='#connect' className='underline-animation cursor-pointer'>
            <Link to='connect' smooth={true} duration={500}>
              Connect
            </Link>
          </a>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
