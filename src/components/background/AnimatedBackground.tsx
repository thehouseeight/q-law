import { motion } from "framer-motion";

export function AnimatedBackground() {
  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden bg-institutional-dark pointer-events-none">
      {/* Background Image with slow pan scale animation */}
      <motion.div
        className="absolute inset-0 opacity-15"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=2000&auto=format&fit=crop")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'grayscale(100%) sepia(20%) hue-rotate(150deg) brightness(0.6)',
        }}
        animate={{
          scale: [1, 1.05, 1],
          opacity: [0.05, 0.2, 0.05],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "linear"
        }}
      />
      {/* Dark gradient overlay to blend into the theme */}
      <div className="absolute inset-0 bg-gradient-to-b from-institutional-dark/80 via-institutional-navy/50 to-institutional-dark" />
      
      {/* Optional grid overlay */}
      <div className="absolute inset-0 opacity-20 scanner-bg" />
    </div>
  );
}
