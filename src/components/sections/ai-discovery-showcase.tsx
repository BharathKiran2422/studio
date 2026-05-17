'use client';

import { motion } from 'framer-motion';
import { Search, Sparkles, MoveRight } from 'lucide-react';
import Link from 'next/link';

const intents = [
  "Rooftop dinner fits",
  "Korean Oversized",
  "Clean Aesthetic",
  "Darkwear",
  "Vacation Fits",
  "Minimal Streetwear",
  "Date Night Looks",
  "Cyberpunk streetwear"
];

export function AIDiscoveryShowcase() {
  return (
    <section className="py-40 relative bg-background overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="editorial-grid gap-y-16 items-center">
          
          <div className="col-span-12 lg:col-span-5 space-y-8">
            <div className="inline-flex items-center gap-3 bg-primary/10 text-primary px-5 py-2 rounded-full">
              <Sparkles size={16} />
              <span className="text-xs font-bold uppercase tracking-widest">Intelligent Curation</span>
            </div>
            
            <h2 className="text-5xl md:text-7xl font-bold tracking-tighter leading-none">
              SEARCH FASHION <br />
              THE WAY YOU <br />
              <span className="italic font-serif text-muted-foreground font-light text-6xl md:text-8xl">THINK.</span>
            </h2>

            <p className="text-xl text-muted-foreground font-light leading-relaxed max-w-md">
              From “minimal streetwear” to “rooftop dinner fits,” Yoloo! helps you explore fashion through moods, aesthetics, and intent — making discovery feel natural, visual, and personal.
            </p>

            <Link href="/ai-discovery" className="group inline-flex items-center gap-4 text-sm font-bold uppercase tracking-widest text-primary">
              Explore AI Discovery <MoveRight size={20} className="group-hover:translate-x-2 transition-transform" />
            </Link>
          </div>

          <div className="col-span-12 lg:col-span-7 relative">
            {/* Visual Simulation of AI Search */}
            <div className="relative bg-card border rounded-2xl p-8 md:p-12 shadow-2xl overflow-hidden">
                <div className="flex items-center gap-4 border-b pb-6 mb-8 border-border/50">
                   <Search className="text-muted-foreground" size={24} />
                   <div className="text-2xl font-light text-foreground/40 animate-pulse">
                     "Rooftop dinner fits..."
                   </div>
                </div>

                <div className="flex flex-wrap gap-4">
                  {intents.map((intent, idx) => (
                    <motion.div
                      key={intent}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      className="bg-background border px-6 py-3 text-sm font-medium hover:border-primary hover:text-primary transition-all cursor-default select-none shadow-sm"
                    >
                      {intent}
                    </motion.div>
                  ))}
                </div>

                {/* Conceptual Result Reveal Effect */}
                <div className="mt-12 grid grid-cols-3 gap-4 opacity-30 blur-sm pointer-events-none">
                  <div className="aspect-[3/4] bg-muted animate-pulse" />
                  <div className="aspect-[3/4] bg-muted animate-pulse delay-75" />
                  <div className="aspect-[3/4] bg-muted animate-pulse delay-150" />
                </div>

                {/* AI Overlay Badge */}
                <div className="absolute top-0 right-0 bg-primary text-primary-foreground px-8 py-2 text-[10px] font-bold uppercase tracking-widest -rotate-45 translate-x-[25px] translate-y-[15px]">
                  UI Concept
                </div>
            </div>

            {/* Background Glow */}
            <div className="absolute -top-20 -right-20 w-80 h-80 bg-primary/5 blur-[120px] rounded-full" />
            <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-primary/10 blur-[120px] rounded-full" />
          </div>
        </div>
      </div>
    </section>
  );
}