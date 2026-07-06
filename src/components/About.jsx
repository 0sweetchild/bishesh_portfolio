import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Palette, Code, Cpu, Sparkles, Brain } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const textRef = useRef(null);
  const gridRef = useRef(null);

  useEffect(() => {
    // 1. Title scroll trigger animation
    gsap.fromTo(titleRef.current,
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.0,
        ease: "power3.out",
        scrollTrigger: {
          trigger: titleRef.current,
          start: "top 85%",
          toggleActions: "play none none reverse"
        }
      }
    );

    // 2. Large description scroll trigger reveal
    gsap.fromTo(textRef.current,
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: textRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse"
        }
      }
    );

    // 3. Grid items staggered scroll trigger reveal
    const cards = gridRef.current.querySelectorAll('.skill-card');
    gsap.fromTo(cards,
      { y: 60, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.0,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: gridRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse"
        }
      }
    );
  }, []);

  const skills = [
    {
      icon: <Palette className="text-accent-purple" size={32} />,
      title: "Art & Art Direction",
      desc: "Creating bold identities, unique visual assets, design systems, and premium motion behaviors that elevate branding."
    },
    {
      icon: <Brain className="text-accent-cyan" size={32} />,
      title: "AI Generalist",
      desc: "Leveraging Midjourney, Stable Diffusion, and LLMs to accelerate prompt crafting, asset generation, and creative pipeline speed."
    },
    {
      icon: <Cpu className="text-accent-orange" size={32} />,
      title: "Interactive Motion",
      desc: "Bringing pages to life using GSAP, Framer Motion, and WebGL/ThreeJS to create immersive horizontal scrolls and parallax."
    },
    {
      icon: <Sparkles className="text-white" size={32} />,
      title: "User Experience (UX)",
      desc: "Designing research-backed layouts focused on flawless transitions, ease of use, accessibility, and high performance."
    }
  ];

  return (
    <section 
      id="about" 
      ref={sectionRef}
      className="relative min-h-screen flex flex-col justify-center px-6 md:px-12 py-24 bg-dark-bg border-t border-white/5 overflow-hidden"
    >
      {/* Background elements */}
      <div className="absolute top-1/3 left-10 w-96 h-96 bg-[radial-gradient(circle,_rgba(192,132,252,0.06)_0%,_transparent_70%)] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-[radial-gradient(circle,_rgba(34,211,238,0.06)_0%,_transparent_70%)] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto w-full z-10">
        {/* Section Label */}
        <div className="flex items-center space-x-3 mb-4">
          <div className="h-[1px] w-8 bg-accent-purple" />
          <span className="text-xs font-bold tracking-widest text-accent-purple uppercase">ABOUT ME</span>
        </div>

        {/* Section Headline */}
        <h2 
          ref={titleRef}
          className="font-display text-4xl md:text-6xl font-extrabold text-white tracking-tight mb-12 select-none"
        >
          INTERSECTION OF <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-purple to-accent-cyan">
            ART & DIGITAL ENGINEERING.
          </span>
        </h2>

        {/* Large Intro Paragraph */}
        <div 
          ref={textRef}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16"
        >
          <p className="lg:col-span-8 text-zinc-400 text-lg md:text-xl leading-relaxed">
            I craft immersive, visual-heavy websites that don't just display content—they tell stories. By pairing modern front-end technologies with high-end motion design and interactive typography, I bridge the gap between imagination and live websites. I believe every pixel should serve a purpose, and every scroll should feel like an adventure.
          </p>
          <div className="lg:col-span-4 flex flex-col justify-center bg-white/5 border border-white/10 rounded-2xl p-6 glass">
            <div className="text-5xl font-extrabold text-white font-display mb-2">2+</div>
            <div className="text-sm text-zinc-400 font-bold uppercase tracking-widest">Years Experience</div>
          </div>
        </div>

        {/* Skills Cards Grid */}
        <div 
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {skills.map((skill, index) => (
            <div 
              key={index}
              className="skill-card group p-8 rounded-2xl glass hover:border-white/10 transition-all duration-300 hover:-translate-y-1 hover:bg-white/[0.02]"
            >
              <div className="mb-6 p-3 bg-white/5 w-fit rounded-xl group-hover:scale-110 transition-transform duration-300">
                {skill.icon}
              </div>
              <h3 className="text-xl font-bold font-display text-white mb-3 group-hover:text-accent-cyan transition-colors">
                {skill.title}
              </h3>
              <p className="text-zinc-400 text-sm md:text-base leading-relaxed">
                {skill.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
