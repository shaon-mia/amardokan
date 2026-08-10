import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight, ShieldCheck, Truck, Clock, Sparkles } from 'lucide-react';
import { HERO_SLIDES } from '../data/mockData';

interface HeroSliderProps {
  onExploreOffers: () => void;
}

export const HeroSlider: React.FC<HeroSliderProps> = ({ onExploreOffers }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  const prevSlide = () =>
    setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);

  const slide = HERO_SLIDES[currentSlide];

  return (
    <div className="relative overflow-hidden bg-slate-900 text-white rounded-2xl my-4 shadow-xl">
      <div className="relative min-h-[320px] md:min-h-[380px] flex items-center">
        {/* Background Image Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover object-center opacity-30 scale-105 transition-all duration-700"
          />
          <div className={`absolute inset-0 bg-gradient-to-r ${slide.bgGradient} opacity-90`} />
        </div>

        {/* Content Container */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-8 md:py-12 w-full grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-2 bg-amber-400/20 text-amber-300 border border-amber-400/30 text-xs font-bold px-3 py-1 rounded-full backdrop-blur-sm">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>{slide.badge}</span>
            </div>

            <h1 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-white leading-tight">
              {slide.title}
            </h1>

            <p className="text-slate-300 text-xs sm:text-sm md:text-base max-w-xl leading-relaxed font-normal">
              {slide.subtitle}
            </p>

            {/* Features Bar */}
            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-200 pt-2 font-medium">
              <span className="flex items-center gap-1.5 bg-white/10 backdrop-blur-md px-2.5 py-1 rounded-lg">
                <Truck className="w-4 h-4 text-indigo-400" /> দ্রুততম ডেলিভারি
              </span>
              <span className="flex items-center gap-1.5 bg-white/10 backdrop-blur-md px-2.5 py-1 rounded-lg">
                <ShieldCheck className="w-4 h-4 text-indigo-400" /> অরিজিনাল গ্যারান্টি
              </span>
              <span className="flex items-center gap-1.5 bg-amber-400/20 text-amber-300 font-bold px-2.5 py-1 rounded-lg">
                <Clock className="w-4 h-4 text-amber-400" /> ক্যাশ অন ডেলিভারি
              </span>
            </div>

            <div className="pt-2">
              <button
                onClick={onExploreOffers}
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-6 py-3 rounded-xl shadow-lg shadow-indigo-600/30 flex items-center gap-2 text-xs sm:text-sm transition-all hover:gap-3"
              >
                <span>{slide.buttonText}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right Floating Banner Card */}
          <div className="hidden md:block md:col-span-4">
            <div className="bg-white/10 backdrop-blur-md border border-white/20 p-5 rounded-2xl text-center space-y-3 shadow-lg">
              <div className="w-12 h-12 bg-indigo-500/20 rounded-full flex items-center justify-center mx-auto text-indigo-300 border border-indigo-400/30">
                <Sparkles className="w-6 h-6" />
              </div>
              <p className="text-xs uppercase font-bold text-indigo-300 tracking-wider">
                বিশেষ প্রমোশন
              </p>
              <h3 className="text-lg font-bold text-white">
                কুপন কোড: <span className="text-indigo-300 font-mono underline">EID500</span>
              </h3>
              <p className="text-xs text-slate-300">
                ৳২৫০০+ টাকার কেনাকাটায় পাবেন সরাসরি ৳৫০০ ক্যাশ ডিসকাউন্ট!
              </p>
            </div>
          </div>
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-black/40 hover:bg-black/70 text-white flex items-center justify-center backdrop-blur-sm transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-black/40 hover:bg-black/70 text-white flex items-center justify-center backdrop-blur-sm transition-colors"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Slide Indicators */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
          {HERO_SLIDES.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`h-2 rounded-full transition-all ${
                currentSlide === idx
                  ? 'w-6 bg-indigo-400'
                  : 'w-2 bg-white/40 hover:bg-white/70'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
