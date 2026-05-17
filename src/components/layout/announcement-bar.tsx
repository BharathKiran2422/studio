'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';

const announcements = [
    "Discover Fashion Beyond the Usual Feed",
    "Curated Fashion Discovery Powered by Modern Style Culture",
    "Explore Emerging Brands, Trending Styles & Personalized Discovery",
    "Fashion Discovery Made Personal",
    "Explore Fashion Through Mood, Style & Identity",
    "Discover Brands Before Everyone Else"
];

export function AnnouncementBar() {
  const [index, setIndex] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const interval = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % announcements.length);
    }, 5000); // Cinematic slow pace for better readability
    return () => clearInterval(interval);
  }, []);

  if (!mounted) {
    return (
      <div className="bg-primary text-primary-foreground">
        <div className="py-2 text-center text-[9px] md:text-[10px] uppercase tracking-[0.4em] font-bold h-8 flex items-center justify-center">
            <p className="opacity-0">
                {announcements[0]}
            </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-primary text-primary-foreground overflow-hidden border-b border-white/10 relative z-[70]">
      <div className="py-2 text-center text-[9px] md:text-[10px] uppercase tracking-[0.4em] font-bold h-8 flex items-center justify-center">
        <AnimatePresence mode="wait">
            <motion.p
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 1.2, ease: [0.23, 1, 0.32, 1] }}
                className="absolute whitespace-nowrap px-6"
            >
                {announcements[index]}
            </motion.p>
        </AnimatePresence>
      </div>
    </div>
  );
}
