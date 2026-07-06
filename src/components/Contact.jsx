import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, ArrowUp, Send } from 'lucide-react';

const LinkedinIcon = (props) => (
  <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const GithubIcon = (props) => (
  <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const FigmaIcon = (props) => (
  <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M5 5.5A3.5 3.5 0 0 1 8.5 2H12v7H8.5A3.5 3.5 0 0 1 5 5.5z" />
    <path d="M12 2h3.5a3.5 3.5 0 1 1 0 7H12V2z" />
    <path d="M5 12.5A3.5 3.5 0 0 1 8.5 9H12v7H8.5A3.5 3.5 0 0 1 5 12.5z" />
    <path d="M12 9h3.5a3.5 3.5 0 1 1-3.5 3.5V9z" />
    <path d="M5 19.5A3.5 3.5 0 0 1 8.5 16H12v3.5a3.5 3.5 0 1 1-7 0z" />
  </svg>
);

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const containerRef = useRef(null);
  const titleRef = useRef(null);
  const formRef = useRef(null);
  const footerRef = useRef(null);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');

  useEffect(() => {
    // Reveal header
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

    // Reveal form fields
    gsap.fromTo(formRef.current,
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: formRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse"
        }
      }
    );

    // Fade in footer items
    gsap.fromTo(footerRef.current,
      { opacity: 0 },
      {
        opacity: 1,
        duration: 1.5,
        ease: "power2.out",
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 95%",
          toggleActions: "play none none reverse"
        }
      }
    );
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus('Please fill in all fields.');
      return;
    }
    setStatus('Submitting...');
    // Simulate submission
    setTimeout(() => {
      setStatus('Message sent successfully! I will get back to you shortly.');
      setFormData({ name: '', email: '', message: '' });
    }, 1500);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const socials = [
    { icon: <Mail size={24} />, name: "Email", link: "mailto:maharjanb457@gmail.com" },
    { icon: <LinkedinIcon />, name: "LinkedIn", link: "https://www.linkedin.com/in/bishesh-maharjan-5a97012a7/" },
    { icon: <GithubIcon />, name: "GitHub", link: "https://github.com/0sweetchild" },
    { icon: <FigmaIcon />, name: "Figma", link: "https://www.figma.com/@aelalaij" }
  ];

  return (
    <section 
      id="contact" 
      ref={containerRef}
      className="relative min-h-screen flex flex-col justify-between px-6 md:px-12 pt-24 pb-12 bg-dark-bg border-t border-white/5 overflow-hidden"
    >
      {/* Background glow */}
      <div className="absolute bottom-0 left-1/3 w-[500px] h-[500px] bg-accent-purple/5 blur-[160px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto w-full z-10 flex-grow">
        {/* Section Label */}
        <div className="flex items-center space-x-3 mb-4">
          <div className="h-[1px] w-8 bg-accent-orange" />
          <span className="text-xs font-bold tracking-widest text-accent-orange uppercase">CONTACT</span>
        </div>

        {/* Section Title */}
        <h2 
          ref={titleRef}
          className="font-display text-4xl md:text-6xl font-extrabold text-white tracking-tight mb-16 select-none"
        >
          LET'S WORK <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-orange to-accent-purple">
            TOGETHER.
          </span>
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Left Column: Info & Socials */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-12">
            <div>
              <p className="text-zinc-400 text-lg leading-relaxed mb-6">
                Have a project in mind, want to build something together, or just looking to say hello? Drop a line in the form, or reach out directly on any social channel.
              </p>
              <div className="text-xl font-bold text-white hover:text-accent-cyan transition-colors py-2">
                <a href="mailto:maharjanb457@gmail.com">maharjanb457@gmail.com</a>
              </div>
              <div className="text-lg font-bold text-zinc-400 py-1">
                +977 9840339908
              </div>
            </div>

            {/* Social Grid */}
            <div className="grid grid-cols-2 gap-4">
              {socials.map((social, index) => (
                <a 
                  key={index}
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="magnetic flex items-center space-x-3 p-4 bg-white/5 border border-white/10 hover:border-white/20 rounded-2xl glass transition-colors group"
                >
                  <span className="text-zinc-400 group-hover:text-white transition-colors">
                    {social.icon}
                  </span>
                  <span className="text-sm font-bold text-zinc-400 group-hover:text-white transition-colors">
                    {social.name}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <form 
              ref={formRef}
              onSubmit={handleSubmit}
              className="space-y-6 bg-white/[0.02] border border-white/5 rounded-3xl p-8 glass"
            >
              {/* Form Input fields */}
              <div>
                <label htmlFor="name" className="block text-xs font-bold uppercase tracking-wider text-zinc-500 mb-2">Your Name</label>
                <input 
                  type="text" 
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Bishesh Maharjan"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-zinc-600 focus:outline-none focus:border-accent-purple transition-colors"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-zinc-500 mb-2">Email Address</label>
                <input 
                  type="email" 
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="maharjanb457@gmail.com"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-zinc-600 focus:outline-none focus:border-accent-purple transition-colors"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-bold uppercase tracking-wider text-zinc-500 mb-2">Message</label>
                <textarea 
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="4"
                  placeholder="Tell me about your project, timeline, and goals..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-zinc-600 focus:outline-none focus:border-accent-purple transition-colors resize-none"
                />
              </div>

              <button 
                type="submit"
                className="magnetic w-full flex items-center justify-center space-x-2 bg-gradient-to-r from-accent-orange to-accent-purple text-dark-bg font-extrabold py-4 rounded-xl shadow-xl shadow-accent-purple/10 active:scale-[0.98] transition-transform duration-300"
              >
                <span>SEND MESSAGE</span>
                <Send size={16} />
              </button>

              {status && (
                <div className={`text-sm mt-4 font-semibold text-center ${status.includes('successfully') ? 'text-green-400' : 'text-accent-orange'}`}>
                  {status}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>

      {/* Footer Area */}
      <footer 
        ref={footerRef}
        className="max-w-6xl mx-auto w-full border-t border-white/5 mt-20 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-zinc-600 space-y-4 md:space-y-0"
      >
        <div>
          &copy; {new Date().getFullYear()} BISHESH. STUDIO. ALL RIGHTS RESERVED.
        </div>
        <div className="flex items-center space-x-6">
          <span className="hover:text-white transition-colors cursor-pointer">PRIVACY POLICY</span>
          <span className="hover:text-white transition-colors cursor-pointer">TERMS OF SERVICE</span>
          
          {/* Scroll to Top Trigger */}
          <button 
            onClick={scrollToTop}
            className="magnetic p-3 bg-white/5 hover:bg-white text-zinc-400 hover:text-dark-bg border border-white/10 rounded-full transition-all duration-300"
            aria-label="Scroll to top"
          >
            <ArrowUp size={16} />
          </button>
        </div>
      </footer>
    </section>
  );
}
