import React from "react";
import furniroThumbnail from "../images/furniro_thumbnail.webp";
import furniroScores from "../images/furniro_scores.webp";
import mntnThumbnail from "../images/mntn_thumbnail.webp";
import mntnScores from "../images/mntn_scores.webp";

const Collection = () => {
  const linkDivStyles = "flex flex-col h-[425px] justify-between text-center";
  const imageWrapperStyles =
    "relative h-[300px] w-[538px] overflow-hidden group rounded";
  const thumbnailStyles = "w-full h-full object-cover";
  const scoreStyles =
    "absolute bottom-0 left-0 w-full object-cover transform translate-y-full group-hover:translate-y-1 transition-transform duration-500 will-change-transform";

  return (
    <section
      id='collection'
      /* dark:card-dark card */
      className=' max-w-[1440px] flex mx-auto justify-between my-40 px-20 h-[600px] items-center dark:text-[#fffafa] text-[#121212] relative dark:bg-[#121212] bg-[#c3c3c3] rounded-3xl'>
      <div className={linkDivStyles}>
        <div className={imageWrapperStyles}>
          <img
            src={furniroThumbnail}
            alt='Furniro Thumbnail'
            className={thumbnailStyles}
            loading='lazy'
          />
          <img
            src={furniroScores}
            alt='Furniro Scores'
            className={scoreStyles}
            loading='lazy'
          />
        </div>
        <a
          className='font-bodoni text-3xl soft-text-p'
          href='https://furniro2-eight.vercel.app/'
          target='_blank'
          rel='noopener noreferrer'>
          <span className='underline-animation'>
            Furniro - Furniture eCommerce Website
          </span>
        </a>
      </div>

      <div className={linkDivStyles}>
        <div className={imageWrapperStyles}>
          <img
            src={mntnThumbnail}
            alt='MNTN Thumbnail'
            className={thumbnailStyles}
            loading='lazy'
          />
          <img
            src={mntnScores}
            alt='MNTN Scores'
            className={scoreStyles}
            loading='lazy'
          />
        </div>
        <a
          className='font-bodoni text-3xl soft-text-p'
          href='https://mntn-woad-three.vercel.app/'
          target='_blank'
          rel='noopener noreferrer'>
          <span className='underline-animation'>
            MNTN - Hiking Guide Landing Page
          </span>
        </a>
      </div>
    </section>
  );
};

export default Collection;
