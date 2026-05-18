'use client';

import { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Heart, Sparkles, Plus, Command } from 'lucide-react';
import Image from 'next/image';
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
    else pool = PlaceHolderImages.filter(img => ['men-', 'women-', 'sneakers-', 'accessories-'].some(p => img.id.startsWith(pref(p))));

    // Fallback if pool is too small
    if (pool.length < 8) {
      pool = [...pool, ...PlaceHolderImages.slice(0, 10)];
    }

    return pool.sort(() => 0.5 - Math.random());
  }, [searchTerm, activeIntent]);

  function pref(p: string) { return p; } // dummy helper

  const handleIntentClick = (label: string) => {
    setActiveIntent(label);
    setSearchTerm('');
  };

  return (
    <PageTransitionWrapper>
      <div className="bg-background min-h-screen pt-40 pb-20">
        <div className="container mx-auto px-6">
          
          {/* Editorial Header */}
          <div className="flex flex-col items-center text-center mb-20 space-y-8">
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-3 bg-primary/10 text-primary px-6 py-2 rounded-full"
            >
              <Sparkles size={14} className="animate-pulse" />
              <span className="text-[10px] font-bold uppercase tracking-[0.3em]">Personalized Fashion Feed</span>
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-6xl md:text-[8vw] font-bold tracking-tighter leading-none uppercase"
            >
              DISCOVERY <br /> 
              <span className="italic font-serif font-light text-muted-foreground/40">WALL.</span>
            </motion.h1>

            {/* Premium Search Bar */}
            <div className="w-full max-w-3xl relative mt-12">
               <div className="relative group">
                  <div className="absolute left-6 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors">
                    <Search size={20} />
                  </div>
                  <input 
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search your mood, aesthetic or brand..."
                    className="w-full bg-card/50 backdrop-blur-xl border-2 border-border/50 focus:border-primary/50 h-20 pl-16 pr-8 rounded-2xl text-xl font-light outline-none transition-all"
                  />
                  <div className="absolute right-6 top-1/2 -translate-y-1/2 hidden md:flex items-center gap-2 px-3 py-1 bg-muted rounded-md border text-[10px] font-bold text-muted-foreground/60 uppercase">
                    <Command size={10} /> F
                  </div>
               </div>

               {/* Discovery Intent Chips */}
               <div className="flex flex-wrap justify-center gap-2 mt-8">
                  {FEED_INTENTS.map((intent) => (
                    <button
                      key={intent.label}
                      onClick={() => handleIntentClick(intent.label)}
                      className={cn(
                        "px-6 py-3 text-[10px] font-bold uppercase tracking-widest transition-all duration-500 border rounded-full",
                        activeIntent === intent.label && !searchTerm
                          ? "bg-primary border-primary text-primary-foreground shadow-xl scale-105" 
                          : "bg-card/50 border-border/50 hover:border-primary/30 text-muted-foreground"
                      )}
                    >
                      {intent.label}
                    </button>
                  ))}
               </div>
            </div>
          </div>

          {/* Editorial Masonry Wall */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8 auto-rows-[250px] md:auto-rows-[400px]">
            <AnimatePresence mode="popLayout">
              {filteredImages.map((img, idx) => (
                <motion.div
                  key={`${img.id}-${activeIntent}-${searchTerm}-${idx}`}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ 
                    duration: 0.6, 
                    delay: idx * 0.03,
                    ease: [0.16, 1, 0.3, 1] 
                  }}
                  className={cn(
                    "relative group overflow-hidden bg-card border border-border/50",
                    idx % 7 === 0 ? "col-span-2 row-span-2" : "",
                    idx % 5 === 0 ? "row-span-2" : ""
                  )}
                >
                  <Image 
                    src={img.imageUrl} 
                    alt={img.description} 
                    fill 
                    className="object-cover transition-transform duration-1000 group-hover:scale-110 grayscale group-hover:grayscale-0"
                    sizes="(max-width: 768px) 50vw, 33vw"
                  />
                  
                  {/* Subtle Interaction Overlays */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-75">
                    <div className="space-y-1">
                      <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-white/60">Discovery Node</p>
                      <h3 className="text-sm font-bold text-white uppercase tracking-wider">{img.id.split('-')[0]} Editorial</h3>
                    </div>
                    <div className="flex gap-2">
                       <button className="p-3 bg-white/10 backdrop-blur-md rounded-full text-white hover:bg-primary hover:text-white transition-all">
                          <Heart size={14} />
                       </button>
                       <button className="p-3 bg-white/10 backdrop-blur-md rounded-full text-white hover:bg-white hover:text-black transition-all">
                          <Plus size={14} />
                       </button>
                    </div>
                  </div>

                  {/* Brand Tag Visual Simulation */}
                  <div className="absolute top-6 left-6 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="px-3 py-1 bg-black/40 backdrop-blur-md border border-white/10 rounded-full">
                       <span className="text-[8px] font-bold text-white uppercase tracking-[0.3em]">Curated Label</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* End of Feed Statement */}
          <div className="mt-40 text-center space-y-12">
             <p className="text-[10px] font-bold uppercase tracking-[0.6em] text-muted-foreground/30">End of Initial Discovery Journey</p>
             <h2 className="text-4xl md:text-6xl font-bold tracking-tighter uppercase max-w-4xl mx-auto">Discover More Personalized <br /> Styles on the App.</h2>
             <Link href="/download" className="inline-block bg-foreground text-background px-16 py-6 font-bold text-[10px] uppercase tracking-[0.5em] hover:invert transition-all">
                Access Full Feed
             </Link>
          </div>

        </div>
      </div>
    </PageTransitionWrapper>
  );
}