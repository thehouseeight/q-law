import { motion } from "framer-motion";
import { useEffect } from "react";

export function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  useEffect(() => {
    // Hide the loading screen after 3 seconds
    const timer = setTimeout(() => {
      onComplete();
    }, 3000); 
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-institutional-dark"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.8, ease: "easeInOut" } }}
    >
      <div className="relative flex flex-col items-center">
         {/* Logo / Brand Mark */}
         <motion.div
            initial={{ opacity: 0 }}
            animate={{
              opacity: 1,
              borderColor: [
                "rgba(0, 194, 168, 0.2)",
                "rgba(0, 194, 168, 0.55)",
                "rgba(0, 194, 168, 0.2)"
              ],
              boxShadow: [
                "0 0 10px rgba(0, 194, 168, 0.08)",
                "0 0 24px rgba(0, 194, 168, 0.28)",
                "0 0 10px rgba(0, 194, 168, 0.08)"
              ]
            }}
            transition={{
              opacity: { duration: 0.6, ease: "linear" },
              borderColor: { duration: 2.4, repeat: Infinity, ease: "linear" },
              boxShadow: { duration: 2.4, repeat: Infinity, ease: "linear" }
            }}
            className="relative w-16 h-16 border border-institutional-teal/20 flex items-center justify-center mb-8 bg-[#03070C]"
          >
            {/* Soft Ambient Teal Halo */}
            <motion.div
              aria-hidden="true"
              className="absolute inset-2 rounded-full bg-institutional-teal/30 blur-md pointer-events-none"
              animate={{
                opacity: [0.2, 0.75, 0.2]
              }}
              transition={{
                duration: 2.4,
                repeat: Infinity,
                ease: "linear"
              }}
            />

            {/* Central Diamond Brand Mark */}
            <motion.div 
              className="relative z-10 w-6 h-6 bg-institutional-teal rotate-45"
              animate={{
                boxShadow: [
                  "0 0 8px rgba(0, 194, 168, 0.35)",
                  "0 0 22px rgba(0, 194, 168, 0.85)",
                  "0 0 8px rgba(0, 194, 168, 0.35)"
                ]
              }}
              transition={{
                duration: 2.4,
                repeat: Infinity,
                ease: "linear"
              }}
            />
         </motion.div>
         
         {/* Typography */}
         <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col items-center"
         >
             <h1 className="font-sans font-bold tracking-tighter text-institutional-metallic text-2xl sm:text-3xl leading-none mb-2 text-center">QUANTUM LAW</h1>
             <p className="font-secondary text-[10px] tracking-[0.4em] uppercase text-institutional-teal mb-16 text-center">Institute</p>
         </motion.div>
         
         {/* Linear Progress Bar */}
         <div className="w-48 sm:w-64 h-[1px] bg-institutional-metallic/10 relative overflow-hidden">
            <motion.div 
                className="absolute top-0 left-0 h-full bg-institutional-teal drop-shadow-[0_0_8px_rgba(0,194,168,0.8)]"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 2.2, ease: "easeInOut", delay: 0.2 }}
            />
         </div>
         
         {/* System Status Text */}
         <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.5 }}
            className="mt-6 font-secondary text-[8px] tracking-[0.3em] text-institutional-metallic/40 uppercase font-bold"
         >
            Initializing Legal Systems_
         </motion.div>
      </div>
    </motion.div>
  );
}
