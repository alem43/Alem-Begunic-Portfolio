import React, {useState} from "react";
import furniroThumbnail from "../images/furniro_thumbnail.webp";
import furniroScores from "../images/furniro_scores.webp";
import mntnThumbnail from "../images/mntn_thumbnail.webp";
import mntnScores from "../images/mntn_scores.webp";
import Particles from "./Particles";

const Collection = () => {
  const linkDivStyles = "flex flex-col h-[425px] justify-between text-center";
  const imageWrapperStyles =
    "relative h-[300px] w-[538px] overflow-hidden group rounded";
  const thumbnailStyles = "w-full h-full object-cover";
  const scoreStyles =
    "absolute bottom-0 left-0 w-full object-cover transform translate-y-full group-hover:translate-y-1 transition-transform duration-500 will-change-transform";

  const isDark =
    typeof document !== "undefined" &&
    document.documentElement.classList.contains("dark");

  const [isDarkMode, setIsDarkMode] = useState(() => {
    return document.documentElement.classList.contains("dark");
  });

  return (
    <>
      <div
        style={{
          width: "100%",
          height: "100%",
          position: "absolute",
          top: 0,
          left: "25%",
          zIndex: 1,
          pointerEvents: "none",
        }}>
        <Particles
          particleCount={200}
          particleSpread={25}
          speed={0.05}
          particleBaseSize={100}
          alphaParticles={false}
          disableRotation={false}
          particleHoverFactor={0.5}
          className='mix-blend-difference'
        />
      </div>

      <section
        id='collection'
        className='max-w-[1440px] flex mx-auto justify-between py-[15rem] px-14 items-center dark:text-[#fffafa] text-[#121212] relative rounded-3xl'
        style={{zIndex: 5}}>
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
    </>
  );
};

export default Collection;
