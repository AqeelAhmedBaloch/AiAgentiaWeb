'use client'
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { FaRocket, FaLifeRing, FaRobot, FaBrain } from "react-icons/fa";

const TYPED_WORDS = [
  "Automate Your Business",
  "Enhance Productivity",
  "Scale Your Operations"
];

const TypeWriter = () => {
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);

  useEffect(() => {
    const handleType = () => {
      const current = loopNum % TYPED_WORDS.length;
      const fullText = TYPED_WORDS[current];

      setText(
        isDeleting
          ? fullText.substring(0, text.length - 1)
          : fullText.substring(0, text.length + 1)
      );

      setTypingSpeed(isDeleting ? 50 : 150);

      if (!isDeleting && text === fullText) {
        setTimeout(() => setIsDeleting(true), 1500);
      } else if (isDeleting && text === "") {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
      }
    };

    const timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum, typingSpeed]);

  return (
    <div className="inline-flex items-center gap-1 sm:gap-2 px-3 sm:px-6 py-2 sm:py-3 rounded-lg bg-white/10 backdrop-blur-sm border-2 border-purple-500/30 w-[280px] sm:w-[320px] md:w-[450px] justify-center">
      <FaRobot className="h-5 w-5 sm:h-7 sm:w-7 text-purple-400 flex-shrink-0" />
      <span className="text-base sm:text-lg md:text-xl text-purple-300 h-6 sm:h-7 min-w-[240px] sm:min-w-[300px] md:min-w-[400px] text-center">
        {text}
        <span className="text-purple-400 animate-pulse">|</span>
      </span>
    </div>
  );
};

const Hero = () => {
  return (
    <div className="relative h-screen w-full overflow-hidden">
      {/* Video Background */}
      <video 
        autoPlay 
        loop 
        muted 
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover z-0 scale-[1.02] transform-gpu filter contrast-110 brightness-110 saturate-120"
      >
        <source src="/ai-technology.mp4" type="video/mp4" />
      </video>

      {/* Overlay */}
      <div className="absolute top-0 left-0 w-full h-full bg-black bg-opacity-50 z-10 backdrop-brightness-110 backdrop-contrast-125"></div>

      {/* New AI-Powered Section */}
      <div className="absolute top-24 sm:top-32 md:top-40 left-1/2 transform -translate-x-1/2 z-20 w-[95%] sm:w-[90%] md:w-auto">
        <div className="flex items-center justify-center gap-1 sm:gap-2 px-2 sm:px-3 md:px-4 py-1 sm:py-1.5 md:py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20">
          <div className="p-0.5 sm:p-1 bg-purple-500 rounded-full">
            <FaLifeRing className="h-2.5 w-2.5 sm:h-3 sm:w-3 md:h-4 md:w-4 text-white" />
          </div>
          <span className="text-purple-400 text-xs sm:text-sm md:text-base font-medium whitespace-nowrap">AI-Powered Automation</span>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-20 h-full flex flex-col items-center justify-center text-white px-2 sm:px-4 mt-[1rem] sm:mt-[2rem] md:mt-[4rem] pt-6 sm:pt-10">
        <div className="text-center max-w-4xl mx-auto space-y-2 sm:space-y-4 md:space-y-6">
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold leading-tight px-2">
            <span className="text-purple-400 block font-bold">Intelligent AI Agents</span>
            <span className="text-purple-400 block mt-1 md:mt-2 text-xl sm:text-3xl md:text-6xl">for Your Business</span>
          </h1>
          
          {/* TypeWriter Effect */}
          <div className="mt-4 sm:mt-6 mb-2 sm:mb-4 flex justify-center">
            <TypeWriter />
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center pt-4 sm:pt-6 md:pt-8">
          <Link 
            href="/get-started"
            className="inline-flex items-center justify-center px-4 sm:px-5 md:px-6 py-2 md:py-2.5 text-xs sm:text-sm font-medium text-white bg-purple-600 hover:bg-purple-700 rounded-lg transition-colors duration-200 mx-2 sm:mx-4"
          >
            <FaRocket className="mr-1.5 sm:mr-2 h-3 w-3 sm:h-3.5 sm:w-3.5" />
            Get Started
          </Link>
          <Link 
            href="/learn-more"
            className="inline-flex items-center justify-center px-4 sm:px-5 md:px-6 py-2 md:py-2.5 text-xs sm:text-sm font-medium text-white border-2 border-white/20 hover:bg-white/10 rounded-lg transition-all duration-200 backdrop-blur-sm mx-2 sm:mx-4"
          >
            <FaBrain className="mr-1.5 sm:mr-2 h-3 w-3 sm:h-3.5 sm:w-3.5" />
            Learn More
          </Link>
        </div>
      </div>

      {/* Responsive Video Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/50 to-black/60 z-10 pointer-events-none"></div>
    </div>
  );
};

export default Hero;
