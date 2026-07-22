import { useState, useEffect } from 'react';
import { motion, useMotionValue, AnimatePresence } from 'motion/react';

export function CustomCursor() {
  const [isHovering, setIsHovering] = useState(false);
  const [isClickable, setIsClickable] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  useEffect(() => {
    // Hide custom cursor on devices that don't support hover
    if (window.matchMedia('(hover: none)').matches) {
      return;
    }

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      
      setIsVisible(true);

      const target = e.target as HTMLElement;
      if (target.closest('[data-cursor="view"]')) {
        setIsHovering(true);
        setIsClickable(false);
      } else if (target.closest('a, button, input, textarea, select, [role="button"], [tabindex="0"]')) {
        setIsHovering(false);
        setIsClickable(true);
      } else {
        setIsHovering(false);
        setIsClickable(false);
      }
    };
    
    const handleMouseLeave = () => setIsVisible(false);

    window.addEventListener('mousemove', moveCursor);
    document.body.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', () => setIsVisible(true));
    
    return () => {
      window.removeEventListener('mousemove', moveCursor);
      document.body.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', () => setIsVisible(true));
    };
  }, [cursorX, cursorY]);

  // Hide on touch devices
  if (typeof window !== 'undefined' && window.matchMedia('(hover: none)').matches) {
    return null;
  }

  return (
    <motion.div
      className="fixed top-0 left-0 z-[10001] pointer-events-none flex items-center justify-center"
      style={{
        x: cursorX,
        y: cursorY,
        translateX: "-50%",
        translateY: "-50%",
        opacity: isVisible ? 1 : 0
      }}
    >
      <motion.div
        initial={false}
        animate={{
          width: isHovering ? 80 : isClickable ? 24 : 12,
          height: isHovering ? 80 : isClickable ? 24 : 12,
          backgroundColor: isHovering ? "rgba(255, 255, 255, 0.95)" : isClickable ? "rgba(230,0,0,0.2)" : "var(--color-brand)",
          border: isClickable ? "2px solid var(--color-brand)" : "0px solid transparent",
        }}
        transition={{ type: "spring", stiffness: 400, damping: 28 }}
        className="rounded-full flex items-center justify-center text-black overflow-hidden shadow-[0_0_20px_rgba(230,0,0,0.2)]"
      >
        <AnimatePresence>
          {isHovering && (
            <motion.span
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              transition={{ duration: 0.2 }}
              className="font-display font-medium text-[10px] tracking-[0.2em] uppercase"
            >
              View
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}
