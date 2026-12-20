import { motion, useScroll } from "framer-motion";
import { useEffect } from "react";

// Page-wide touches: a reading progress bar, and a glow that follows the mouse across cards
const Effects = () => {
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const follow = (e: PointerEvent) => {
      const card = (e.target as Element).closest<HTMLElement>(".card");
      if (!card) return;
      const box = card.getBoundingClientRect();
      card.style.setProperty("--x", `${e.clientX - box.left}px`);
      card.style.setProperty("--y", `${e.clientY - box.top}px`);
    };
    document.addEventListener("pointermove", follow);
    return () => document.removeEventListener("pointermove", follow);
  }, []);

  return (
    <motion.div
      aria-hidden
      style={{ scaleX: scrollYProgress }}
      className="fixed inset-x-0 top-0 z-[60] h-1 origin-left bg-gradient-to-r from-iris to-accent"
    />
  );
};

export default Effects;
