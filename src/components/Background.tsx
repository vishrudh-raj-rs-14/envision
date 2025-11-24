import { useEffect, useState } from 'react';

export default function Background() {
  const [driftingLines, setDriftingLines] = useState<{ id: number; type: 'h' | 'v'; pos: number; duration: number; delay: number; fadeDuration: number }[]>([]);

  useEffect(() => {
    // Generate minimal drifting lines (only 8 total for clean look)
    const lines = Array.from({ length: 8 }).map((_, i) => ({
      id: i,
      type: (Math.random() > 0.5 ? 'h' : 'v') as 'h' | 'v',
      pos: Math.random() * 100,
      duration: 20 + Math.random() * 20, // Slow drift duration
      delay: Math.random() * 10,
      fadeDuration: 4 + Math.random() * 4, // Random fade cycle duration
    }));
    
    setDriftingLines(lines);
  }, []);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      {/* Drifting Lines Layer - Minimal & Spaced */}
      {driftingLines.map((line) => (
        <div
          key={line.id}
          // Combine movement animation (scan) with opacity animation (appear-disappear)
          className={`absolute bg-blue-500/30 animate-appear-disappear ${
            line.type === 'h' 
              ? 'w-full h-[1px] animate-scan-vertical'  // Horizontal line moves vertically
              : 'h-full w-[1px] animate-scan-horizontal' // Vertical line moves horizontally
          }`}
          style={{
            [line.type === 'h' ? 'top' : 'left']: `${line.pos}%`,
            // We can't easily set distinct durations for multiple animations in pure Tailwind/CSS class string without custom CSS.
            // But 'animate-appear-disappear' is defined in config.
            // To make them run independently, we can nest divs or use specific style properties if supported.
            // Here, we'll apply the scan duration to the main animation style, and let the fade inherit or use a wrapper.
            // ACTUALLY: Tailwind's 'animate-' classes overwrite 'animation' property.
            // To mix animations, we should wrap the line in a container that handles movement, 
            // while the inner line handles fading.
          }}
        >
           {/* Inner div handles the Fading */}
           <div 
             className="w-full h-full bg-blue-500/30 animate-appear-disappear"
             style={{ animationDuration: `${line.fadeDuration}s` }}
           />
        </div>
      ))}
      
      {/* 
         Correction: The above logic with nested div is better.
         Outer div: Positions and Moves (Drifts)
         Inner div: Fades In and Out
      */}
      
      {driftingLines.map((line) => (
        <div
          key={line.id}
          className={`absolute ${
            line.type === 'h' 
              ? 'w-full h-[1px] animate-scan-vertical' 
              : 'h-full w-[1px] animate-scan-horizontal'
          }`}
          style={{
            [line.type === 'h' ? 'top' : 'left']: `${line.pos}%`,
            animationDuration: `${line.duration}s`,
            animationDelay: `${line.delay}s`,
          }}
        >
          {/* Inner element that actually contains the visible line and fades */}
          <div 
            className="w-full h-full bg-blue-500/30 animate-appear-disappear"
            style={{ 
              animationDuration: `${line.fadeDuration}s`,
              animationDelay: `${line.delay}s` // Sync start or random
            }} 
          />
        </div>
      ))}
    </div>
  );
}
