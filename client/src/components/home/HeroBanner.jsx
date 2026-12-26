import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ShieldCheck, Truck, Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';
import { Badge } from '../ui/badge';

const SLIDES = [
  {
    badge: 'Trending Salon Essential',
    title: 'One Step 3-in-1 Hair Dryer Brush & Volumizer',
    subtitle: 'Salon blowout volume, frizz-free ceramic shine, and effortless morning styling in one step.',
    ctaText: 'Shop Hair Dryer Brush',
    ctaLink: '/product/3-in-1-hair-dryer-brush',
    priceText: 'Rs. 2,399',
    oldPrice: 'Rs. 2,899',
    imageUrl: '/uploads/hair-dryer-brush-3-in-1-main.webp',
    altText: 'One Step 3-in-1 Hair Dryer Brush with oval ceramic volumizer barrel',
  },
  {
    badge: 'New Arrival · Waterproof',
    title: 'Electric Razor for Women – Bikini & Body Trimmer',
    subtitle: 'Gentle wet & dry hypoallergenic shaver for silky-smooth skin without irritation.',
    ctaText: 'Shop Electric Razor',
    ctaLink: '/product/electric-razor-women-waterproof-bikini-trimmer',
    priceText: 'Rs. 1,499',
    oldPrice: 'Rs. 1,999',
    imageUrl: '/uploads/electric-razor-women-waterproof-main.webp',
    altText: 'Waterproof electric razor for women with floating foil head',
  },
  {
    badge: 'Bestseller · Pedicure Spa',
    title: 'Electric Foot Callus Remover with LED Light',
    subtitle: 'Restore cracked heels to smooth skin in minutes with dual-speed quartz grinding rollers.',
    ctaText: 'Shop Callus Remover',
    ctaLink: '/product/electric-foot-callus-remover-pedicure-tool',
    priceText: 'Rs. 1,299',
    oldPrice: 'Rs. 1,899',
    imageUrl: '/uploads/electric-foot-callus-remover-main.webp',
    altText: 'Rechargeable electric foot callus remover with LED guide light',
  }
];

const EASE = [0.22, 1, 0.36, 1];

export default function HeroBanner() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const slide = SLIDES[currentSlide];

  return (
    <section className="relative overflow-hidden bg-zinc-950 text-white border-b border-zinc-800/80">
      {/* Subtle hairline grid background */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />
      <div className="pointer-events-none absolute -top-32 right-0 w-[520px] h-[520px] rounded-full bg-[#1927F4]/20 blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-7 min-h-[290px] sm:min-h-[320px] flex flex-col justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.42, ease: EASE }}
                className="space-y-5"
              >
                <Badge className="bg-white/10 text-zinc-100 border-white/15 backdrop-blur-md px-3 py-1 text-xs">
                  <Sparkles size={13} className="text-[#FF9100]" />
                  <span>{slide.badge}</span>
                </Badge>

                <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight leading-[1.08] text-white">
                  {slide.title}
                </h1>

                <p className="text-sm sm:text-base text-zinc-400 leading-relaxed max-w-xl">
                  {slide.subtitle}
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <span className="tabular-nums text-lg sm:text-xl font-extrabold text-white">
                    {slide.priceText}
                  </span>
                  <span className="tabular-nums text-sm text-zinc-500 line-through">
                    {slide.oldPrice}
                  </span>
                  <span className="text-[11px] font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 rounded-full">
                    Cash on Delivery
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Link
                    to={slide.ctaLink}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-zinc-950 hover:bg-zinc-100 font-semibold text-sm transition-all duration-150 active:translate-y-px shadow-sm"
                  >
                    <span>{slide.ctaText}</span>
                    <ArrowRight size={16} />
                  </Link>

                  <Link
                    to="/shop"
                    className="inline-flex items-center px-5 py-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white border border-zinc-800 font-semibold text-sm transition-all duration-150 active:translate-y-px"
                  >
                    Browse Catalog
                  </Link>
                </div>

                <div className="pt-3 flex flex-wrap items-center gap-5 text-xs text-zinc-400">
                  <span className="flex items-center gap-1.5">
                    <Truck size={14} className="text-emerald-400" />
                    Free Delivery Over Rs. 3,000
                  </span>
                  <span className="flex items-center gap-1.5">
                    <ShieldCheck size={14} className="text-blue-400" />
                    7-Day Replacement Guarantee
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Animated Product Showcase Card */}
          <div className="lg:col-span-5 flex justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, scale: 0.94, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: -8 }}
                transition={{ duration: 0.45, ease: EASE }}
                className="relative w-full max-w-[380px] aspect-square rounded-3xl bg-white p-3 border border-white/15 shadow-2xl overflow-hidden"
              >
                <img
                  src={slide.imageUrl}
                  alt={slide.altText}
                  fetchPriority={currentSlide === 0 ? 'high' : 'auto'}
                  decoding="async"
                  width="380"
                  height="380"
                  className="w-full h-full object-cover rounded-2xl"
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Slide Controls */}
        <div className="mt-8 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {SLIDES.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx === currentSlide ? 'w-8 bg-white' : 'w-2 bg-zinc-700 hover:bg-zinc-500'
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentSlide((prev) => (prev - 1 + SLIDES.length) % SLIDES.length)}
              aria-label="Previous slide"
              className="p-2 rounded-lg border border-zinc-800 bg-zinc-900/80 text-zinc-300 hover:bg-zinc-800 hover:text-white transition active:translate-y-px"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              onClick={() => setCurrentSlide((prev) => (prev + 1) % SLIDES.length)}
              aria-label="Next slide"
              className="p-2 rounded-lg border border-zinc-800 bg-zinc-900/80 text-zinc-300 hover:bg-zinc-800 hover:text-white transition active:translate-y-px"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
