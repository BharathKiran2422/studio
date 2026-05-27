
'use client';

import { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Sparkles, MoveRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { cn } from '@/lib/utils';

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
    pool = PlaceHolderImages.filter(img => 
      ['men-', 'women-', 'sneakers-', 'accessories-'].some(pref => img.id.startsWith(pref))
    );
  }
  return pool.sort(() => 0.5 - Math.random()).slice(0, count);
};

export function AIDiscoveryShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [searchTerm, setSearchTerm] = useState(DISCOVERY_INTENTS[0].label);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const currentCategory = useMemo(() => {
    const term = searchTerm.toLowerCase();
    if (CATEGORY_KEYWORDS.MEN.some(k => term.includes(k))) return 'MEN';
    if (CATEGORY_KEYWORDS.WOMEN.some(k => term.includes(k))) return 'WOMEN';
    if (CATEGORY_KEYWORDS.SNEAKERS.some(k => term.includes(k))) return 'SNEAKERS';
    if (CATEGORY_KEYWORDS.ACCESSORIES.some(k => term.includes(k))) return 'ACCESSORIES';
    return DISCOVERY_INTENTS[activeIndex]?.category || 'MIXED';
  }, [searchTerm, activeIndex]);

  const displayImages = useMemo(() => {
    const exactIntent = DISCOVERY_INTENTS.find(i => i.label.toLowerCase() === searchTerm.toLowerCase());
    const cat = exactIntent ? exactIntent.category : currentCategory;
    return getImagesFromPool(cat, 4);
  }, [currentCategory, searchTerm, activeIndex]);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(() => {
      setActiveIndex((current) => (current + 1) % DISCOVERY_INTENTS.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [isAutoPlaying]);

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
    const matchIndex = DISCOVERY_INTENTS.findIndex(i => 
      i.label.toLowerCase().includes(value.toLowerCase()) || 
      i.keywords.some(k => value.toLowerCase().includes(k))
    );
    if (matchIndex !== -1) setActiveIndex(matchIndex);
  };

  return (
    <section className="py-20 md:py-40 relative bg-background overflow-hidden">
      <div className="container mx-auto px-6">
<<<<<<< HEAD
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-16 lg:gap-x-12 items-start">
          <div className="lg:col-span-5 space-y-8 md:space-y-10 lg:sticky lg:top-40">
=======
        <div className="editorial-grid gap-y-12 md:gap-y-16 items-start">
          <div className="col-span-12 lg:col-span-5 space-y-8 md:space-y-10 lg:sticky lg:top-40">
>>>>>>> af29bef (Fix the mobile responsiveness issues across the entire Yoloo! website wh)
            <div className="space-y-6">
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-3 bg-primary/10 text-primary px-5 py-2 rounded-full"
              >
                <Sparkles size={14} className="animate-pulse" />
                <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Intelligent Discovery Demo</span>
              </motion.div>
              
<<<<<<< HEAD
              <h2 className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tighter leading-tight lg:leading-[0.9] uppercase">
                SEARCH FASHION <br className="hidden md:block" />
                THE WAY YOU <br className="hidden md:block" />
                <span className="italic font-serif text-muted-foreground/60 font-light text-4xl sm:text-6xl md:text-8xl">THINK.</span>
              </h2>

              <p className="text-lg md:text-xl text-muted-foreground font-light leading-relaxed max-w-md">
=======
              <h2 className="text-3xl sm:text-5xl md:text-7xl font-bold tracking-tighter leading-[1] md:leading-[0.9] uppercase break-words">
                SEARCH FASHION <br />
                THE WAY YOU <br />
                <span className="italic font-serif text-muted-foreground/60 font-light text-4xl sm:text-6xl md:text-8xl">THINK.</span>
              </h2>

              <p className="text-base md:text-xl text-muted-foreground font-light leading-relaxed max-w-md">
>>>>>>> af29bef (Fix the mobile responsiveness issues across the entire Yoloo! website wh)
                Yoloo! understands your style intent. Search for moods, categories, or aesthetics to explore a curated world of fashion across multiple brands.
              </p>
            </div>

            <div className="space-y-6">
              <p className="text-[9px] md:text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground/60">Try an Intent</p>
              <div className="flex flex-wrap gap-2">
                {DISCOVERY_INTENTS.map((intent, idx) => (
                  <button
                    key={intent.label}
                    onClick={() => handleTagClick(idx)}
                    className={cn(
                      "px-3 md:px-4 py-2 text-[9px] md:text-[10px] font-bold uppercase tracking-widest transition-all duration-700 border",
                      searchTerm.toLowerCase() === intent.label.toLowerCase() 
                        ? "bg-primary border-primary text-primary-foreground scale-105" 
                        : "bg-transparent border-border hover:border-primary/50 text-muted-foreground"
                    )}
                  >
                    <AnimatePresence mode="wait">
                       <motion.span
                        key={idx === activeIndex && isAutoPlaying ? 'active' : 'idle'}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                       >
                        {intent.label}
                       </motion.span>
                    </AnimatePresence>
                  </button>
                ))}
              </div>
            </div>

            <Link href="/ai-discovery" className="group inline-flex items-center gap-4 text-[10px] md:text-xs font-bold uppercase tracking-[0.3em] text-primary border-b border-primary/20 pb-2 hover:border-primary transition-all">
<<<<<<< HEAD
              Explore AI Discovery <MoveRight size={16} className="group-hover:translate-x-2 transition-transform" />
            </Link>
          </div>

          <div className="lg:col-span-7 relative">
=======
              Explore AI Discovery <MoveRight size={18} className="group-hover:translate-x-2 transition-transform" />
            </Link>
          </div>

          <div className="col-span-12 lg:col-span-7 relative mt-8 md:mt-0">
>>>>>>> af29bef (Fix the mobile responsiveness issues across the entire Yoloo! website wh)
            <div className="relative space-y-12">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
<<<<<<< HEAD
                className="bg-card/50 backdrop-blur-xl border border-border/50 rounded-xl md:rounded-2xl p-6 md:p-10 shadow-2xl relative z-20"
              >
                <div className="flex items-center gap-4 border-b border-border/50 pb-6 mb-8 group">
                  <div className="p-2 md:p-3 bg-primary/5 rounded-lg md:rounded-xl group-focus-within:bg-primary/10 transition-colors shrink-0">
                    <Search className="text-primary md:w-5 md:h-5" size={18} />
=======
                className="bg-card/50 backdrop-blur-xl border border-border/50 rounded-2xl p-5 md:p-10 shadow-2xl relative z-20"
              >
                <div className="flex items-center gap-4 border-b border-border/50 pb-6 mb-8 group">
                  <div className="p-2 md:p-3 bg-primary/5 rounded-lg md:rounded-xl group-focus-within:bg-primary/10 transition-colors shrink-0">
                    <Search className="text-primary" size={18} />
>>>>>>> af29bef (Fix the mobile responsiveness issues across the entire Yoloo! website wh)
                  </div>
                  <input 
                    ref={searchInputRef}
                    type="text"
                    value={searchTerm}
                    onChange={handleInputChange}
                    onFocus={() => setIsAutoPlaying(false)}
                    className="w-full bg-transparent border-none focus:ring-0 text-lg md:text-2xl font-light placeholder:text-muted-foreground/30 text-foreground outline-none"
                    placeholder="Search your mood..."
                  />
                </div>

                <div className="relative h-[300px] sm:h-[400px] md:h-[550px] w-full mt-6 md:mt-10">
                  <AnimatePresence mode="wait">
                    <motion.div 
                      key={currentCategory + searchTerm}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute inset-0"
                    >
                      <div className="relative h-full w-full">
                        <motion.div 
                          className={cn(
                            "absolute rounded-lg md:rounded-xl overflow-hidden shadow-xl border border-white/5",
                            currentCategory === 'SNEAKERS' 
                              ? "top-0 left-0 w-full h-[60%] z-0" 
                              : "top-0 left-0 w-3/5 h-4/5 z-0 grayscale hover:grayscale-0"
                          )}
                        >
                          {displayImages[0] && (
                            <Image src={displayImages[0].imageUrl} alt="Discovery 1" fill className="object-cover" sizes="(max-width: 768px) 60vw, 40vw" />
                          )}
                        </motion.div>

                        <motion.div 
                          initial={{ x: 30, opacity: 0 }}
                          animate={{ x: 0, opacity: 1 }}
                          transition={{ delay: 0.2, duration: 1 }}
                          className={cn(
                            "absolute rounded-lg md:rounded-xl overflow-hidden shadow-2xl border-2 md:border-4 border-background z-10",
                            currentCategory === 'SNEAKERS' ? "bottom-0 right-0 w-[45%] h-[45%]" : "top-1/4 right-0 w-2/5 h-3/5"
                          )}
                        >
                          {displayImages[1] && (
                            <Image src={displayImages[1].imageUrl} alt="Discovery 2" fill className="object-cover" sizes="(max-width: 768px) 45vw, 30vw" />
                          )}
                        </motion.div>

                        <motion.div 
                          initial={{ y: 30, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          transition={{ delay: 0.4, duration: 1 }}
                          className={cn(
<<<<<<< HEAD
                            "absolute rounded-lg md:rounded-xl overflow-hidden shadow-2xl border-2 md:border-4 border-background z-20 hidden sm:block",
=======
                            "absolute rounded-xl overflow-hidden shadow-2xl border-4 border-background z-20 hidden sm:block",
>>>>>>> af29bef (Fix the mobile responsiveness issues across the entire Yoloo! website wh)
                            currentCategory === 'ACCESSORIES' ? "bottom-0 left-0 w-[40%] h-[50%]" : "bottom-0 left-[10%] w-1/3 h-2/5"
                          )}
                        >
                          {displayImages[2] && (
                            <Image src={displayImages[2].imageUrl} alt="Discovery 3" fill className="object-cover" sizes="(max-width: 768px) 33vw, 25vw" />
                          )}
                        </motion.div>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
