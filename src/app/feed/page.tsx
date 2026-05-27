
'use client';

import { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Heart, Sparkles } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { PageTransitionWrapper } from '@/components/page-transition-wrapper';
import { cn } from '@/lib/utils';

const CATEGORY_KEYWORDS = {
  MEN: ['men', 'man', 'menswear', 'male', 'boys', 'gentleman', 'him'],
  WOMEN: ['women', 'woman', 'womenswear', 'female', 'girls', 'lady', 'her'],
  SNEAKERS: ['sneakers', 'footwear', 'shoes', 'kicks', 'boots', 'hightops', 'running shoes'],
  ACCESSORIES: ['accessories', 'bags', 'watches', 'eyewear', 'caps', 'jewelry', 'backpack', 'wallets'],
};

const FEED_INTENTS = [
  { label: "Mixed Discovery", category: 'MIXED' },
  { label: "Rooftop Dinner", category: 'MIXED', keywords: ['rooftop', 'dinner', 'date'] },
  { label: "Korean Oversized", category: 'MIXED', keywords: ['korean', 'oversized', 'k-fashion'] },
  { label: "Clean Aesthetic", category: 'MIXED', keywords: ['clean', 'aesthetic', 'minimal'] },
  { label: "Darkwear", category: 'MIXED', keywords: ['dark', 'techwear', 'black'] },
  { label: "Men Essentials", category: 'MEN', keywords: ['men essentials', 'men basic'] },
  { label: "Women Essentials", category: 'WOMEN', keywords: ['women essentials', 'women basic'] },
  { label: "Sneaker Drops", category: 'SNEAKERS', keywords: ['sneakers', 'drops'] },
  { label: "Vacation Fits", category: 'MIXED', keywords: ['vacation', 'holiday', 'beach'] },
];

export default function FeedPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeIntent, setActiveIntent] = useState('Mixed Discovery');
  const [rotatingIndex, setRotatingIndex] = useState(0);

  // Auto-rotate metadata (words) only
  useEffect(() => {
    const timer = setInterval(() => {
      setRotatingIndex((prev) => (prev + 1) % FEED_INTENTS.length);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  const filteredImages = useMemo(() => {
    let category = 'MIXED';
    const term = searchTerm.toLowerCase();

    if (CATEGORY_KEYWORDS.MEN.some(k => term.includes(k))) category = 'MEN';
    else if (CATEGORY_KEYWORDS.WOMEN.some(k => term.includes(k))) category = 'WOMEN';
    else if (CATEGORY_KEYWORDS.SNEAKERS.some(k => term.includes(k))) category = 'SNEAKERS';
    else if (CATEGORY_KEYWORDS.ACCESSORIES.some(k => term.includes(k))) category = 'ACCESSORIES';
    else {
      const intent = FEED_INTENTS.find(i => i.label === activeIntent);
      category = intent?.category || 'MIXED';
    }

    let pool = [];
    if (category === 'MEN') pool = PlaceHolderImages.filter(img => img.id.startsWith('men-'));
    else if (category === 'WOMEN') pool = PlaceHolderImages.filter(img => img.id.startsWith('women-'));
    else if (category === 'SNEAKERS') pool = PlaceHolderImages.filter(img => img.id.startsWith('sneakers-'));
    else if (category === 'ACCESSORIES') pool = PlaceHolderImages.filter(img => img.id.startsWith('accessories-'));
    else pool = PlaceHolderImages.filter(img => ['men-', 'women-', 'sneakers-', 'accessories-'].some(p => img.id.startsWith(p)));

    return pool.sort(() => 0.5 - Math.random()).slice(0, 24);
  }, [searchTerm, activeIntent]);

  const handleIntentClick = (label: string) => {
    setActiveIntent(label);
    setSearchTerm('');
  };

  return (
    <PageTransitionWrapper>
<<<<<<< HEAD
      <div className="bg-background min-h-screen pt-32 md:pt-48 pb-20 overflow-x-hidden">
=======
      <div className="bg-background min-h-screen pt-32 pb-20 overflow-x-hidden">
>>>>>>> af29bef (Fix the mobile responsiveness issues across the entire Yoloo! website wh)
        <div className="container mx-auto px-6">
          
          {/* Editorial Header */}
          <div className="flex flex-col items-center text-center mb-16 md:mb-20 space-y-6 md:space-y-8">
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
<<<<<<< HEAD
              className="inline-flex items-center gap-3 bg-primary/10 text-primary px-5 md:px-6 py-2 rounded-full"
            >
              <Sparkles size={12} className="animate-pulse" />
=======
              className="inline-flex items-center gap-3 bg-primary/10 text-primary px-4 md:px-6 py-2 rounded-full"
            >
              <Sparkles size={14} className="animate-pulse" />
>>>>>>> af29bef (Fix the mobile responsiveness issues across the entire Yoloo! website wh)
              <span className="text-[9px] md:text-[10px] font-bold uppercase tracking-[0.3em]">
                Discovering: {' '}
                <AnimatePresence mode="wait">
                  <motion.span
                    key={rotatingIndex}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    className="inline-block italic"
                  >
                    {FEED_INTENTS[rotatingIndex].label}
                  </motion.span>
                </AnimatePresence>
              </span>
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
<<<<<<< HEAD
              className="text-4xl sm:text-6xl md:text-[8vw] font-bold tracking-tighter leading-none uppercase break-words w-full"
=======
              className="text-4xl sm:text-6xl md:text-[8vw] font-bold tracking-tighter leading-tight md:leading-none uppercase"
>>>>>>> af29bef (Fix the mobile responsiveness issues across the entire Yoloo! website wh)
            >
              DISCOVERY <br className="hidden sm:block" /> 
              <span className="italic font-serif font-light text-muted-foreground/40">WALL.</span>
            </motion.h1>

            {/* Premium Search Bar */}
<<<<<<< HEAD
            <div className="w-full max-w-3xl relative mt-8 md:mt-12">
=======
            <div className="w-full max-w-3xl relative mt-8 md:mt-12 px-0 md:px-4">
>>>>>>> af29bef (Fix the mobile responsiveness issues across the entire Yoloo! website wh)
               <div className="relative group">
                  <div className="absolute left-4 md:left-6 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors">
                    <Search size={18} className="md:w-5 md:h-5" />
                  </div>
                  <input 
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder={`Try "${FEED_INTENTS[rotatingIndex].label}"...`}
<<<<<<< HEAD
                    className="w-full bg-card/50 backdrop-blur-xl border-2 border-border/50 focus:border-primary/50 h-16 md:h-20 pl-12 md:pl-16 pr-6 md:pr-8 rounded-xl md:rounded-2xl text-lg md:text-xl font-light outline-none transition-all"
=======
                    className="w-full bg-card/50 backdrop-blur-xl border-2 border-border/50 focus:border-primary/50 h-16 md:h-20 pl-16 pr-8 rounded-xl md:rounded-2xl text-lg md:text-xl font-light outline-none transition-all"
>>>>>>> af29bef (Fix the mobile responsiveness issues across the entire Yoloo! website wh)
                  />
               </div>

               {/* Discovery Intent Chips */}
               <div className="flex flex-wrap justify-center gap-2 mt-6 md:mt-8">
                  {FEED_INTENTS.map((intent, idx) => (
                    <button
                      key={intent.label}
                      onClick={() => handleIntentClick(intent.label)}
                      className={cn(
<<<<<<< HEAD
                        "px-4 md:px-6 py-2.5 md:py-3 text-[8px] md:text-[10px] font-bold uppercase tracking-widest transition-all duration-700 border rounded-full shrink-0",
=======
                        "px-4 md:px-6 py-2 md:py-3 text-[8px] md:text-[10px] font-bold uppercase tracking-widest transition-all duration-700 border rounded-full",
>>>>>>> af29bef (Fix the mobile responsiveness issues across the entire Yoloo! website wh)
                        activeIntent === intent.label && !searchTerm
                          ? "bg-primary border-primary text-primary-foreground shadow-xl scale-105" 
                          : "bg-card/50 border-border/50 hover:border-primary/30 text-muted-foreground",
                        idx === rotatingIndex && activeIntent !== intent.label && "border-primary/40 text-primary/60"
                      )}
                    >
                      {intent.label}
                    </button>
                  ))}
               </div>
            </div>
          </div>

<<<<<<< HEAD
          {/* Editorial Masonry Wall */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8 auto-rows-[250px] md:auto-rows-[400px]">
=======
          {/* Editorial Masonry Wall - Content limited for 2-3 viewports */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-8 auto-rows-[200px] sm:auto-rows-[250px] md:auto-rows-[400px]">
>>>>>>> af29bef (Fix the mobile responsiveness issues across the entire Yoloo! website wh)
            <AnimatePresence mode="popLayout">
              {filteredImages.map((img, idx) => (
                <motion.div
                  key={`${img.id}-${idx}`}
                  layout
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ 
                    duration: 0.8, 
                    delay: (idx % 12) * 0.05,
                    ease: [0.16, 1, 0.3, 1] 
                  }}
                  className={cn(
                    "relative group overflow-hidden bg-card border border-border/50",
                    (idx % 7 === 0) ? "sm:col-span-2 sm:row-span-2" : "",
                    (idx % 5 === 0 && idx % 7 !== 0) ? "sm:row-span-2" : ""
                  )}
                >
                  <Image 
                    src={img.imageUrl} 
                    alt={img.description} 
                    fill 
                    className="object-cover transition-transform duration-1000 group-hover:scale-110 grayscale group-hover:grayscale-0"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  <div className="absolute bottom-4 md:bottom-6 left-4 md:left-6 right-4 md:right-6 flex justify-between items-end translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-75">
<<<<<<< HEAD
                    <div className="space-y-1 min-w-0">
                      <p className="text-[8px] md:text-[9px] font-bold uppercase tracking-[0.2em] text-white/60">Discovery Node</p>
                      <h3 className="text-xs md:text-sm font-bold text-white uppercase tracking-wider truncate">{img.id.split('-')[0]} Editorial</h3>
                    </div>
                    <div className="flex gap-2 shrink-0">
                       <button className="p-2 md:p-3 bg-white/10 backdrop-blur-md rounded-full text-white hover:bg-primary hover:text-white transition-all">
                          <Heart size={12} className="md:w-3.5 md:h-3.5" />
=======
                    <div className="space-y-1">
                      <p className="text-[7px] md:text-[9px] font-bold uppercase tracking-[0.2em] text-white/60">Discovery Node</p>
                      <h3 className="text-xs md:text-sm font-bold text-white uppercase tracking-wider">{img.id.split('-')[0]} Editorial</h3>
                    </div>
                    <div className="flex gap-2">
                       <button className="p-2 md:p-3 bg-white/10 backdrop-blur-md rounded-full text-white hover:bg-primary hover:text-white transition-all">
                          <Heart size={14} />
>>>>>>> af29bef (Fix the mobile responsiveness issues across the entire Yoloo! website wh)
                       </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

<<<<<<< HEAD
          {/* End of Feed Statement */}
=======
          {/* End of Feed Statement - Scrolling terminates here */}
>>>>>>> af29bef (Fix the mobile responsiveness issues across the entire Yoloo! website wh)
          <div className="mt-24 md:mt-40 pt-24 md:pt-40 border-t border-border/30 text-center space-y-8 md:space-y-12">
             <p className="text-[9px] md:text-[10px] font-bold uppercase tracking-[0.6em] text-muted-foreground/30">End of Discovery Wall</p>
             <h2 className="text-3xl sm:text-5xl md:text-7xl font-bold tracking-tighter uppercase max-w-4xl mx-auto leading-tight md:leading-[0.85]">
                EXPLORE INFINITE <br />
                STYLE ON THE APP.
             </h2>
             <p className="text-lg md:text-xl text-muted-foreground font-light max-w-xl mx-auto px-4">
                Our web discovery wall showcases a curated fraction of what is possible. Experience the full intelligent feed on Yoloo!.
             </p>
<<<<<<< HEAD
             <Link href="/download" className="inline-block bg-foreground text-background px-12 md:px-16 py-5 md:py-6 font-bold text-[9px] md:text-[10px] uppercase tracking-[0.5em] hover:invert transition-all">
=======
             <Link href="/download" className="inline-block bg-foreground text-background px-12 md:px-16 py-4 md:py-6 font-bold text-[9px] md:text-[10px] uppercase tracking-[0.5em] hover:invert transition-all">
>>>>>>> af29bef (Fix the mobile responsiveness issues across the entire Yoloo! website wh)
                ACCESS FULL FEED
             </Link>
          </div>

        </div>
      </div>
    </PageTransitionWrapper>
  );
}
