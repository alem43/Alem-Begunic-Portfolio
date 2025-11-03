import React, {useEffect, useRef} from "react";
import "./CustomCursor.css";

const CustomCursor = () => {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const mouse = useRef({x: 0, y: 0});
  const dotPos = useRef({x: 0, y: 0});
  const ringPos = useRef({x: 0, y: 0});
  const requestRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      // Add scroll offset for smooth scrolling
      const scrollX = window.scrollX || window.pageXOffset;
      const scrollY = window.scrollY || window.pageYOffset;

      mouse.current.x = e.clientX + scrollX;
      mouse.current.y = e.clientY + scrollY;
    };

    const handleMouseDown = () => {
      dotRef.current.classList.add("cursor-dot--active");
      ringRef.current.classList.add("cursor-ring--active");
    };

    const handleMouseUp = () => {
      dotRef.current.classList.remove("cursor-dot--active");
      ringRef.current.classList.remove("cursor-ring--active");
    };

    const animate = () => {
      // Smooth follow for dot
      dotPos.current.x += (mouse.current.x - dotPos.current.x) * 0.025;
      dotPos.current.y += (mouse.current.y - dotPos.current.y) * 0.025;

      // Slower follow for ring
      ringPos.current.x += (mouse.current.x - ringPos.current.x) * 0.005;
      ringPos.current.y += (mouse.current.y - ringPos.current.y) * 0.005;

      if (dotRef.current && ringRef.current) {
        dotRef.current.style.transform = `translate3d(${dotPos.current.x}px, ${dotPos.current.y}px, 0) translate(-50%, -50%)`;
        ringRef.current.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0) translate(-50%, -50%)`;
      }

      requestRef.current = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);

    requestRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      cancelAnimationFrame(requestRef.current);
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className='cursor-dot'></div>
      <div ref={ringRef} className='cursor-ring'></div>
    </>
  );
};

export default CustomCursor;
