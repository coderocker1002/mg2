import React from 'react';

interface ImagePlaceholderProps {
  label: string;
  aspectRatio?: string;
  className?: string;
}

export function ImagePlaceholder({ label, aspectRatio = "3/4", className = "" }: ImagePlaceholderProps) {
  return (
    <div 
      className={`bg-gradient-to-br from-stone-200 to-stone-100 rounded-2xl shadow-md flex items-center justify-center p-8 ${className}`}
      style={{ aspectRatio }}
    >
      <p className="text-stone-400 text-center italic font-light text-sm leading-relaxed">
        {label}
      </p>
    </div>
  );
}
