import { useState, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SmoothScroll from './components/SmoothScroll';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Toolbox from './components/Toolbox';
import InteractiveCanvas from './components/InteractiveCanvas';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const [activeTool, setActiveTool] = useState('move');
  const [brushColor, setBrushColor] = useState('#c084fc');
  const [brushSize, setBrushSize] = useState(10);
  const [shapeType, setShapeType] = useState('rect');
  const [isShapeFilled, setIsShapeFilled] = useState(false);
  const [drawings, setDrawings] = useState([]);
  const [isCropActive, setIsCropActive] = useState(false);
  const [cropArea, setCropArea] = useState({ x: 300, y: 200, width: 450, height: 350 });
  const [activeTheme, setActiveTheme] = useState('purple-cyan');
  const [zoomLevel, setZoomLevel] = useState(1.0);
  const [isTyping, setIsTyping] = useState(false);

  // Dynamically update site accent color CSS variables based on activeTheme
  useEffect(() => {
    const root = document.documentElement;
    if (activeTheme === 'purple-cyan') {
      root.style.setProperty('--color-accent-purple', '#c084fc');
      root.style.setProperty('--color-accent-cyan', '#22d3ee');
      root.style.setProperty('--color-accent-orange', '#fb923c');
    } else if (activeTheme === 'orange-pink') {
      root.style.setProperty('--color-accent-purple', '#fb923c');
      root.style.setProperty('--color-accent-cyan', '#ec4899');
      root.style.setProperty('--color-accent-orange', '#22d3ee');
    } else if (activeTheme === 'cyan-green') {
      root.style.setProperty('--color-accent-purple', '#22d3ee');
      root.style.setProperty('--color-accent-cyan', '#4ade80');
      root.style.setProperty('--color-accent-orange', '#c084fc');
    } else if (activeTheme === 'white-zinc') {
      root.style.setProperty('--color-accent-purple', '#ffffff');
      root.style.setProperty('--color-accent-cyan', '#71717a');
      root.style.setProperty('--color-accent-orange', '#a1a1aa');
    }
  }, [activeTheme]);

  // Refresh GSAP ScrollTrigger computations when layout zoom level changes
  useEffect(() => {
    ScrollTrigger.refresh();
  }, [zoomLevel]);

  const handleClearCanvas = () => {
    setDrawings([]);
    setIsCropActive(false);
    setIsTyping(false);
  };

  // Keyboard shortcuts for Photoshop toolbox
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Don't trigger shortcuts when user is typing in forms
      if (
        document.activeElement.tagName === 'INPUT' || 
        document.activeElement.tagName === 'TEXTAREA' ||
        document.activeElement.isContentEditable
      ) {
        return;
      }

      const key = e.key.toLowerCase();
      if (key === 'v') {
        setActiveTool('move');
      } else if (key === 'b') {
        setActiveTool('brush');
      } else if (key === 'u') {
        setActiveTool('shape');
      } else if (key === 'c') {
        setActiveTool('crop');
        setIsCropActive(true);
      } else if (key === 'i') {
        setActiveTool('theme');
      } else if (key === 't') {
        setActiveTool('text');
      } else if (key === 'z') {
        setActiveTool('zoom');
      } else if (key === 'r') {
        handleClearCanvas();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Lock scrolling when painting, drawing shapes, or editing text
  const isScrollLocked = activeTool === 'brush' || activeTool === 'shape' || (activeTool === 'crop' && isCropActive) || isTyping;

  return (
    <SmoothScroll isScrollLocked={isScrollLocked}>
      {/* Hide standard cursor follower when drawing to avoid double pointers */}
      {activeTool === 'move' && <CustomCursor />}

      {/* Floating vertical photoshop toolbox */}
      <Toolbox
        activeTool={activeTool}
        setActiveTool={setActiveTool}
        brushColor={brushColor}
        setBrushColor={setBrushColor}
        brushSize={brushSize}
        setBrushSize={setBrushSize}
        shapeType={shapeType}
        setShapeType={setShapeType}
        isShapeFilled={isShapeFilled}
        setIsShapeFilled={setIsShapeFilled}
        onClearCanvas={handleClearCanvas}
        activeTheme={activeTheme}
        onChangeTheme={setActiveTheme}
        zoomLevel={zoomLevel}
        setZoomLevel={setZoomLevel}
      />

      {/* Sticky navigation header */}
      <Navbar />

      {/* Workspace Canvas (Photoshop Canvas wrapper) */}
      <div 
        className="relative w-full"
        style={{ zoom: zoomLevel }}
      >
        {/* Floating Canvas Overlay for sketching */}
        <InteractiveCanvas
          activeTool={activeTool}
          brushColor={brushColor}
          brushSize={brushSize}
          shapeType={shapeType}
          isShapeFilled={isShapeFilled}
          drawings={drawings}
          setDrawings={setDrawings}
          isCropActive={isCropActive}
          setIsCropActive={setIsCropActive}
          cropArea={cropArea}
          setCropArea={setCropArea}
          zoomLevel={zoomLevel}
          setZoomLevel={setZoomLevel}
          isTyping={isTyping}
          setIsTyping={setIsTyping}
        />

        {/* Main sections */}
        <main className="bg-dark-bg text-zinc-100 selection:bg-accent-cyan/35 selection:text-white">
          <Hero />
          <About />
          <Projects />
          <Contact />
        </main>
      </div>
    </SmoothScroll>
  );
}

export default App;
