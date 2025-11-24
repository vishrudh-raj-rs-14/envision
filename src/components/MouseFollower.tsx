import { useEffect, useRef } from 'react';

export default function MouseFollower() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    let animationFrameId: number;
    let mouseX = -300; // Start off-screen (center of 600px is 300)
    let mouseY = -300;
    let currentX = -300;
    let currentY = -300;

    const moveCursor = () => {
      // Smooth follow with slightly faster interpolation for responsiveness
      currentX += (mouseX - currentX) * 0.15;
      currentY += (mouseY - currentY) * 0.15;

      // Center the cursor: The div is 600x600, so we need to subtract 300 (half width/height)
      // However, the div has '-translate-x-1/2' class which handles the centering if we position it at the mouse coordinates directly.
      // So we just need to translate to the current X/Y.
      cursor.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;
      animationFrameId = requestAnimationFrame(moveCursor);
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    window.addEventListener('mousemove', handleMouseMove);
    animationFrameId = requestAnimationFrame(moveCursor);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div 
      ref={cursorRef}
      className="pointer-events-none fixed top-0 left-0 z-50 w-[600px] h-[600px] bg-blue-500/10 blur-[100px] mix-blend-screen will-change-transform"
      style={{ 
        transform: 'translate3d(-300px, -300px, 0) translate(-50%, -50%)' 
      }} 
    />
  );
}
