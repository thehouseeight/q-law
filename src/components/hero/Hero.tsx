import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-24 pb-32 sm:pt-32 lg:pt-40 lg:pb-48">
      {/* Abstract Background Element */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-[600px] h-[600px] bg-institutional-navy/20 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-[400px] h-[400px] bg-institutional-teal/5 rounded-full blur-[80px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="inline-block px-3 py-1 border border-institutional-teal/30 rounded-full font-secondary text-[10px] uppercase tracking-widest text-institutional-teal mb-6"
          >
            Institutional Deployment Blueprint v4.0
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="font-serif text-5xl sm:text-6xl lg:text-7xl leading-[1] lg:leading-[0.9] text-white mb-4"
          >
            Engineering <br />Adaptive <br /><span className="text-institutional-teal">Legal Systems.</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="text-xl font-light text-institutional-metallic/70 mb-10 max-w-md italic border-l-2 border-institutional-navy pl-6"
          >
            Advancing digital jurisprudence through regulatory intelligence and quantum-scale legal architecture.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Link
              to="/institute"
              className="inline-flex h-12 items-center justify-center bg-institutional-teal px-8 font-secondary text-xs uppercase font-bold tracking-widest text-institutional-dark transition-all hover:bg-[#00e2c4]"
            >
              Enter the Law Lab
            </Link>
            <Link
              to="/research"
              className="inline-flex h-12 items-center justify-center border border-institutional-navy px-8 font-secondary text-xs uppercase font-bold tracking-widest text-institutional-metallic transition-all hover:bg-institutional-navy"
            >
              RESEARCH SYSTEMS
            </Link>
            <Link
              to="/scanner"
              className="inline-flex h-12 items-center justify-center sm:ml-4 text-institutional-teal font-secondary text-xs font-bold tracking-widest hover:text-white transition-colors group"
            >
              <span className="mr-2">OPEN SCANNER</span>
              <span className="transform transition-transform group-hover:translate-x-1">→</span>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
