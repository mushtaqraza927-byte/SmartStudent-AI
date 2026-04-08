import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function ConfettiEffect({ trigger }: { trigger: boolean }) {
  const [particles, setParticles] = useState<{ id: number; x: number; y: number; color: string; rotation: number }[]>([]);

  useEffect(() => {
    if (trigger) {
      const colors = ['#7C3AED', '#3B82F6', '#EC4899', '#10B981', '#F59E0B'];
      const newParticles = Array.from({ length: 30 }).map((_, i) => ({
        id: Date.now() + i,
        x: (Math.random() - 0.5) * 400,
        y: (Math.random() - 0.5) * 400 - 200,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * 360,
      }));
      setParticles(newParticles);
      
      const timer = setTimeout(() => setParticles([]), 2000);
      return () => clearTimeout(timer);
    }
  }, [trigger]);

  return (
    <div className="fixed inset-0 pointer-events-none z-50 flex items-center justify-center overflow-hidden">
      <AnimatePresence>
        {particles.map(p => (
          <motion.div
            key={p.id}
            initial={{ opacity: 1, scale: 0, x: 0, y: 0, rotate: 0 }}
            animate={{ 
              opacity: 0,
              scale: Math.random() + 0.5,
              x: p.x, 
              y: p.y,
              rotate: p.rotation + (Math.random() > 0.5 ? 360 : -360)
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="absolute w-3 h-3 rounded-sm"
            style={{ backgroundColor: p.color }}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}
