
'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight } from 'lucide-react';

export function HeroDiscovery() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-slide-1');

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 md:pt-28">
      <div className="container mx-auto px-6 editorial-grid h-full items-center">
        {/* Left: Content */}
        <div className="col-span-12 md:col-span-6 z-10 space-y-12">
          <div className="space-y-4">
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-primary font-bold uppercase tracking-[0.5em] text-[10px] md:text-xs"
            >
              Fashion Discovery Platform
            </motion.p>
            <motion.h1 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="text-4xl md:text-8xl lg:text-9xl font-bold leading-[0.85] tracking-tighter uppercase"
            >
              Discover <br />
              Fashion <br />
              <span className="italic font-serif font-light text-muted-foreground">Beyond.</span>
            </motion.h1>
          </div>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-xl font-light text-muted-foreground max-w-lg leading-relaxed"
          >
            Yoloo! transforms fashion discovery into a personalized experience by helping users explore curated styles, emerging brands, and trending collections from multiple fashion stores — all within one seamless platform.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="flex flex-wrap gap-6"
          >
            <Link href="/feed" className="w-full sm:w-auto">
              <button className="w-full sm:w-auto bg-primary text-primary-foreground px-10 py-5 rounded-none font-bold text-[10px] uppercase tracking-widest hover:invert transition-all flex items-center justify-center gap-4">
                Explore Styles <ArrowRight size={16} />
              </button>
            </Link>
            <Link href="/how-it-works" className="w-full sm:w-auto">
              <button className="w-full sm:w-auto border border-border px-10 py-5 rounded-none font-bold text-[10px] uppercase tracking-widest hover:bg-foreground hover:text-background transition-all">
                See How it Works
              </button>
            </Link>
          </motion.div>
        </div>

        {/* Right: Immersive Visual */}
        <motion.div 
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 2 }}
          className="col-span-12 md:col-span-6 relative h-[50vh] md:h-[80vh] mt-12 md:mt-0 bg-muted/20 overflow-hidden"
        >
          {heroImage && (
            <div className="absolute inset-0 bg-muted/10 animate-pulse">
              <Image 
                src={heroImage.imageUrl} 
                alt={heroImage.description} 
                fill 
                priority
                loading="eager"
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover grayscale hover:grayscale-0 transition-all duration-1000 animate-slow-pan opacity-0"
                onLoad={(e) => {
                  e.currentTarget.classList.remove('opacity-0');
                  e.currentTarget.parentElement?.classList.remove('animate-pulse');
                }}
              />
            </div>
          )}
          {/* Ornamental Text */}
          <div className="absolute -bottom-12 -right-12 hidden lg:block text-foreground/5 select-none pointer-events-none">
            <p className="text-[12rem] font-black leading-none">DISCOVERY</p>
          </div>
        </motion.div>
      </div>

      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-card/20 -z-10" />
    </section>
  );
}
