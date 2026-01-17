import React from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ImagePlaceholder } from './ImagePlaceholder';

interface ChapterPageProps {
  pageNumber: number;
  title: string;
  content: React.ReactNode;
  imagePlaceholder?: string;
  imageUrl?: string;
  onPrevious?: () => void;
  onNext?: () => void;
  imageAspectRatio?: string;
}

export function ChapterPage({ 
  pageNumber, 
  title, 
  content, 
  imagePlaceholder,
  imageUrl,
  onPrevious, 
  onNext,
  imageAspectRatio = "3/4"
}: ChapterPageProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -100 }}
      className="min-h-screen bg-[#FAF7F2] px-8 py-16 md:px-16 lg:px-24 md:py-20"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          {/* Left side - Image */}
          <div>
            {imageUrl ? (
              <img 
                src={imageUrl} 
                alt={title}
                className="w-full h-auto rounded-2xl shadow-md object-cover"
                style={{ aspectRatio: imageAspectRatio }}
              />
            ) : (
              <ImagePlaceholder 
                label={imagePlaceholder || ''} 
                aspectRatio={imageAspectRatio}
              />
            )}
          </div>
          
          {/* Right side - Content */}
          <div className="space-y-6">
            <h2 
              className="text-4xl md:text-5xl text-[#1C1A17] mb-8"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              {title}
            </h2>
            
            <div 
              className="text-[#1C1A17] text-lg leading-relaxed space-y-4"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              {content}
            </div>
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
            0{pageNumber}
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