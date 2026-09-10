import { motion } from "framer-motion";

export function LegalScanner() {
  return (
    <div className="relative w-full h-full bg-transparent overflow-hidden">
      {/* The Grid Background */}
      <div className="absolute inset-0 opacity-20 scanner-bg" />

      {/* Target Rings */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[32rem] h-[32rem] border border-institutional-teal/10 rounded-full flex items-center justify-center">
          <div className="w-[24rem] h-[24rem] border border-institutional-teal/20 rounded-full flex items-center justify-center animate-spin-slow">
            <div className="w-[16rem] h-[16rem] border-t-2 border-institutional-teal rounded-full"></div>
          </div>
        </div>
      </div>

      <div className="absolute inset-y-0 left-1/4 w-[1px] bg-institutional-teal/10"></div>
      <div className="absolute inset-y-0 right-1/4 w-[1px] bg-institutional-teal/10"></div>
      
      {/* Animated Scan Line */}
      <motion.div 
        className="scan-line absolute w-full z-10"
        initial={{ top: "0%" }}
        animate={{ top: "100%" }}
        transition={{ 
          duration: 8, 
          repeat: Infinity, 
          ease: "linear" 
        }}
      />

      {/* Regulatory Nodes */}
      <div className="absolute inset-0">
        {[
          { top: '20%', left: '30%' },
          { top: '45%', left: '60%' },
          { top: '70%', left: '40%' },
          { top: '30%', left: '75%' },
          { top: '65%', left: '80%' },
          { top: '80%', left: '20%' },
        ].map((pos, i) => (
          <div key={i} className="absolute flex items-center justify-center transform -translate-x-1/2 -translate-y-1/2" style={pos}>
            <div className="absolute w-8 h-8 rounded-full border border-institutional-teal/20 animate-ping" style={{ animationDuration: '3s', animationDelay: `${i * 0.5}s` }} />
            <motion.div 
              className="h-2 w-2 bg-institutional-teal rounded-full shadow-[0_0_12px_#00C2A8]"
              initial={{ opacity: 0.1 }}
              animate={{ opacity: [0.1, 1, 0.1] }}
              transition={{ 
                duration: 4, 
                repeat: Infinity, 
                delay: i * 0.7,
                ease: "linear" 
              }}
            />
          </div>
        ))}
        {/* Draw a faint line connecting nodes horizontally/vertically? Just a node is fine */}
      </div>

      {/* Matrix overlays (Decorative) */}
      <div className="absolute inset-0 pointer-events-none flex flex-col justify-between p-8">
        <div className="flex justify-between">
          <div className="font-secondary text-[10px] tracking-widest text-institutional-teal opacity-60 flex flex-col gap-1">
            <div>SCAN_MODE: ACTIVE</div>
            <div>LATENCY: 12ms</div>
            <div>NODES: 1,482,091</div>
          </div>
        </div>
      </div>

      {/* Interface Overlays */}
      <div className="absolute bottom-10 right-10 bg-institutional-navy/50 backdrop-blur-md p-6 border border-institutional-teal/20 w-72">
        <div className="text-[9px] uppercase tracking-[0.2em] text-institutional-teal mb-4">Jurisdiction Scan</div>
        <div className="flex flex-col gap-3 font-secondary text-[10px] tracking-wider">
          <div className="flex justify-between border-b border-institutional-navy pb-2">
            <span className="text-institutional-metallic/80">EU ACQUIS ALIGN</span>
            <span className="text-institutional-teal">98.4%</span>
          </div>
          <div className="flex justify-between border-b border-institutional-navy pb-2">
            <span className="text-institutional-metallic/80">RISK INDEX</span>
            <span className="text-institutional-teal">LOW</span>
          </div>
          <div className="flex justify-between">
            <span className="text-institutional-metallic/80">COMPLIANCE</span>
            <span className="text-institutional-teal">OPTIMAL</span>
          </div>
        </div>
      </div>
    </div>
  );
}
