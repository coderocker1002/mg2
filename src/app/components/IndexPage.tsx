import React from 'react';
import { motion } from 'motion/react';
import { ChevronLeft } from 'lucide-react';

interface IndexPageProps {
  onNavigate: (page: number) => void;
  onBack: () => void;
}

const chapters = [
  { title: 'Her Eyes', page: 1 },
  { title: 'Her Smile', page: 2 },
  { title: 'Her Hands', page: 3 },
  { title: 'Her Voice', page: 4 },
  { title: 'Her Presence', page: 5 },
];

export function IndexPage({ onNavigate, onBack }: IndexPageProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -100 }}
      className="min-h-screen bg-[#FAF7F2] px-8 py-16 md:px-24 md:py-20"
    >
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-[#1C1A17] opacity-60 hover:opacity-100 transition-opacity mb-12"
        style={{ fontFamily: 'Inter, sans-serif' }}
      >
        <ChevronLeft className="w-4 h-4" />
        Back to Cover
      </button>
      
      <div className="max-w-2xl mx-auto">
        <h2 
          className="text-5xl text-[#1C1A17] mb-16 text-center"
          style={{ fontFamily: 'Playfair Display, serif' }}
        >
          Index
        </h2>
        
        <div className="space-y-6">
          {chapters.map((chapter, index) => (
            <motion.button
              key={chapter.page}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => onNavigate(chapter.page)}
              className="w-full flex items-center justify-between group cursor-pointer hover:translate-x-2 transition-transform"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              <span className="text-xl text-[#1C1A17] group-hover:text-[#C46A6A] transition-colors">
                {chapter.title}
              </span>
              
              <div className="flex-1 mx-4 border-b border-dotted border-[#1C1A17] opacity-30"></div>
              
              <span className="text-lg text-[#1C1A17] opacity-60 group-hover:opacity-100 transition-opacity">
                0{chapter.page}
              </span>
            </motion.button>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
