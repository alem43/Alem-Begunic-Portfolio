import {useEffect} from "react";
import gsap from "gsap";
import {ScrollSmoother, ScrollTrigger} from "gsap/all";

gsap.registerPlugin(ScrollSmoother, ScrollTrigger);

export default function SmoothScroll({children}) {
  useEffect(() => {
    const smoother = ScrollSmoother.create({
      wrapper: "#smooth-wrapper",
      content: "#smooth-content",
      smooth: 1, // adjust scroll ease
      effects: true,
    });

    return () => smoother.kill();
  }, []);

  return (
    <div id='smooth-wrapper'>
      <div id='smooth-content'>{children}</div>
    </div>
  );
}
