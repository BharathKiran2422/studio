'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Sparkles, MoveRight, Command } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { cn } from '@/lib/utils';

const DISCOVERY_INTENTS = [
  { label: "Rooftop Dinner Fits", images: ["women-1", "men-1", "men-2", "women-11"] },
  { label: "Korean Oversized", images: ["men-17", "men-6", "women-4", "men-13"] },
  { label: "Clean Aesthetic", images: ["men-6", "women-11", "men-9", "women-3"] },
  { label: "Minimal Streetwear", images: ["men-17", "sneakers-2", "men-14", "women-2"] },
  { label: "Vacation Fits", images: ["women-5", "men-11", "women-8", "men-10"] },
  { label: "Date Night Looks", images: ["women-11", "men-1", "women-1", "men-12"] },
  { label: "Darkwear", images: ["men-17", "men-16", "sneakers-7", "men-10"] },
  { label: "Smart Casual", images: ["men-1", "women-11", "men-7", "women-7"] },
  { label: "Everyday Essentials", images: ["men-6", "women-1", "sneakers-1", "men-3"] },
  { label: "Minimal Luxury", images: ["women-11", "men-15", "women-13", "accessories-4"] }
];

export function AIDiscoveryShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [searchTerm, setSearchTerm] = useState(DISCOVERY_INTENTS[0].label);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Handle auto-rotation
  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(() => {
      setActiveIndex((current) => (current + 1) % DISCOVERY_INTENTS.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  // Sync search term with active index
  useEffect(() => {
    if (isAutoPlaying) {
      setSearchTerm(DISCOVERY_INTENTS[activeIndex].label);
    }
  }, [activeIndex, isAutoPlaying]);

  const handleTagClick = (index: number) => {
    setIsAutoPlaying(false);
    setActiveIndex(index);
    setSearchTerm(DISCOVERY_INTENTS[index].label);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setIsAutoPlaying(false);
    setSearchTerm(e.target.value);
    
    // Simple mock search matching
    const match = DISCOVERY_INTENTS.find(i => 
      i.label.toLowerCase().includes(e.target.value.toLowerCase())
    );
    if (match) {
      setActiveIndex(DISCOVERY_INTENTS.indexOf(match));
    }
  };

  const activeDiscovery = DISCOVERY_INTENTS[activeIndex];
  const displayImages = activeDiscovery.images.map(id => 
    PlaceHolderImages.find(img => img.id === id)
  ).filter(Boolean);

  return (
    <section className="py-24 md:py-40 relative bg-background overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="editorial-grid gap-y-16 items-start">
          
          {/* Content Column */}
          <div className="col-span-12 lg:col-span-5 space-y-10 lg:sticky lg:top-40">
            <div className="space-y-6">
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-3 bg-primary/10 text-primary px-5 py-2 rounded-full"
              >
                <Sparkles size={14} className="animate-pulse" />
                <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Intelligent Discovery Demo</span>
              </motion.div>
              
              <h2 className="text-5xl md:text-7xl font-bold tracking-tighter leading-[0.9] uppercase">
                SEARCH FASHION <br />
                THE WAY YOU <br />
                <span className="italic font-serif text-muted-foreground/60 font-light text-6xl md:text-8xl">THINK.</span>
              </h2>

              <p className="text-xl text-muted-foreground font-light leading-relaxed max-w-md">
                From “minimal streetwear” to “rooftop dinner fits,” Yoloo! helps you explore fashion through moods, aesthetics, and intent — making discovery feel natural, visual, and personal.
              </p>
            </div>

            <div className="space-y-6">
              <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground/60">Try an Intent</p>
              <div className="flex flex-wrap gap-2">
                {DISCOVERY_INTENTS.map((intent, idx) => (
                  <button
                    key={intent.label}
                    onClick={() => handleTagClick(idx)}
                    className={cn(
                      "px-4 py-2 text-[10px] font-bold uppercase tracking-widest transition-all duration-500 border",
                      activeIndex === idx 
                        ? "bg-primary border-primary text-primary-foreground scale-105" 
                        : "bg-transparent border-border hover:border-primary/50 text-muted-foreground"
                    )}
                  >
                    {intent.label}
                  </button>
                ))}
              </div>
            </div>

            <Link href="/ai-discovery" className="group inline-flex items-center gap-4 text-xs font-bold uppercase tracking-[0.3em] text-primary border-b border-primary/20 pb-2 hover:border-primary transition-all">
              Experience the Future <MoveRight size={18} className="group-hover:translate-x-2 transition-transform" />
            </Link>
          </div>

          {/* Interactive Visual Column */}
          <div className="col-span-12 lg:col-span-7 relative">
            <div className="relative space-y-12">
              
              {/* Simulated Search Interface */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                className="bg-card/50 backdrop-blur-xl border border-border/50 rounded-2xl p-6 md:p-10 shadow-2xl relative z-20"
              >
                <div className="flex items-center gap-4 border-b border-border/50 pb-6 mb-8 group">
                  <div className="p-3 bg-primary/5 rounded-xl group-focus-within:bg-primary/10 transition-colors">
                    <Search className="text-primary" size={20} />
                  </div>
                  <input 
                    ref={searchInputRef}
                    type="text"
                    value={searchTerm}
                    onChange={handleInputChange}
                    onFocus={() => setIsAutoPlaying(false)}
                    className="w-full bg-transparent border-none focus:ring-0 text-xl md:text-2xl font-light placeholder:text-muted-foreground/30 text-foreground outline-none"
                    placeholder="Search your mood..."
                  />
                  <div className="hidden md:flex items-center gap-2 px-3 py-1 bg-muted rounded-md border text-[10px] font-bold text-muted-foreground/60">
                    <Command size={10} /> K
                  </div>
                </div>

                {/* Asymmetrical Image Composition */}
                <div className="relative h-[400px] md:h-[550px] w-full mt-10">
                  <AnimatePresence mode="wait">
                    <motion.div 
                      key={activeIndex}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.8 }}
                      className="absolute inset-0"
                    >
                      {/* Layered Composition */}
                      <div className="relative h-full w-full">
                        {/* Main Large Visual */}
                        <motion.div 
                          initial={{ scale: 1.1, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ delay: 0.2, duration: 1.2 }}
                          className="absolute top-0 left-0 w-3/5 h-4/5 rounded-xl overflow-hidden grayscale hover:grayscale-0 transition-all duration-1000 shadow-xl"
                        >
                          {displayImages[0] && (
                            <Image 
                              src={displayImages[0].imageUrl} 
                              alt="Discovery Main" 
                              fill 
                              className="object-cover"
                            />
                          )}
                        </motion.div>

                        {/* Staggered Right Visual */}
                        <motion.div 
                          initial={{ x: 30, opacity: 0 }}
                          animate={{ x: 0, opacity: 1 }}
                          transition={{ delay: 0.4, duration: 1.2 }}
                          className="absolute top-1/4 right-0 w-2/5 h-3/5 rounded-xl overflow-hidden shadow-2xl border-4 border-background z-10"
                        >
                          {displayImages[1] && (
                            <Image 
                              src={displayImages[1].imageUrl} 
                              alt="Discovery Sub" 
                              fill 
                              className="object-cover"
                            />
                          )}
                        </motion.div>

                        {/* Bottom Floating Visual */}
                        <motion.div 
                          initial={{ y: 30, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          transition={{ delay: 0.6, duration: 1.2 }}
                          className="absolute -bottom-4 left-1/4 w-1/3 h-2/5 rounded-xl overflow-hidden shadow-2xl border-4 border-background z-20 hidden md:block"
                        >
                          {displayImages[2] && (
                            <Image 
                              src={displayImages[2].imageUrl} 
                              alt="Discovery Detail" 
                              fill 
                              className="object-cover grayscale"
                            />
                          )}
                        </motion.div>

                        {/* Floating Metadata Tag Overlay */}
                        <div className="absolute -bottom-8 right-12 z-30">
                          <motion.div 
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            key={activeIndex + 'tag'}
                            className="bg-primary text-primary-foreground px-6 py-3 shadow-2xl"
                          >
                            <p className="text-[10px] font-bold uppercase tracking-[0.3em]">{activeDiscovery.label}</p>
                          </motion.div>
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Concept Indicator */}
                <div className="absolute top-4 right-4 flex items-center gap-2 opacity-40">
                  <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                  <span className="text-[8px] font-bold uppercase tracking-widest">Active Simulation</span>
                </div>
              </motion.div>

              {/* Decorative Background Elements */}
              <div className="absolute -top-20 -right-20 w-80 h-80 bg-primary/5 blur-[120px] rounded-full -z-10" />
              <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-primary/10 blur-[120px] rounded-full -z-10" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
