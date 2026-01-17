import React from 'react';
import { motion } from 'motion/react';
import { RotateCcw } from 'lucide-react';

interface EndingPageProps {
  onReadAgain: () => void;
}

export function EndingPage({ onReadAgain }: EndingPageProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen flex items-center justify-center bg-[#FAF7F2] px-4"
    >
      <div className="text-center max-w-2xl">
        <motion.h2
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-6xl md:text-7xl text-[#1C1A17] mb-6"
          style={{ fontFamily: 'Playfair Display, serif' }}
        >
          The End
        </motion.h2>
        
        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-xl text-[#1C1A17] mb-12"
          style={{ fontFamily: 'Inter, sans-serif' }}
        >
          But my love for you never ends.
        </motion.p>
        
        <motion.button
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6 }}
          onClick={onReadAgain}
          className="px-8 py-3 bg-[#C46A6A] text-white rounded-full hover:bg-[#B35858] transition-colors shadow-md flex items-center gap-2 mx-auto"
          style={{ fontFamily: 'Inter, sans-serif' }}
        >
          <RotateCcw className="w-4 h-4" />
          Read Again
        </motion.button>
        
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-24 text-xs text-[#1C1A17] opacity-50 italic"
          style={{ fontFamily: 'Inter, sans-serif' }}
        >
          Made only for you, Kanmani.
        </motion.p>
      </div>
    </motion.div>
  );
}
