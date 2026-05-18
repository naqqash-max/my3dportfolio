import { useState, useEffect } from 'react';
import { motion } from 'motion/react';

export const Terminal = () => {
  const [lines, setLines] = useState<string[]>([]);
  
  useEffect(() => {
    const text = [
      "> INITIALIZING SYSTEM...",
      "> LOADING PROFILE: NAQQASH",
      "> ROLE: FULL-STACK DEVELOPER",
      "> STATUS: ONLINE",
      "> LOCATION: CYBERSPACE",
      "> READY FOR ASSIGNMENT..."
    ];

    let currentLine = 0;
    const interval = setInterval(() => {
      if (currentLine < text.length) {
        setLines(prev => [...prev, text[currentLine]]);
        currentLine++;
      } else {
        clearInterval(interval);
      }
    }, 800);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full max-w-2xl bg-black/80 border border-green-500/30 rounded-lg p-6 font-mono text-sm shadow-[0_0_20px_rgba(0,255,0,0.1)] backdrop-blur-md">
      <div className="flex items-center gap-2 mb-4 border-b border-green-500/20 pb-2">
        <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
        <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
        <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
        <span className="ml-auto text-green-500/50 text-xs">TERMINAL_V2.0</span>
      </div>
      <div className="space-y-2 h-48 overflow-y-auto scrollbar-hide">
        {lines.map((line, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-green-400"
          >
            {line}
          </motion.div>
        ))}
        <motion.div 
          animate={{ opacity: [0, 1, 0] }}
          transition={{ repeat: Infinity, duration: 0.8 }}
          className="w-2 h-4 bg-green-500 inline-block align-middle ml-1"
        />
      </div>
    </div>
  );
};
