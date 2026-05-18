'use server';

'use client';

import { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Sparkles, MoveRight, Command } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { cn } from '@/lib/utils';

// Metadata mapping for category-specific search
const CATEGORY_KEYWORDS = {
  MEN: ['men', 'man', 'menswear', 'male', 'boys', 'gentleman', 'him'],
  WOMEN: ['women', 'woman', 'womenswear', 'female', 'girls', 'lady', 'her'],
  SNEAKERS: ['sneakers', 'footwear', 'shoes', 'kicks', 'boots', 'hightops', 'running shoes'],
  ACCESSORIES: ['accessories', 'bags', 'watches', 'eyewear', 'caps', 'jewelry', 'backpack', 'wallets'],
};

const DISCOVERY_INTENTS = [
  { label: "Rooftop Dinner Fits", category: 'MIXED', keywords: ['rooftop', 'dinner', 'date'] },
  { label: "Korean Oversized", category: 'MIXED', keywords: ['korean', 'oversized', 'k-fashion'] },
  { label: "Clean Aesthetic", category: 'MIXED', keywords: ['clean', 'aesthetic', 'minimal'] },
  { label: "Men Essentials", category: 'MEN', keywords: ['men essentials', 'men basic'] },
  { label: "Women Essentials", category: 'WOMEN', keywords: ['women essentials', 'women basic'] },
  { label: "Sneaker Culture", category: 'SNEAKERS', keywords: ['sneakers', 'footwear'] },
  { label: "Minimal Luxury", category: 'MIXED', keywords: ['luxury', 'premium'] },
  { label: "Darkwear", category: 'MIXED', keywords: ['dark', 'techwear', 'black'] },
  { label: "Modern Accessories", category: 'ACCESSORIES', keywords: ['bags', 'watches', 'eyewear'] },
  { label: "Vacation Fits", category: 'MIXED', keywords: ['vacation', 'holiday', 'beach'] }
];

// Helper to get random images from a pool
const getImagesFromPool = (category: string, count: number = 4) => {
  let pool = [];
  if (category === 'MEN') {
    pool = PlaceHolderImages.filter(img => img.id.startsWith('men-'));
  } else if (category === 'WOMEN') {
    pool = PlaceHolderImages.filter(img => img.id.startsWith('women-'));
  } else if (category === 'SNEAKERS') {
    pool = PlaceHolderImages.filter(img => img.id.startsWith('sneakers-'));
  } else if (category === 'ACCESSORIES') {
    pool = PlaceHolderImages.filter(img => img.id.startsWith('accessories-'));
  } else {
    // Mixed pool
    pool = PlaceHolderImages.filter(img => 
      ['men-', 'women-', 'sneakers-', 'accessories-'].some(pref => img.id.startsWith(pref))
    );
  }
  
  // Shuffle and return requested count
  return pool.sort(() => 0.5 - Math.random()).slice(0, count);
};

export function AIDiscoveryShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [searchTerm, setSearchTerm] = useState(DISCOVERY_INTENTS[0].label);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Derived category based on search term or active intent
  const currentCategory = useMemo(() => {
    const term = searchTerm.toLowerCase();
    
    if (CATEGORY_KEYWORDS.MEN.some(k => term.includes(k))) return 'MEN';
    if (CATEGORY_KEYWORDS.WOMEN.some(k => term.includes(k))) return 'WOMEN';
    if (CATEGORY_KEYWORDS.SNEAKERS.some(k => term.includes(k))) return 'SNEAKERS';
    if (CATEGORY_KEYWORDS.ACCESSORIES.some(k => term.includes(k))) return 'ACCESSORIES';
    
    return DISCOVERY_INTENTS[activeIndex]?.category || 'MIXED';
  }, [searchTerm, activeIndex]);

  // Derived images based on category
  const displayImages = useMemo(() => {
    // If the search term exactly matches an intent, use its category
    const exactIntent = DISCOVERY_INTENTS.find(i => i.label.toLowerCase() === searchTerm.toLowerCase());
    const cat = exactIntent ? exactIntent.category : currentCategory;
    return getImagesFromPool(cat, 4);
  }, [currentCategory, searchTerm]);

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
    const value = e.target.value;
    setSearchTerm(value);
    
    // Find index of intent if user types something similar
    const matchIndex = DISCOVERY_INTENTS.findIndex(i => 
      i.label.toLowerCase().includes(value.toLowerCase()) || 
      i.keywords.some(k => value.toLowerCase().includes(k))
    );
    if (matchIndex !== -1) {
      setActiveIndex(matchIndex);
    }
  };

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
                Yoloo! understands your style intent. Search for moods, categories, or aesthetics to explore a curated world of fashion across multiple brands.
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
                      searchTerm.toLowerCase() === intent.label.toLowerCase() 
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
              Explore AI Discovery <MoveRight size={18} className="group-hover:translate-x-2 transition-transform" />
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

                {/* Asymmetrical Category-Aware Image Composition */}
                <div className="relative h-[400px] md:h-[550px] w-full mt-10">
                  <AnimatePresence mode="wait">
                    <motion.div 
                      key={currentCategory + searchTerm}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.6, ease: "easeOut" }}
                      className="absolute inset-0"
                    >
                      {/* Layered Composition - Visual Style shifts based on category */}
                      <div className="relative h-full w-full">
                        
                        {/* 1. Large Main Visual - Stays dominant */}
                        <motion.div 
                          className={cn(
                            "absolute rounded-xl overflow-hidden transition-all duration-1000 shadow-xl",
                            currentCategory === 'SNEAKERS' 
                              ? "top-0 left-0 w-full h-[60%] z-0" // Bold product focus
                              : "top-0 left-0 w-3/5 h-4/5 z-0 grayscale hover:grayscale-0"
                          )}
                        >
                          {displayImages[0] && (
                            <Image 
                              src={displayImages[0].imageUrl} 
                              alt="Discovery 1" 
                              fill 
                              className="object-cover"
                              sizes="(max-width: 768px) 100vw, 50vw"
                            />
                          )}
                        </motion.div>

                        {/* 2. Secondary Visual - Overlaps */}
                        <motion.div 
                          initial={{ x: 50, opacity: 0 }}
                          animate={{ x: 0, opacity: 1 }}
                          transition={{ delay: 0.2, duration: 0.8 }}
                          className={cn(
                            "absolute rounded-xl overflow-hidden shadow-2xl border-4 border-background z-10",
                            currentCategory === 'SNEAKERS'
                              ? "bottom-0 right-0 w-[45%] h-[45%]"
                              : "top-1/4 right-0 w-2/5 h-3/5"
                          )}
                        >
                          {displayImages[1] && (
                            <Image 
                              src={displayImages[1].imageUrl} 
                              alt="Discovery 2" 
                              fill 
                              className="object-cover"
                              sizes="(max-width: 768px) 50vw, 30vw"
                            />
                          )}
                        </motion.div>

                        {/* 3. Detail Visual - Bottom Floating */}
                        <motion.div 
                          initial={{ y: 50, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          transition={{ delay: 0.4, duration: 0.8 }}
                          className={cn(
                            "absolute rounded-xl overflow-hidden shadow-2xl border-4 border-background z-20 hidden md:block",
                            currentCategory === 'ACCESSORIES'
                              ? "bottom-0 left-0 w-[40%] h-[50%]" // More focus on details
                              : "bottom-0 left-[10%] w-1/3 h-2/5"
                          )}
                        >
                          {displayImages[2] && (
                            <Image 
                              src={displayImages[2].imageUrl} 
                              alt="Discovery 3" 
                              fill 
                              className="object-cover"
                              sizes="30vw"
                            />
                          )}
                        </motion.div>

                        {/* Category Indicator Tag */}
                        <div className="absolute top-2 right-2 md:-right-8 md:top-20 z-30">
                          <motion.div 
                            layoutId="categoryTag"
                            className="bg-primary text-primary-foreground px-4 py-2 shadow-2xl flex items-center gap-2"
                          >
                            <Sparkles size={12} />
                            <p className="text-[10px] font-bold uppercase tracking-[0.2em]">{currentCategory}</p>
                          </motion.div>
                        </div>

                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Simulation Meta Info */}
                <div className="mt-12 flex justify-between items-center opacity-40">
                   <div className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                      <span className="text-[8px] font-bold uppercase tracking-widest">Active Style Curation</span>
                   </div>
                   <span className="text-[8px] font-bold uppercase tracking-widest">Results: {displayImages.length} Matches</span>
                </div>
              </motion.div>

              {/* Decorative Blur Orbs */}
              <div className="absolute -top-20 -right-20 w-80 h-80 bg-primary/5 blur-[120px] rounded-full -z-10" />
              <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-primary/10 blur-[120px] rounded-full -z-10" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
