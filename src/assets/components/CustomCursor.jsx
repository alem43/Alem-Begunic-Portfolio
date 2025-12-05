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
      dotY += (mouseY - dotY) * 0.075;
      dotX += (mouseX - dotX) * 0.075;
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
          ring.style.setProperty("--scale", 1.25);
        });

        el.addEventListener("mouseleave", () => {
          ring.style.setProperty("--scale", 1);
        });
      });
    };

    // Click effect
    const handleClick = () => {
      ring.style.setProperty("--scale", 0.75);
      setTimeout(() => {
        ring.style.setProperty("--scale", 1);
      }, 150);
    };

    // Fade in/out for dot and ring
    const handleMouseLeave = () => {
      dot.style.opacity = 0;
      ring.style.opacity = 0; // smooth fade now
    };
    const handleMouseEnter = () => {
      dot.style.opacity = 1;
      ring.style.opacity = 1; // smooth fade now
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("click", handleClick);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    addHoverListeners();
    animate();

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("click", handleClick);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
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
          transition-opacity duration-[500ms] ease-out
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
          transition-all duration-[500ms] ease-out
        '
        style={{"--scale": 1, opacity: 1}}></div>
    </>
  );
}
