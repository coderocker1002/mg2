import React from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import togetherPhoto from '../../../assets/150cedf98ef0ee1f4f3c738320f8e0c0dd40bda6.png';

interface HerPresenceProps {
  onPrevious?: () => void;
  onNext?: () => void;
}

export function HerPresence({ onPrevious, onNext }: HerPresenceProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -100 }}
      className="min-h-screen bg-[#FAF7F2] px-8 py-16 md:px-16 lg:px-24 md:py-20"
    >
      <div className="max-w-4xl mx-auto">
        {/* Image on top */}
        <div className="mb-12 flex justify-center items-center">
          <img 
            src={togetherPhoto} 
            alt="Her Presence"
            className="rounded-2xl shadow-md object-contain"
            style={{ 
              transform: 'rotate(-90deg)',
              maxHeight: '80vh',
              maxWidth: '80vh'
            }}
          />
        </div>
        
        {/* Title and Content below */}
        <div className="space-y-6 text-center">
          <h2 
            className="text-4xl md:text-5xl text-[#1C1A17] mb-8"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Her Presence
          </h2>
          
          <div 
            className="text-[#1C1A17] text-lg leading-relaxed space-y-4 max-w-2xl mx-auto"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            <p>Your presence changes everything.</p>
            
            <p>Even when you're quiet,<br />
            even when you're just sitting beside me…<br />
            I feel happier.</p>
            
            <p>You make ordinary moments feel special.</p>
            
            <p>With you, life feels lighter.<br />
            And love feels easy.</p>
            
            <p>I don't just love you…<br />
            I love who I become when I'm with you.</p>
            
            <p className="text-2xl mt-6"><strong>I choose you. Always.</strong></p>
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
            05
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