import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDown } from 'lucide-react';

export default function Hero() {
  const containerRef = useRef(null);
  const glowRef = useRef(null);
  const textRef = useRef(null);
  const subtextRef = useRef(null);
  const btnRef = useRef(null);

  useEffect(() => {
    // Glow mouse movement tracking
    const glow = glowRef.current;
    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      // Subtract half the width/height of the glow to center it
      gsap.to(glow, {
        x: clientX - 200,
        y: clientY - 200,
        duration: 1.2,
        ease: "power3.out"
      });
    };

    window.addEventListener('mousemove', handleMouseMove);

    // GSAP Timeline for Hero Entrance animations
    const tl = gsap.timeline();

    // 1. Reveal glowing background
    tl.to(glow, { opacity: 0.25, duration: 1.5, ease: "power2.out" });

    // 2. Animate title words sliding up
    const titleWords = textRef.current.querySelectorAll('.word-inner');
    tl.fromTo(titleWords,
      { y: "105%" },
      { y: "0%", duration: 1.2, ease: "power4.out", stagger: 0.08 },
      "-=1.0"
    );

    // 3. Fade in subtext and interactive button
    tl.fromTo(subtextRef.current,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.0, ease: "power3.out" },
      "-=0.6"
    );

    tl.fromTo(btnRef.current,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.0, ease: "power3.out" },
      "-=0.8"
    );

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const handleExploreClick = () => {
    const target = document.querySelector('#about');
    if (target) {
      const yOffset = -80;
      const y = target.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const line1 = "IMAGINE. DESIGN.".split(" ");
  const line2 = "BUILD. DELIVER.".split(" ");

  return (
    <section 
      id="hero"
      ref={containerRef}
      className="relative min-h-screen flex flex-col justify-center items-center px-6 md:px-12 py-20 overflow-hidden bg-dark-bg"
    >
      {/* Ambient Gradient Glow Follower */}
      <div 
        ref={glowRef}
        className="glow-bg absolute top-0 left-0 w-[400px] h-[400px] opacity-0 rounded-full"
      />

      <div className="z-10 text-center max-w-5xl">
        {/* Subtle Pill Badge */}
        <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full mb-8 backdrop-blur-md">
          <span className="w-2 h-2 rounded-full bg-accent-cyan animate-pulse" />
          <span className="text-xs font-semibold tracking-widest text-zinc-300 uppercase">Available for Freelance & Full-time</span>
        </div>

        {/* Huge Split Hero Header */}
        <h1 
          ref={textRef}
          className="font-display text-5xl md:text-8xl lg:text-9xl font-extrabold tracking-tight text-white uppercase select-none leading-[0.9] md:leading-[0.85] flex flex-col items-center mb-8"
        >
          <span className="block overflow-hidden py-2">
            {line1.map((word, i) => (
              <span key={i} className="inline-block mr-4 md:mr-6 overflow-hidden">
                <span className="inline-block word-inner transform translate-y-[105%]">{word}</span>
              </span>
            ))}
          </span>
          <span className="block overflow-hidden py-2 text-transparent bg-clip-text bg-gradient-to-r from-accent-cyan via-accent-purple to-accent-orange">
            {line2.map((word, i) => (
              <span key={i} className="inline-block mr-4 md:mr-6 overflow-hidden">
                <span className="inline-block word-inner transform translate-y-[105%]">{word}</span>
              </span>
            ))}
          </span>
        </h1>

        {/* Minimal Subtitle */}
        <p 
          ref={subtextRef}
          className="text-zinc-400 text-base md:text-xl font-normal max-w-2xl mx-auto mb-12 leading-relaxed opacity-0"
        >
          Hi, I'm <span className="text-white font-semibold">Bishesh Maharjan</span>. A multidisciplinary <span className="text-white font-semibold">Creative Designer</span> focused on crafting immersive digital experiences that combine art direction, motion, and technology.
        </p>

        {/* Action Button */}
        <div ref={btnRef} className="opacity-0">
          <button 
            onClick={handleExploreClick}
            className="magnetic bg-gradient-to-r from-white to-zinc-100 text-dark-bg hover:from-accent-cyan hover:to-accent-purple hover:text-dark-bg font-extrabold px-8 py-4 rounded-full tracking-wide transition-all duration-300 shadow-xl shadow-white/5 active:scale-95 group"
          >
            EXPLORE MY WORK
          </button>
        </div>
      </div>

      {/* Floating Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center space-y-2 opacity-50 z-10">
        <span className="text-[10px] tracking-widest text-zinc-500 uppercase">SCROLL DOWN</span>
        <ArrowDown className="text-zinc-500 animate-bounce" size={16} />
      </div>
    </section>
  );
}
