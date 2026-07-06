import { useState, useEffect, useRef } from 'react';

export default function InteractiveCanvas({
  activeTool,
  brushColor,
  brushSize,
  shapeType,
  isShapeFilled,
  drawings,
  setDrawings,
  isCropActive,
  setIsCropActive,
  cropArea,
  setCropArea,
  zoomLevel,
  setZoomLevel,
  isTyping,
  setIsTyping
}) {
  const containerRef = useRef(null);
  const inputRef = useRef(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [currentPoints, setCurrentPoints] = useState([]);
  const [shapeStart, setShapeStart] = useState(null);
  const [shapeEnd, setShapeEnd] = useState(null);
  const [docHeight, setDocHeight] = useState(0);
  const [isAltPressed, setIsAltPressed] = useState(false);
  const [typingState, setTypingState] = useState(null);
  const [typingText, setTypingText] = useState('');

  // Crop drag states
  const [isDraggingCrop, setIsDraggingCrop] = useState(false);
  const [isResizingCrop, setIsResizingCrop] = useState(false);
  const dragStartOffset = useRef({ x: 0, y: 0 });

  // Sync scroll lock with App typing state
  useEffect(() => {
    if (setIsTyping) {
      setIsTyping(!!typingState);
    }
  }, [typingState, setIsTyping]);

  // Auto-focus input box when typing starts
  useEffect(() => {
    if (typingState && inputRef.current) {
      inputRef.current.focus();
    }
  }, [typingState]);

  // Update canvas height to cover entire document on mount and window resize
  useEffect(() => {
    const updateSize = () => {
      if (containerRef.current) {
        setDocHeight(document.documentElement.scrollHeight);
      }
    };
    updateSize();
    window.addEventListener('resize', updateSize);
    
    // Periodically poll for document height changes (e.g. content loading/collapsing)
    const interval = setInterval(updateSize, 1000);
    
    return () => {
      window.removeEventListener('resize', updateSize);
      clearInterval(interval);
    };
  }, []);

  // Monitor alt key for dynamic zoom cursor and Alt+click zooming
  useEffect(() => {
    const handleAltChange = (e) => {
      setIsAltPressed(e.altKey);
    };
    window.addEventListener('keydown', handleAltChange);
    window.addEventListener('keyup', handleAltChange);
    return () => {
      window.removeEventListener('keydown', handleAltChange);
      window.removeEventListener('keyup', handleAltChange);
    };
  }, []);

  // Keyboard listener to press Escape to exit crop
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsCropActive(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [setIsCropActive]);

  const getCoordinates = (e) => {
    if (!containerRef.current) return { x: 0, y: 0 };
    const rect = containerRef.current.getBoundingClientRect();
    
    // Use touch coords if touch event
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    
    // Absolute position relative to container top/left, normalized by zoomLevel scale
    const x = (clientX - rect.left) / zoomLevel;
    const y = (clientY - rect.top) / zoomLevel;
    return { x, y };
  };

  const commitTyping = () => {
    if (typingState && typingText.trim()) {
      setDrawings(prev => [
        ...prev,
        {
          type: 'text',
          x: typingState.x,
          y: typingState.y,
          text: typingText,
          color: brushColor,
          size: brushSize * 1.5 + 12
        }
      ]);
    }
    setTypingState(null);
    setTypingText('');
  };

  // Commit text if activeTool changes
  useEffect(() => {
    if (activeTool !== 'text' && typingState) {
      commitTyping();
    }
  }, [activeTool]);

  const handleMouseDown = (e) => {
    if (activeTool === 'move' || activeTool === 'theme') return;

    // Text Tool Click
    if (activeTool === 'text') {
      const { x, y } = getCoordinates(e);
      if (typingState) {
        commitTyping();
      }
      setTypingState({ x, y });
      setTypingText('');
      return;
    }

    // Zoom Tool Click
    if (activeTool === 'zoom') {
      const isZoomOut = e.altKey;
      if (isZoomOut) {
        setZoomLevel(prev => Math.max(0.5, prev - 0.1));
      } else {
        setZoomLevel(prev => Math.min(2.0, prev + 0.1));
      }
      return;
    }
    
    // If Crop Tool is active, click to set crop handles (handled separately)
    if (activeTool === 'crop') {
      const { x, y } = getCoordinates(e);
      // Check if clicked inside crop box to drag, or bottom-right corner to resize
      // Since crop box is relative to viewport (fixed), we need viewport coords
      const clientX = e.clientX;
      const clientY = e.clientY;
      
      const boxRight = cropArea.x + cropArea.width;
      const boxBottom = cropArea.y + cropArea.height;
      const resizeThreshold = 15; // px handle area
      
      if (
        clientX >= boxRight - resizeThreshold && 
        clientX <= boxRight + 5 &&
        clientY >= boxBottom - resizeThreshold && 
        clientY <= boxBottom + 5
      ) {
        setIsResizingCrop(true);
        e.stopPropagation();
        return;
      } else if (
        clientX >= cropArea.x && 
        clientX <= boxRight &&
        clientY >= cropArea.y && 
        clientY <= boxBottom
      ) {
        setIsDraggingCrop(true);
        dragStartOffset.current = {
          x: clientX - cropArea.x,
          y: clientY - cropArea.y
        };
        e.stopPropagation();
        return;
      } else {
        // Start a brand new crop box at click position
        setIsCropActive(true);
        setCropArea({
          x: clientX,
          y: clientY,
          width: 50,
          height: 50
        });
        setIsResizingCrop(true);
        return;
      }
    }

    const { x, y } = getCoordinates(e);
    setIsDrawing(true);

    if (activeTool === 'brush') {
      setCurrentPoints([{ x, y }]);
    } else if (activeTool === 'shape') {
      setShapeStart({ x, y });
      setShapeEnd({ x, y });
    }
  };

  const handleMouseMove = (e) => {
    // Handling crop resize/drag
    if (activeTool === 'crop') {
      const clientX = e.clientX;
      const clientY = e.clientY;

      if (isResizingCrop) {
        setCropArea(prev => ({
          ...prev,
          width: Math.max(50, clientX - prev.x),
          height: Math.max(50, clientY - prev.y)
        }));
      } else if (isDraggingCrop) {
        setCropArea(prev => ({
          ...prev,
          x: clientX - dragStartOffset.current.x,
          y: clientY - dragStartOffset.current.y
        }));
      }
      return;
    }

    if (!isDrawing) return;
    const { x, y } = getCoordinates(e);

    if (activeTool === 'brush') {
      setCurrentPoints(prev => [...prev, { x, y }]);
    } else if (activeTool === 'shape' && shapeStart) {
      setShapeEnd({ x, y });
    }
  };

  const handleMouseUp = () => {
    setIsDraggingCrop(false);
    setIsResizingCrop(false);

    if (!isDrawing) return;
    setIsDrawing(false);

    if (activeTool === 'brush' && currentPoints.length > 1) {
      setDrawings(prev => [
        ...prev,
        {
          type: 'path',
          points: currentPoints,
          color: brushColor,
          size: brushSize
        }
      ]);
      setCurrentPoints([]);
    } else if (activeTool === 'shape' && shapeStart && shapeEnd) {
      const dx = Math.abs(shapeEnd.x - shapeStart.x);
      const dy = Math.abs(shapeEnd.y - shapeStart.y);
      if (dx > 5 || dy > 5) {
        setDrawings(prev => [
          ...prev,
          {
            type: shapeType,
            start: shapeStart,
            end: shapeEnd,
            color: brushColor,
            fill: isShapeFilled
          }
        ]);
      }
      setShapeStart(null);
      setShapeEnd(null);
    }
  };

  // Convert points array to smooth SVG path string
  const getPathData = (points) => {
    if (points.length === 0) return '';
    let d = `M ${points[0].x} ${points[0].y}`;
    for (let i = 1; i < points.length; i++) {
      d += ` L ${points[i].x} ${points[i].y}`;
    }
    return d;
  };

  return (
    <div
      ref={containerRef}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onTouchStart={handleMouseDown}
      onTouchMove={handleMouseMove}
      onTouchEnd={handleMouseUp}
      className={`absolute top-0 left-0 w-full z-30 select-none ${activeTool === 'move' ? 'pointer-events-none' : 'pointer-events-auto'}`}
      style={{ 
        height: `${docHeight}px`,
        cursor: activeTool === 'brush' ? 'crosshair' : activeTool === 'shape' ? 'cell' : activeTool === 'crop' ? 'nwse-resize' : activeTool === 'zoom' ? (isAltPressed ? 'zoom-out' : 'zoom-in') : 'default' 
      }}
    >
      {/* SVG Canvas for drawing vectors */}
      <svg className="w-full h-full">
        {/* Render Saved Drawings */}
        {drawings.map((draw, index) => {
          if (draw.type === 'path') {
            return (
              <path
                key={index}
                d={getPathData(draw.points)}
                fill="none"
                stroke={draw.color}
                strokeWidth={draw.size}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            );
          } else if (draw.type === 'rect') {
            const x = Math.min(draw.start.x, draw.end.x);
            const y = Math.min(draw.start.y, draw.end.y);
            const width = Math.abs(draw.end.x - draw.start.x);
            const height = Math.abs(draw.end.y - draw.start.y);
            return (
              <rect
                key={index}
                x={x}
                y={y}
                width={width}
                height={height}
                fill={draw.fill ? draw.color : 'none'}
                stroke={draw.color}
                strokeWidth={4}
                rx={4}
              />
            );
          } else if (draw.type === 'circle') {
            const rx = Math.abs(draw.end.x - draw.start.x) / 2;
            const ry = Math.abs(draw.end.y - draw.start.y) / 2;
            const cx = Math.min(draw.start.x, draw.end.x) + rx;
            const cy = Math.min(draw.start.y, draw.end.y) + ry;
            return (
              <ellipse
                key={index}
                cx={cx}
                cy={cy}
                rx={rx}
                ry={ry}
                fill={draw.fill ? draw.color : 'none'}
                stroke={draw.color}
                strokeWidth={4}
              />
            );
          } else if (draw.type === 'text') {
            return (
              <text
                key={index}
                x={draw.x}
                y={draw.y + draw.size * 0.8}
                fill={draw.color}
                fontSize={draw.size}
                fontFamily="Syne, sans-serif"
                fontWeight="bold"
                className="select-none"
              >
                {draw.text}
              </text>
            );
          }
          return null;
        })}

        {/* Render Current Active Drawing Preview */}
        {activeTool === 'brush' && currentPoints.length > 0 && (
          <path
            d={getPathData(currentPoints)}
            fill="none"
            stroke={brushColor}
            strokeWidth={brushSize}
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity={0.8}
          />
        )}

        {/* Render Current Active Shape Preview */}
        {activeTool === 'shape' && shapeStart && shapeEnd && (
          shapeType === 'rect' ? (
            <rect
              x={Math.min(shapeStart.x, shapeEnd.x)}
              y={Math.min(shapeStart.y, shapeEnd.y)}
              width={Math.abs(shapeEnd.x - shapeStart.x)}
              height={Math.abs(shapeEnd.y - shapeStart.y)}
              fill={isShapeFilled ? brushColor : 'none'}
              stroke={brushColor}
              strokeWidth={3}
              strokeDasharray="4 4"
              rx={4}
              opacity={0.8}
            />
          ) : (
            <ellipse
              cx={Math.min(shapeStart.x, shapeEnd.x) + Math.abs(shapeEnd.x - shapeStart.x) / 2}
              cy={Math.min(shapeStart.y, shapeEnd.y) + Math.abs(shapeEnd.y - shapeStart.y) / 2}
              rx={Math.abs(shapeEnd.x - shapeStart.x) / 2}
              ry={Math.abs(shapeEnd.y - shapeStart.y) / 2}
              fill={isShapeFilled ? brushColor : 'none'}
              stroke={brushColor}
              strokeWidth={3}
              strokeDasharray="4 4"
              opacity={0.8}
            />
          )
        )}
      </svg>

      {/* Viewport-fixed Crop Overlay Mask */}
      {activeTool === 'crop' && isCropActive && (
        <div className="fixed inset-0 w-full h-full z-40 pointer-events-none">
          {/* Crop Bounding Box Visualizer with shadow backdrop */}
          <div 
            className="absolute border-2 border-dashed border-accent-orange pointer-events-auto"
            style={{
              left: `${cropArea.x}px`,
              top: `${cropArea.y}px`,
              width: `${cropArea.width}px`,
              height: `${cropArea.height}px`,
              boxShadow: '0 0 0 9999px rgba(3, 3, 3, 0.75)',
            }}
          >
            {/* Corner Resize Handler */}
            <div className="absolute bottom-0 right-0 w-4 h-4 bg-accent-orange border border-white cursor-nwse-resize transform translate-x-1 translate-y-1 rounded-sm" />
            
            {/* Drag Handle Indicator */}
            <div className="absolute -top-6 left-0 bg-accent-orange text-dark-bg text-[9px] font-bold px-2 py-0.5 rounded-t-md select-none pointer-events-none uppercase tracking-wider flex items-center space-x-1.5">
              <span>DRAG TO MOVE | CORNER TO RESIZE</span>
            </div>

            {/* Close Button Inside Crop Area */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                setIsCropActive(false);
              }}
              className="absolute -top-7 -right-1 bg-zinc-900 border border-white/20 text-white hover:bg-white hover:text-dark-bg text-[9px] font-bold px-2 py-0.5 rounded-t-md select-none transition-colors"
            >
              RESET
            </button>
          </div>
        </div>
      )}

      {/* Active typing input overlay */}
      {activeTool === 'text' && typingState && (
        <input
          ref={inputRef}
          type="text"
          value={typingText}
          onChange={(e) => setTypingText(e.target.value)}
          onBlur={commitTyping}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              commitTyping();
            } else if (e.key === 'Escape') {
              setTypingState(null);
              setTypingText('');
            }
          }}
          onMouseDown={(e) => e.stopPropagation()}
          className="absolute bg-transparent border border-dashed border-zinc-500/50 outline-none font-bold text-left px-1.5 py-0.5 select-text"
          style={{
            left: `${typingState.x}px`,
            top: `${typingState.y}px`,
            color: brushColor,
            fontSize: `${brushSize * 1.5 + 12}px`,
            fontFamily: 'Syne, sans-serif',
            transform: 'translateY(-10%)',
            caretColor: brushColor,
            width: `${Math.max(120, typingText.length * (brushSize * 0.9 + 10))}px`,
            zIndex: 100
          }}
        />
      )}
    </div>
  );
}
