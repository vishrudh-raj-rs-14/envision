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
      {/* Drifting Lines Layer - Minimal & Spaced with Subtle Opacity */}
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
            className="w-full h-full bg-blue-500/8 animate-appear-disappear"
            style={{ 
              animationDuration: `${line.fadeDuration}s`,
              animationDelay: `${line.delay}s`
            }} 
          />
        </div>
      ))}
    </div>
  );
}
