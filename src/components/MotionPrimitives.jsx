import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';

export const EDITORIAL_EASE = [0.22, 1, 0.36, 1];

export function ScrollProgressBar() {
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  if (shouldReduceMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 inset-x-0 h-[2px] bg-[#C9A85F] z-50 origin-left rtl:origin-right pointer-events-none"
      style={{ scaleX }}
    />
  );
}

export function EditorialReveal({
  children,
  className = '',
  delay = 0,
  y = 20,
}) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.72, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function ArchitecturalRule({ className = '', dark = false }) {
  const shouldReduceMotion = useReducedMotion();
  const bgClass = dark ? 'bg-white/15' : 'bg-[#E7E2D7]';

  if (shouldReduceMotion) {
    return <div className={`h-px w-full ${bgClass} ${className}`} />;
  }

  return (
    <motion.div
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.8, ease: EDITORIAL_EASE }}
      className={`h-px w-full ${bgClass} origin-left rtl:origin-right ${className}`}
    />
  );
}
