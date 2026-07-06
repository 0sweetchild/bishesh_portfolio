import { useEffect, useState, useRef } from 'react';
import gsap from 'gsap';

export default function CustomCursor() {
  const cursorRef = useRef(null);
  const dotRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const cursor = cursorRef.current;
    const dot = dotRef.current;
    if (!cursor || !dot) return;

    // Use gsap.quickTo for smooth cursor positioning with custom lag/inertia
    const xToCursor = gsap.quickTo(cursor, "x", { duration: 0.4, ease: "power3.out" });
    const yToCursor = gsap.quickTo(cursor, "y", { duration: 0.4, ease: "power3.out" });

    const xToDot = gsap.quickTo(dot, "x", { duration: 0.08, ease: "power3.out" });
    const yToDot = gsap.quickTo(dot, "y", { duration: 0.08, ease: "power3.out" });

    const onMouseMove = (e) => {
      xToCursor(e.clientX);
      yToCursor(e.clientY);
      xToDot(e.clientX);
      yToDot(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const onMouseLeave = () => {
      setIsVisible(false);
    };

    window.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseleave', onMouseLeave);

    // Dynamic hover scaling on interactable elements
    const handleMouseOver = (e) => {
      const target = e.target.closest('a, button, input, textarea, [role="button"], .hover-magnetic');
      if (target) {
        cursor.classList.add('cursor-hover-active');
        gsap.to(dot, { scale: 2.5, backgroundColor: '#22d3ee', duration: 0.3 }); // cyan hover glow
      }
    };

    const handleMouseOut = (e) => {
      const target = e.target.closest('a, button, input, textarea, [role="button"], .hover-magnetic');
      if (target) {
        cursor.classList.remove('cursor-hover-active');
        gsap.to(dot, { scale: 1, backgroundColor: '#fff', duration: 0.3 });
      }
    };

    document.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseout', handleMouseOut);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseout', handleMouseOut);
    };
  }, [isVisible]);

  return (
    <>
      <div
        ref={cursorRef}
        className={`custom-cursor hidden md:block ${isVisible ? 'opacity-100' : 'opacity-0'}`}
        style={{ transform: 'translate(-50%, -50%)', willChange: 'transform, width, height, border-color, background-color' }}
      />
      <div
        ref={dotRef}
        className={`custom-cursor-dot hidden md:block ${isVisible ? 'opacity-100' : 'opacity-0'}`}
        style={{ transform: 'translate(-50%, -50%)', willChange: 'transform, background-color' }}
      />
    </>
  );
}
