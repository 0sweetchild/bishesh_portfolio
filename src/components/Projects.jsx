import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';

const FigmaIcon = (props) => (
  <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M5 5.5A3.5 3.5 0 0 1 8.5 2H12v7H8.5A3.5 3.5 0 0 1 5 5.5z" />
    <path d="M12 2h3.5a3.5 3.5 0 1 1 0 7H12V2z" />
    <path d="M5 12.5A3.5 3.5 0 0 1 8.5 9H12v7H8.5A3.5 3.5 0 0 1 5 12.5z" />
    <path d="M12 9h3.5a3.5 3.5 0 1 1-3.5 3.5V9z" />
    <path d="M5 19.5A3.5 3.5 0 0 1 8.5 16H12v3.5a3.5 3.5 0 1 1-7 0z" />
  </svg>
);

gsap.registerPlugin(ScrollTrigger);

export default function Projects() {
  const triggerRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    // Media query context for responsive animations
    const ctx = gsap.context(() => {
      const panels = containerRef.current.querySelectorAll('.project-panel');
      const amount = panels.length - 1;

      // On screen size >= 768px (MD), enable horizontal pinning scroll
      ScrollTrigger.matchMedia({
        "(min-width: 768px)": function() {
          gsap.fromTo(containerRef.current,
            { x: 0 },
            {
              x: () => -(containerRef.current.scrollWidth - window.innerWidth),
              ease: "none",
              scrollTrigger: {
                trigger: triggerRef.current,
                pin: true,
                scrub: 1,
                start: "top top",
                end: () => `+=${containerRef.current.scrollWidth - window.innerWidth}`,
                invalidateOnRefresh: true,
              }
            }
          );
        }
      });

      // Staggered reveal for project panels on mobile/vertical layout
      ScrollTrigger.matchMedia({
        "(max-width: 767px)": function() {
          panels.forEach((panel) => {
            gsap.fromTo(panel,
              { y: 50, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 1.0,
                scrollTrigger: {
                  trigger: panel,
                  start: "top 85%",
                  toggleActions: "play none none reverse"
                }
              }
            );
          });
        }
      });
    }, triggerRef);

    return () => ctx.revert();
  }, []);

  const projects = [
    {
      num: "01",
      title: "AURORA FINANCE",
      tagline: "FINANCIAL DASHBOARD APP DESIGN",
      desc: "A clean, modern personal finance interface in Figma focusing on asset tracking, crypto holdings, and graphical spend metrics with minimal layout overlays.",
      color: "from-[#22d3ee]/20 via-[#22d3ee]/5 to-transparent",
      borderColor: "border-[#22d3ee]/30",
      accentColor: "text-[#22d3ee]",
      bgImage: "bg-gradient-to-tr from-cyan-900/60 to-zinc-900",
      link: "https://www.figma.com/community/file/1502335248485069843/aurora-finance"
    },
    {
      num: "02",
      title: "EXCLUSIVE BRIDGE",
      tagline: "CRYPTO ROUTING TERMINAL",
      desc: "A multi-chain asset exchange bridge and swap UI designed in Figma, detailing transaction pathways, security statuses, and currency drop selectors.",
      color: "from-[#a855f7]/20 via-[#c084fc]/5 to-transparent",
      borderColor: "border-[#a855f7]/30",
      accentColor: "text-[#c084fc]",
      bgImage: "bg-gradient-to-tr from-purple-900/60 to-zinc-900",
      link: "https://www.figma.com/community/file/1516622441644859569/exclusive-bridge"
    },
    {
      num: "03",
      title: "BREW COFFEE",
      tagline: "MINIMALIST ORDERING APP",
      desc: "A clean, cozy mobile coffee ordering system designed in Figma, showing checkout screens, drink customizers, and modern typography.",
      color: "from-[#fb923c]/20 via-[#fb923c]/5 to-transparent",
      borderColor: "border-[#fb923c]/30",
      accentColor: "text-[#fb923c]",
      bgImage: "bg-gradient-to-tr from-orange-950/60 to-zinc-900",
      link: "https://www.figma.com/community/file/1531498106590221047/brew-coffee"
    }
  ];

  return (
    <div 
      ref={triggerRef} 
      id="projects"
      className="relative bg-dark-bg md:overflow-hidden"
    >
      {/* Horizontal scrolling panel container */}
      <div 
        ref={containerRef}
        className="flex flex-col md:flex-row w-full md:w-[400vw] h-auto md:h-screen"
        style={{ willChange: 'transform' }}
      >
        {/* Intro Slide Panel */}
        <div className="project-panel w-full md:w-[100vw] h-screen flex flex-col justify-center px-6 md:px-20 py-12 border-b md:border-b-0 md:border-r border-white/5 bg-dark-bg relative select-none">
          <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-[radial-gradient(circle,_rgba(34,211,238,0.12)_0%,_transparent_70%)] rounded-full pointer-events-none" />
          <div className="max-w-xl z-10">
            <div className="flex items-center space-x-3 mb-4">
              <div className="h-[1px] w-8 bg-accent-cyan" />
              <span className="text-xs font-bold tracking-widest text-accent-cyan uppercase">WORKS</span>
            </div>
            <h2 className="font-display text-5xl md:text-7xl font-black text-white leading-none tracking-tight mb-8">
              FEATURED<br />
              PROJECTS<span className="text-accent-cyan">.</span>
            </h2>
            <p className="text-zinc-400 text-lg md:text-xl leading-relaxed mb-12">
              A curated collection of design concepts, web applications, and interactive motion experiments built with modern frontend frameworks.
            </p>
            <div className="flex items-center space-x-3 text-zinc-500 text-sm font-semibold animate-pulse hidden md:flex">
              <span>Scroll down or swipe to explore horizontal projects</span>
              <span>&rarr;</span>
            </div>
          </div>
        </div>

        {/* Project Slides */}
        {projects.map((project, idx) => (
          <div 
            key={idx}
            className="project-panel w-full md:w-[100vw] h-screen flex flex-col justify-center px-6 md:px-20 py-12 border-b md:border-b-0 md:border-r border-white/5 bg-dark-bg relative select-none"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full max-w-6xl mx-auto z-10">
              
              {/* Info Column */}
              <div className="lg:col-span-6 flex flex-col justify-center">
                <span className={`font-display text-7xl md:text-8xl font-black ${project.accentColor} opacity-20 mb-4`}>
                  {project.num}
                </span>
                <span className="text-xs font-bold tracking-widest text-zinc-500 mb-2">
                  {project.tagline}
                </span>
                <h3 className="font-display text-4xl md:text-5xl font-black text-white tracking-tight mb-6">
                  {project.title}
                </h3>
                <p className="text-zinc-400 text-base md:text-lg leading-relaxed mb-8">
                  {project.desc}
                </p>
                <div className="flex space-x-4">
                  <a 
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="magnetic flex items-center space-x-2 bg-white/10 hover:bg-white text-white hover:text-dark-bg border border-white/15 px-6 py-3 rounded-full font-bold transition-all duration-300"
                  >
                    <span>FIGMA FILE</span>
                    <ArrowUpRight size={16} />
                  </a>
                  <a 
                    href="https://www.figma.com/@aelalaij"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="magnetic flex items-center space-x-2 bg-white/5 hover:bg-white/10 text-white border border-white/10 p-3 rounded-full transition-all duration-300"
                    aria-label="Figma Profile"
                  >
                    <FigmaIcon />
                  </a>
                </div>
              </div>

              {/* Showcase Image Column */}
              <div className="lg:col-span-6">
                <div className={`relative aspect-video lg:aspect-[4/3] rounded-3xl overflow-hidden border ${project.borderColor} bg-zinc-900 group shadow-2xl`}>
                  {/* Decorative background gradients */}
                  <div className={`absolute inset-0 bg-gradient-to-tr ${project.color} z-0`} />
                  
                  {/* Simulated interface card */}
                  <div className={`absolute inset-4 rounded-2xl ${project.bgImage} border border-white/5 flex flex-col justify-between p-6 overflow-hidden`}>
                    {/* Header */}
                    <div className="flex justify-between items-center w-full">
                      <div className="flex space-x-1.5">
                        <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                        <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                        <div className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                      </div>
                      <div className="text-[10px] tracking-widest text-zinc-500 font-mono">BISHESH.STUDIO</div>
                    </div>

                    {/* Middle Title */}
                    <div className="text-center py-6">
                      <div className="font-display text-4xl md:text-5xl font-extrabold text-white tracking-widest leading-none drop-shadow-lg select-none">
                        {project.title}
                      </div>
                      <div className="text-[10px] tracking-widest text-zinc-400 mt-2 font-mono">STAGING ENVIRONMENT V1.0</div>
                    </div>

                    {/* Footer */}
                    <div className="flex justify-between items-center w-full border-t border-white/5 pt-4 text-[10px] text-zinc-500 font-mono">
                      <span>SECURE_SHA_256</span>
                      <span>ACTIVE_DEV</span>
                    </div>

                    {/* Hover Glow */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-accent-purple/10 to-accent-cyan/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                  </div>
                </div>
              </div>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
