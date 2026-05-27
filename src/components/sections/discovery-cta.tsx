'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import AppStoreButton from '../icons/app-store-button';
import GooglePlayButton from '../icons/google-play-button';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';
import { Search, Eye, Compass, ExternalLink, CheckCircle, MoveRight } from 'lucide-react';

export function DiscoveryCta() {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const steps = [
    { icon: Search, label: "Search" },
    { icon: Eye, label: "Discover" },
    { icon: Compass, label: "Explore" },
    { icon: ExternalLink, label: "Visit Brand" },
    { icon: CheckCircle, label: "Purchase" },
  ];

  return (
    <section className="py-40 relative bg-background border-y overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="editorial-grid items-center">
          <div className="col-span-12 lg:col-span-7 z-10 space-y-12">
            <div className="space-y-4">
                <h2 className="text-xs font-bold uppercase tracking-[0.5em] text-primary">Premium Experience</h2>
                <h3 className="text-6xl md:text-9xl font-bold tracking-tighter leading-[0.85] uppercase">
                CURATED FOR <br />
                MODERN <br />
                <span className="text-primary italic font-serif font-light">CULTURE.</span>
                </h3>
            </div>
            
            <p className="text-2xl text-muted-foreground font-light max-w-xl leading-relaxed">
              Designed for users who want smarter discovery, premium fashion exploration, and a more immersive way to experience style online.
            </p>

            <div className="space-y-6">
                <p className="text-lg font-bold text-primary uppercase tracking-[0.2em]">Find it here. Buy directly from the brand.</p>
            </div>

            {/* Journey Flow */}
            <div className="space-y-8">
                 <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-muted-foreground">The Discovery Journey</p>
                 <div className="flex flex-wrap items-center gap-4 md:gap-8">
                    {steps.map((step, idx) => (
                        <div key={step.label} className="flex items-center gap-4">
                            <div className="flex flex-col items-center gap-2 group">
                                <div className="p-3 bg-card border rounded-full group-hover:border-primary transition-colors">
                                    <step.icon size={18} className="text-muted-foreground group-hover:text-primary" />
                                </div>
                                <span className="text-[10px] font-bold uppercase tracking-widest">{step.label}</span>
                            </div>
                            {idx < steps.length - 1 && (
                                <div className="h-px w-8 bg-border hidden sm:block" />
                            )}
                        </div>
                    ))}
                 </div>
                 <Link href="/how-it-works" className="group inline-flex items-center gap-4 text-xs font-bold uppercase tracking-[0.3em] text-primary border-b border-primary pb-1">
                    Understand the Experience <MoveRight size={16} className="group-hover:translate-x-2 transition-transform" />
                 </Link>
            </div>

            <div className="flex flex-col sm:flex-row gap-6 pt-8">
              <Link href="/download">
                {mounted && <GooglePlayButton darkMode={resolvedTheme === 'dark'} className="h-16 border p-1" />}
              </Link>
              <Link href="/download">
                {mounted && <AppStoreButton darkMode={resolvedTheme === 'dark'} className="h-16 border p-1" />}
              </Link>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-5 relative mt-20 lg:mt-0">
             <motion.div
               initial={{ y: 50, opacity: 0 }}
               whileInView={{ y: 0, opacity: 1 }}
               transition={{ duration: 1 }}
               className="relative"
             >
                <div className="absolute inset-0 bg-primary/20 blur-[150px] rounded-full" />
                <Image 
                  src="/app_download.png" 
                  alt="Yoloo Discovery App" 
                  width={500} 
                  height={1000} 
                  className="relative z-10 w-full max-w-md mx-auto drop-shadow-2xl"
                />
             </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
