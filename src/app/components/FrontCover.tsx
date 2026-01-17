import React from 'react';
import { motion } from 'motion/react';

interface FrontCoverProps {
  onOpen: () => void;
}

export function FrontCover({ onOpen }: FrontCoverProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen flex items-center justify-center bg-[#FAF7F2] px-4"
    >
      <div className="text-center">
        <motion.h1
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-7xl md:text-8xl text-[#1C1A17] mb-4"
          style={{ fontFamily: 'Playfair Display, serif' }}
        >
          MY Kanmani
        </motion.h1>
        
        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-lg text-[#1C1A17] opacity-70 italic mb-32"
          style={{ fontFamily: 'Inter, sans-serif' }}
        >
          written with love
        </motion.p>
        
        <motion.button
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6 }}
          onClick={onOpen}
          className="px-8 py-3 bg-[#C46A6A] text-white rounded-full hover:bg-[#B35858] transition-colors shadow-md"
          style={{ fontFamily: 'Inter, sans-serif' }}
        >
          Open →
        </motion.button>
        
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="absolute bottom-8 left-0 right-0 text-xs text-[#1C1A17] opacity-50"
          style={{ fontFamily: 'Inter, sans-serif' }}
        >
          by love
        </motion.p>
      </div>
    </motion.div>
  );
}
