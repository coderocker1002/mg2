import React from "react";
import { motion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import voiceNote1 from "../../../assets/cede8fceb4ee4d7e91131683cdef7921efa0245e.png";
import voiceNote2 from "../../../assets/4842dcb7c2bd4d505084a525036489b86cde34a7.png";

interface HerVoiceProps {
  onPrevious?: () => void;
  onNext?: () => void;
}

export function HerVoice({
  onPrevious,
  onNext,
}: HerVoiceProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -100 }}
      className="min-h-screen bg-[#FAF7F2] px-8 py-16 md:px-16 lg:px-24 md:py-20"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          {/* Left side - Voice notes images */}
          <div className="space-y-4">
            <img
              src={voiceNote1}
              alt="Voice note 1"
              className="w-full h-auto rounded-2xl shadow-md"
            />
            <img
              src={voiceNote2}
              alt="Voice note 2"
              className="w-full h-auto rounded-2xl shadow-md"
            />
          </div>

          {/* Right side - Content */}
          <div className="space-y-6">
            <h2
              className="text-4xl md:text-5xl text-[#1C1A17] mb-8"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              Her Voice
            </h2>

            <div
              className="text-[#1C1A17] text-lg leading-relaxed space-y-4"
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              <p>
                Your voice…
                <br />
                it's not just sound to me.
              </p>

              <p>
                It's comfort.
                <br />
                It's peace.
                <br />
                It's my favorite feeling.
              </p>

              <p>
                I could listen to you talk forever
                <br />
                even if it's about nothing.
              </p>

              <p>
                Every voice note from you
                <br />
                is like a little piece of you staying with me.
              </p>

              <p className="text-base italic opacity-70">
                I replay them more than I admit.
              </p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-between items-center mt-16">
          <button
            onClick={onPrevious}
            disabled={!onPrevious}
            className="flex items-center gap-2 text-[#1C1A17] opacity-60 hover:opacity-100 transition-opacity disabled:opacity-20 disabled:cursor-not-allowed"
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            <ChevronLeft className="w-4 h-4" />
            Previous
          </button>

          <span
            className="text-[#1C1A17] opacity-50 text-sm"
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            04
          </span>

          <button
            onClick={onNext}
            disabled={!onNext}
            className="flex items-center gap-2 text-[#1C1A17] opacity-60 hover:opacity-100 transition-opacity disabled:opacity-20 disabled:cursor-not-allowed"
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            Next
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}