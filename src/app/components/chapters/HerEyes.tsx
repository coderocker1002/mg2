import React from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import eyesPhoto from '../../../assets/e3a5c8ab91b481e2d226bb69b2816688060c642e.png';

interface HerEyesProps {
  onPrevious?: () => void;
  onNext?: () => void;
}

export function HerEyes({ onPrevious, onNext }: HerEyesProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -100 }}
      className="min-h-screen bg-[#FAF7F2] px-8 py-16 md:px-16 lg:px-24 md:py-20"
    >
      <div className="max-w-4xl mx-auto">
        {/* Image on top */}
        <div className="mb-12">
          <img 
            src={eyesPhoto} 
            alt="Her Eyes"
            className="w-full h-auto rounded-2xl shadow-md object-cover"
            style={{ maxHeight: '60vh' }}
          />
        </div>
        
        {/* Title and Content below */}
        <div className="space-y-6 text-center">
          <h2 
            className="text-4xl md:text-5xl text-[#1C1A17] mb-8"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Her Eyes
          </h2>
          
          <div 
            className="text-[#1C1A17] text-lg leading-relaxed space-y-4 max-w-2xl mx-auto"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            <p>I don't know how to explain it…<br />
            but your eyes feel like a place I can rest.</p>
            
            <p>Every time I look at them,<br />
            I forget what the world was doing.</p>
            
            <p>They're soft. They're deep.<br />
            And somehow… they always feel like home.</p>
            
            <p>If love had a color,<br />
            I think I'd find it in your eyes.</p>
          </div>
        </div>
        
        {/* Navigation */}
        <div className="flex justify-between items-center mt-16">
          <button
            onClick={onPrevious}
            disabled={!onPrevious}
            className="flex items-center gap-2 text-[#1C1A17] opacity-60 hover:opacity-100 transition-opacity disabled:opacity-20 disabled:cursor-not-allowed"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            <ChevronLeft className="w-4 h-4" />
            Previous
          </button>
          
          <span 
            className="text-[#1C1A17] opacity-50 text-sm"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            01
          </span>
          
          <button
            onClick={onNext}
            disabled={!onNext}
            className="flex items-center gap-2 text-[#1C1A17] opacity-60 hover:opacity-100 transition-opacity disabled:opacity-20 disabled:cursor-not-allowed"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            Next
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
