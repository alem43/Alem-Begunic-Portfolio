import React from "react";
import furniroThumbnail from "../images/furniro_thumbnail.webp";
import furniroScores from "../images/furniro_scores.webp";
import mntnThumbnail from "../images/mntn_thumbnail.webp";
import mntnScores from "../images/mntn_scores.webp";

const Collection = () => {
  return (
    <section
      id='collection'
      className=' max-w-[1440px] flex mx-auto justify-between mb-80 pt-80 h-[750px] items-center dark:text-[#fffafa] text-[#121212]'>
      <div className='flex flex-col h-[475px] justify-between text-center'>
        <div
          className='bg-cover bg-center bg-no-repeat h-[362px] w-[650px] relative overflow-hidden group rounded '
          style={{
            backgroundImage: `url(${furniroThumbnail})`,
          }}>
          <img
            src={furniroScores}
            alt='furniro_scores'
            className='absolute bottom-0 left-0 w-[650px]  object-cover transform translate-y-full group-hover:translate-y-1 transition-transform duration-500 '
          />
        </div>
        <a
          className='font-bodoni text-4xl soft-text-p underline-animation'
          href='https://furniro2-eight.vercel.app/'
          target='_blank'>
          <span className='underline-animation'>
            Furniro - Furniture eCommerce Website
          </span>
        </a>
      </div>
      <div className='flex flex-col h-[475px] justify-between text-center'>
        <div
          className='bg-cover bg-center bg-no-repeat h-[362px] w-[650px] relative overflow-hidden group rounded '
          style={{
            backgroundImage: `url(${mntnThumbnail})`,
          }}>
          <img
            src={mntnScores}
            alt='mntn'
            className='absolute bottom-0 left-0 w-[650px]  object-cover transform translate-y-full group-hover:translate-y-1 transition-transform duration-500'
          />
        </div>
        <a
          className='font-bodoni text-4xl soft-text-p '
          href='https://mntn-woad-three.vercel.app/'
          target='_blank'>
          <span className='underline-animation'>
            MNTN - Hiking Guide Landing Page
          </span>
        </a>
      </div>
    </section>
  );
};

export default Collection;
