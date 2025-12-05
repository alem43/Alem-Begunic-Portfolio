import {useEffect, useRef} from "react";

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;

    let mouseX = 0;
    let mouseY = 0;

    let dotX = 0;
    let dotY = 0;

    let ringX = 0;
    let ringY = 0;

    const smoother = window.ScrollSmoother?.get();

    const handleMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const animate = () => {
      const scrollY = smoother ? smoother.offset() : 0;

      // Dot smooth follow
      dotX += (mouseX - dotX) * 0.1;
      dotY += (mouseY - dotY) * 0.1;
      dot.style.transform = `translate3d(${dotX}px, ${
        dotY + scrollY
      }px, 0) translate(-50%, -50%)`;

      // Ring smooth follow
      ringX += (mouseX - ringX) * 0.025;
      ringY += (mouseY - ringY) * 0.025;

      const scale = ring.style.getPropertyValue("--scale") || 1;
      ring.style.transform = `translate3d(${ringX}px, ${
        ringY + scrollY
      }px, 0) translate(-50%, -50%) scale(${scale})`;

      requestAnimationFrame(animate);
    };

    // Hover effect
    const addHoverListeners = () => {
      const hoverables = document.querySelectorAll(
        'a, button, [data-cursor="hover"], input, textarea'
      );

      hoverables.forEach((el) => {
        el.addEventListener("mouseenter", () => {
          ring.style.setProperty("--scale", 1.25); // bigger and more noticeable
        });

        el.addEventListener("mouseleave", () => {
          ring.style.setProperty("--scale", 1); // back to normal
        });
      });
    };

    // Click effect
    const handleClick = () => {
      ring.style.setProperty("--scale", 0.75); // contract
      setTimeout(() => {
        ring.style.setProperty("--scale", 1); // reset
      }, 150);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("click", handleClick);

    addHoverListeners();
    animate();

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("click", handleClick);
    };
  }, []);

  return (
    <>
      {/* Center Dot */}
      <div
        ref={dotRef}
        className='
          pointer-events-none 
          fixed top-0 left-0 z-[9999]
          w-2 h-2 
          rounded-full bg-white cursor-mix
        '></div>

      {/* Outer Ring */}
      <div
        ref={ringRef}
        className='
          pointer-events-none
          fixed top-0 left-0 z-[9998]
          w-16 h-16 
          rounded-full border-2 border-white
          cursor-mix
          transition-transform duration-300 ease-out
        '
        style={{"--scale": 1}}></div>
    </>
  );
}
