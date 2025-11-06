import React from "react";
import furniroThumbnail from "../images/furniro_thumbnail.webp";
import furniroScores from "../images/furniro_scores.webp";
import mntnThumbnail from "../images/mntn_thumbnail.webp";
import mntnScores from "../images/mntn_scores.webp";

const Collection = () => {
  const linkDivStyles = "flex flex-col h-[425px] justify-between text-center";
  const imageStyles =
    "bg-cover bg-center bg-no-repeat h-[300px] w-[538px] relative overflow-hidden group rounded";
  const scoreStyles =
    "absolute bottom-0 left-0 w-[650px]  object-cover transform translate-y-full group-hover:translate-y-1 transition-transform duration-500";

  return (
    <section
      id='collection'
      className=' max-w-[1280px] flex mx-auto justify-between mb-60 pt-52 h-[600px] items-center dark:text-[#fffafa] text-[#121212]'>
      <div className={linkDivStyles}>
        <div
          className={imageStyles}
          style={{
            backgroundImage: `url(${furniroThumbnail})`,
          }}>
          <img
            src={furniroScores}
            alt='furniro_scores'
            className={scoreStyles}
          />
        </div>
        <a
          className='font-bodoni text-3xl soft-text-p '
          href='https://furniro2-eight.vercel.app/'
          target='_blank'>
          <span className='underline-animation'>
            Furniro - Furniture eCommerce Website
          </span>
        </a>
      </div>
      <div className={linkDivStyles}>
        <div
          className={imageStyles}
          style={{
            backgroundImage: `url(${mntnThumbnail})`,
          }}>
          <img src={mntnScores} alt='mntn' className={scoreStyles} />
        </div>
        <a
          className='font-bodoni text-3xl soft-text-p'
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
