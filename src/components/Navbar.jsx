import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Menu, X, ArrowUpRight } from 'lucide-react';

export default function Navbar() {
  const navRef = useRef(null);
  const logoRef = useRef(null);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Initial fade in animation for navbar on load
    gsap.fromTo(navRef.current, 
      { y: -100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.2, ease: "power4.out", delay: 0.5 }
    );

    // Magnetic effect for the logo and buttons
    const magneticElements = document.querySelectorAll('.magnetic');
    magneticElements.forEach((el) => {
      const handleMouseMove = (e) => {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        
        gsap.to(el, {
          x: x * 0.35,
          y: y * 0.35,
          duration: 0.3,
          ease: "power2.out"
        });
      };

      const handleMouseLeave = () => {
        gsap.to(el, {
          x: 0,
          y: 0,
          duration: 0.6,
          ease: "elastic.out(1, 0.3)"
        });
      };

      el.addEventListener('mousemove', handleMouseMove);
      el.addEventListener('mouseleave', handleMouseLeave);

      return () => {
        el.removeEventListener('mousemove', handleMouseMove);
        el.removeEventListener('mouseleave', handleMouseLeave);
      };
    });
  }, []);

  const scrollToSection = (id) => {
    setIsOpen(false);
    const element = document.querySelector(id);
    if (element) {
      // Find element position and offset for sticky nav
      const yOffset = -80; 
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <nav 
      ref={navRef} 
      className="fixed top-0 left-0 w-full z-50 px-6 md:px-12 py-4 flex justify-between items-center glass border-b border-white/5 opacity-0"
    >
      {/* Logo */}
      <div 
        ref={logoRef} 
        className="magnetic text-2xl font-display font-extrabold tracking-tight cursor-pointer py-2 px-4 rounded-full transition-colors hover:text-accent-cyan"
        onClick={() => scrollToSection('#hero')}
      >
        BISHESH<span className="text-accent-purple">.</span>
      </div>

      {/* Desktop Menu */}
      <ul className="hidden md:flex items-center space-x-8 text-sm font-semibold tracking-wide text-zinc-400">
        {['#about', '#projects', '#contact'].map((link) => (
          <li key={link}>
            <button
              onClick={() => scrollToSection(link)}
              className="magnetic hover:text-white transition-colors relative py-2 px-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-accent-purple after:transition-all hover:after:w-full"
            >
              {link.replace('#', '').toUpperCase()}
            </button>
          </li>
        ))}
        <li>
          <button 
            onClick={() => scrollToSection('#contact')}
            className="magnetic flex items-center space-x-1 bg-white text-dark-bg hover:bg-accent-cyan hover:text-dark-bg font-bold px-5 py-2.5 rounded-full transition-all duration-300 shadow-lg shadow-white/5"
          >
            <span>HIRE ME</span>
            <ArrowUpRight size={16} />
          </button>
        </li>
      </ul>

      {/* Mobile Menu Icon */}
      <button 
        className="md:hidden p-2 text-white hover:text-accent-cyan transition-colors"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle Menu"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile Menu Panel */}
      <div 
        className={`fixed inset-0 w-full h-screen bg-dark-bg/95 backdrop-blur-2xl z-40 flex flex-col justify-center items-center space-y-8 text-2xl font-display transition-transform duration-500 md:hidden ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <button 
          className="absolute top-6 right-6 p-2 text-white hover:text-accent-cyan"
          onClick={() => setIsOpen(false)}
        >
          <X size={32} />
        </button>
        {['#hero', '#about', '#projects', '#contact'].map((link, idx) => (
          <button
            key={link}
            onClick={() => scrollToSection(link)}
            className="text-zinc-400 hover:text-white text-3xl font-extrabold uppercase tracking-widest transition-all hover:scale-110"
            style={{ transitionDelay: `${idx * 50}ms` }}
          >
            {link.replace('#', 'home')}
          </button>
        ))}
        <button 
          onClick={() => scrollToSection('#contact')}
          className="flex items-center space-x-2 bg-gradient-to-r from-accent-purple to-accent-cyan text-dark-bg font-extrabold px-8 py-4 rounded-full shadow-xl shadow-accent-purple/10"
        >
          <span>LET'S CONNECT</span>
          <ArrowUpRight size={20} />
        </button>
      </div>
    </nav>
  );
}
