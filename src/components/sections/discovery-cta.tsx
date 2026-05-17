'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import AppStoreButton from '../icons/app-store-button';
import GooglePlayButton from '../icons/google-play-button';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';

export function DiscoveryCta() {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section className="py-40 relative bg-background border-y overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="editorial-grid items-center">
          <div className="col-span-12 lg:col-span-7 z-10 space-y-12">
            <h2 className="text-6xl md:text-9xl font-bold tracking-tighter leading-[0.85]">
              FASHION <br />
              FUTURE IS <br />
              <span className="text-primary">PERSONAL.</span>
            </h2>
            
            <p className="text-2xl text-muted-foreground font-light max-w-xl leading-relaxed">
              Experience the full discovery engine. Get personalized style suggestions, mood-based search, and intelligent brand discovery on your device.
            </p>

            <div className="flex flex-col sm:flex-row gap-6">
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