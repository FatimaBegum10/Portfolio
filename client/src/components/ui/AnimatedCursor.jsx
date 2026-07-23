import { useEffect, useState } from 'react';

const AnimatedCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    const handleMove = (event) => {
      setPosition({ x: event.clientX, y: event.clientY });
    };

    const handlePointerEnter = () => setHovering(true);
    const handlePointerLeave = () => setHovering(false);

    window.addEventListener('pointermove', handleMove);
    document.addEventListener('mouseover', (event) => {
      if (event.target.closest('button, a, [role="button"]')) {
        handlePointerEnter();
      } else {
        handlePointerLeave();
      }
    });

    return () => {
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('mouseover', handlePointerEnter);
      document.removeEventListener('mouseover', handlePointerLeave);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-[999]">
      <div
        className={`absolute pointer-events-none z-50 h-5 w-5 rounded-full bg-white transition-all duration-200 ${hovering ? 'scale-150 bg-accent' : 'scale-100 bg-white/80'}`}
        style={{ transform: `translate3d(${position.x - 10}px, ${position.y - 10}px, 0)` }}
      />
    </div>
  );
};

export default AnimatedCursor;
