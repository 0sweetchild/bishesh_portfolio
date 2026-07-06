import { useState } from 'react';
import { 
  MousePointer, 
  Paintbrush, 
  Square, 
  Circle, 
  Crop, 
  Palette, 
  Trash2, 
  Settings2,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  Type
} from 'lucide-react';

export default function Toolbox({ 
  activeTool, 
  setActiveTool, 
  brushColor, 
  setBrushColor, 
  brushSize, 
  setBrushSize,
  shapeType,
  setShapeType,
  isShapeFilled,
  setIsShapeFilled,
  onClearCanvas,
  activeTheme,
  onChangeTheme,
  zoomLevel,
  setZoomLevel
}) {
  const [showSettings, setShowSettings] = useState(false);

  const tools = [
    { id: 'move', icon: <MousePointer size={20} />, label: 'Move Tool (V)', desc: 'Interact with website and scroll' },
    { id: 'brush', icon: <Paintbrush size={20} />, label: 'Brush Tool (B)', desc: 'Paint on top of screen' },
    { id: 'shape', icon: <Square size={20} />, label: 'Shape Tool (U)', desc: 'Draw custom rectangles/circles' },
    { id: 'crop', icon: <Crop size={20} />, label: 'Crop Tool (C)', desc: 'Simulate screen cropping' },
    { id: 'text', icon: <Type size={20} />, label: 'Type Tool (T)', desc: 'Click and type text on page' },
    { id: 'theme', icon: <Palette size={20} />, label: 'Color Theme (I)', desc: 'Change website accent palette' },
    { id: 'zoom', icon: <ZoomIn size={20} />, label: 'Zoom Tool (Z)', desc: 'Scale website canvas view' }
  ];

  const colors = [
    { name: 'white', value: '#ffffff' },
    { name: 'purple', value: '#c084fc' },
    { name: 'cyan', value: '#22d3ee' },
    { name: 'orange', value: '#fb923c' },
    { name: 'pink', value: '#ec4899' },
    { name: 'green', value: '#4ade80' }
  ];

  const themes = [
    { id: 'purple-cyan', name: 'Nebula', primary: '#c084fc', secondary: '#22d3ee' },
    { id: 'orange-pink', name: 'Sunset', primary: '#fb923c', secondary: '#ec4899' },
    { id: 'cyan-green', name: 'Cyberpunk', primary: '#22d3ee', secondary: '#4ade80' },
    { id: 'white-zinc', name: 'Monochrome', primary: '#ffffff', secondary: '#71717a' }
  ];

  const handleToolSelect = (toolId) => {
    setActiveTool(toolId);
    if (toolId !== 'move') {
      setShowSettings(true);
    } else {
      setShowSettings(false);
    }
  };

  return (
    <div className="fixed left-4 top-1/2 -translate-y-1/2 z-[100] flex items-start space-x-3 pointer-events-none">
      {/* Photoshop Main Vertical Toolbox */}
      <div className="toolbox-ui flex flex-col bg-zinc-950/85 border border-white/10 rounded-2xl p-2.5 glass shadow-2xl space-y-2 pointer-events-auto w-14 items-center">
        {/* Toolbox Header / Drag simulator handle */}
        <div className="w-8 h-1 bg-zinc-800 rounded-full mb-2 cursor-grab active:cursor-grabbing" />

        {tools.map((tool) => (
          <button
            key={tool.id}
            onClick={() => handleToolSelect(tool.id)}
            className={`relative p-3 rounded-xl transition-all duration-300 group hover:bg-white/10 ${activeTool === tool.id ? 'bg-gradient-to-tr from-accent-purple/40 to-accent-cyan/40 border border-white/20 text-white' : 'text-zinc-500 hover:text-zinc-200'}`}
            title={tool.label}
          >
            {tool.icon}
            
            {/* Tooltip */}
            <div className="absolute left-16 top-1/2 -translate-y-1/2 w-48 bg-zinc-900 border border-white/10 p-2.5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none shadow-xl glass z-[200]">
              <div className="text-xs font-bold text-white mb-0.5">{tool.label}</div>
              <div className="text-[10px] text-zinc-400 font-normal leading-normal">{tool.desc}</div>
            </div>
          </button>
        ))}

        <div className="h-[1px] w-8 bg-zinc-800 my-2" />

        {/* Clear/Reset Canvas Button */}
        <button
          onClick={onClearCanvas}
          className="p-3 rounded-xl text-zinc-500 hover:text-red-400 hover:bg-red-500/10 transition-all duration-300 group relative"
          title="Clear Screen (R)"
        >
          <Trash2 size={20} />
          <div className="absolute left-16 top-1/2 -translate-y-1/2 w-32 bg-zinc-900 border border-white/10 p-2 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none shadow-xl glass z-[200]">
            <div className="text-xs font-bold text-white">Clear Canvas (R)</div>
            <div className="text-[10px] text-zinc-400">Clear all sketches</div>
          </div>
        </button>

        {/* Settings Toggle Button */}
        {activeTool !== 'move' && (
          <button
            onClick={() => setShowSettings(!showSettings)}
            className={`p-3 rounded-xl transition-all duration-300 hover:bg-white/10 ${showSettings ? 'text-accent-cyan bg-white/5' : 'text-zinc-500'}`}
            title="Toggle Settings Panel"
          >
            <Settings2 size={20} />
          </button>
        )}
      </div>

      {/* Fly-out Context Settings Panel */}
      {showSettings && activeTool !== 'move' && (
        <div className="toolbox-ui flex bg-zinc-950/90 border border-white/10 rounded-2xl p-5 glass shadow-2xl pointer-events-auto flex-col w-56 animate-fade-in text-xs text-zinc-300 space-y-4">
          <div className="flex justify-between items-center border-b border-white/5 pb-2">
            <span className="font-bold tracking-wider text-white uppercase">{activeTool} OPTIONS</span>
            <button 
              onClick={() => setShowSettings(false)}
              className="text-zinc-500 hover:text-white"
            >
              <ChevronRight size={16} />
            </button>
          </div>

          {/* Context Options: BRUSH OR TEXT */}
          {(activeTool === 'brush' || activeTool === 'text') && (
            <div className="space-y-4">
              {/* Color Selection */}
              <div>
                <span className="block font-bold text-zinc-400 mb-2">
                  {activeTool === 'text' ? 'FONT COLOR' : 'BRUSH COLOR'}
                </span>
                <div className="grid grid-cols-6 gap-2">
                  {colors.map((c) => (
                    <button
                      key={c.name}
                      onClick={() => setBrushColor(c.value)}
                      className={`w-6 h-6 rounded-full border border-white/20 relative transition-transform hover:scale-110 active:scale-95 ${brushColor === c.value ? 'ring-2 ring-white ring-offset-2 ring-offset-black' : ''}`}
                      style={{ backgroundColor: c.value }}
                      title={c.name}
                    />
                  ))}
                </div>
              </div>

              {/* Stroke Size */}
              <div>
                <div className="flex justify-between mb-2">
                  <span className="font-bold text-zinc-400">
                    {activeTool === 'text' ? 'FONT SIZE' : 'BRUSH SIZE'}
                  </span>
                  <span className="font-mono font-bold text-accent-cyan">{brushSize}px</span>
                </div>
                <input 
                  type="range"
                  min="2"
                  max="40"
                  value={brushSize}
                  onChange={(e) => setBrushSize(parseInt(e.target.value))}
                  className="w-full h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-accent-cyan"
                />
              </div>
            </div>
          )}

          {/* Context Options: SHAPE */}
          {activeTool === 'shape' && (
            <div className="space-y-4">
              {/* Shape Selector */}
              <div>
                <span className="block font-bold text-zinc-400 mb-2">SHAPE TYPE</span>
                <div className="flex space-x-2">
                  <button
                    onClick={() => setShapeType('rect')}
                    className={`flex-1 py-2 px-3 border border-white/10 rounded-xl flex items-center justify-center space-x-1.5 transition-colors ${shapeType === 'rect' ? 'bg-accent-purple/20 border-accent-purple text-white font-bold' : 'hover:bg-white/5'}`}
                  >
                    <Square size={14} />
                    <span>Rectangle</span>
                  </button>
                  <button
                    onClick={() => setShapeType('circle')}
                    className={`flex-1 py-2 px-3 border border-white/10 rounded-xl flex items-center justify-center space-x-1.5 transition-colors ${shapeType === 'circle' ? 'bg-accent-purple/20 border-accent-purple text-white font-bold' : 'hover:bg-white/5'}`}
                  >
                    <Circle size={14} />
                    <span>Circle</span>
                  </button>
                </div>
              </div>

              {/* Fill Shape Checkbox */}
              <div className="flex items-center justify-between">
                <span className="font-bold text-zinc-400">FILL SHAPE</span>
                <button
                  type="button"
                  onClick={() => setIsShapeFilled(!isShapeFilled)}
                  className={`w-10 h-6 flex items-center rounded-full p-1 duration-300 cursor-pointer ${isShapeFilled ? 'bg-accent-cyan' : 'bg-zinc-800'}`}
                >
                  <div className={`bg-white w-4 h-4 rounded-full shadow-md transform duration-300 ${isShapeFilled ? 'translate-x-4' : 'translate-x-0'}`} />
                </button>
              </div>

              {/* Shape Color */}
              <div>
                <span className="block font-bold text-zinc-400 mb-2">SHAPE COLOR</span>
                <div className="grid grid-cols-6 gap-2">
                  {colors.map((c) => (
                    <button
                      key={c.name}
                      onClick={() => setBrushColor(c.value)}
                      className={`w-6 h-6 rounded-full border border-white/20 relative transition-transform hover:scale-110 active:scale-95 ${brushColor === c.value ? 'ring-2 ring-white ring-offset-2 ring-offset-black' : ''}`}
                      style={{ backgroundColor: c.value }}
                      title={c.name}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Context Options: CROP */}
          {activeTool === 'crop' && (
            <div className="space-y-3">
              <span className="block font-bold text-zinc-400">INSTRUCTIONS</span>
              <p className="text-[10px] text-zinc-500 leading-relaxed">
                Click and drag anywhere on the screen to draw a crop focus bounding box. Everything else will be dimmed to focus attention on that segment.
              </p>
              <div className="border-t border-white/5 pt-2 flex space-x-2">
                <div className="text-[10px] font-mono text-accent-orange font-semibold">CROP ACTIVE</div>
              </div>
            </div>
          )}

          {/* Context Options: COLOR THEME */}
          {activeTool === 'theme' && (
            <div className="space-y-4">
              <span className="block font-bold text-zinc-400">SELECT ACCENT THEME</span>
              <div className="space-y-2">
                {themes.map((theme) => (
                  <button
                    key={theme.id}
                    onClick={() => onChangeTheme(theme.id)}
                    className={`w-full text-left p-2.5 rounded-xl border border-white/10 flex items-center justify-between transition-colors hover:bg-white/5 ${activeTheme === theme.id ? 'border-accent-cyan bg-white/5 font-bold text-white' : ''}`}
                  >
                    <span>{theme.name}</span>
                    <div className="flex space-x-1">
                      <div className="w-3.5 h-3.5 rounded-full border border-black/50" style={{ backgroundColor: theme.primary }} />
                      <div className="w-3.5 h-3.5 rounded-full border border-black/50" style={{ backgroundColor: theme.secondary }} />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Context Options: ZOOM */}
          {activeTool === 'zoom' && (
            <div className="space-y-4">
              <span className="block font-bold text-zinc-400">ZOOM OPTIONS</span>
              <div className="flex justify-between items-center bg-white/5 border border-white/10 rounded-xl p-3">
                <span className="text-zinc-400 font-semibold">Current Zoom</span>
                <span className="font-mono font-bold text-accent-cyan text-sm">{Math.round(zoomLevel * 100)}%</span>
              </div>
              <div className="flex space-x-2">
                <button
                  onClick={() => setZoomLevel(prev => Math.min(2.0, prev + 0.1))}
                  className="flex-1 py-3 px-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl flex items-center justify-center space-x-1.5 transition-colors font-bold text-white cursor-pointer"
                  title="Zoom In"
                >
                  <ZoomIn size={16} />
                  <span>In</span>
                </button>
                <button
                  onClick={() => setZoomLevel(prev => Math.max(0.5, prev - 0.1))}
                  className="flex-1 py-3 px-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl flex items-center justify-center space-x-1.5 transition-colors font-bold text-white cursor-pointer"
                  title="Zoom Out"
                >
                  <ZoomOut size={16} />
                  <span>Out</span>
                </button>
              </div>
              <button
                onClick={() => setZoomLevel(1.0)}
                className="w-full py-2.5 bg-accent-purple/20 hover:bg-accent-purple/30 border border-accent-purple/30 rounded-xl text-white font-bold transition-all text-center cursor-pointer"
              >
                Reset to 100%
              </button>
              <p className="text-[9px] text-zinc-500 text-center leading-normal mt-1">
                Tip: Click on the website page to zoom in, or Alt + Click to zoom out.
              </p>
            </div>
          )}

        </div>
      )}
    </div>
  );
}
