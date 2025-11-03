import React from "react";
import logo from "../images/logo.svg";

const Navbar = () => {
  return (
    <header className='font-bodoni w-full'>
      <nav className='flex max-w-[1920px] m-auto justify-between align-center h-20 items-center px-10 text-[#fffafa] soft-text-p text-lg'>
        <div className='w-64 flex justify-between'>
          <a href='#profile' className='underline-animation'>
            Profile
          </a>
          <a href='#collection' className='underline-animation'>
            Collection
          </a>
        </div>

        <img src={logo} alt='logo' className='w-10' />

        <div className='w-64 flex justify-between '>
          <a href='#metrics' className='underline-animation'>
            Metrics
          </a>
          <a href='#connect' className='underline-animation'>
            Connect
          </a>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
