'use client';

import { motion } from 'framer-motion';
import { Sparkles, Compass, Star, Sparkle, Globe, Heart, Zap, Crown, BrainCircuit, Search } from 'lucide-react';
import { useState, useEffect } from 'react';

const announcements = [
    { text: "Discover Fashion Beyond the Usual Feed", icon: Sparkles },
    { text: "Shop Trending Styles From India’s Most Loved Brands", icon: Star },
    { text: "Explore Curated Fashion Across Multiple Brands", icon: Compass },
    { text: "AI-Powered Fashion Discovery Experience", icon: BrainCircuit },
    { text: "Discover Emerging Brands & Modern Style Culture", icon: Crown },
    { text: "Fashion Curated Around Your Style & Mood", icon: Heart },
    { text: "Explore Personalized Fashion Discovery", icon: Zap },
    { text: "Modern Fashion. Curated Smarter.", icon: Sparkle },
    { text: "Discover Styles That Match Your Vibe", icon: Search },
    { text: "Explore Fashion Through Mood & Aesthetic", icon: Globe }
];

export function AnnouncementBar() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="bg-primary text-primary-foreground border-b border-white/10">
        <div className="py-2.5 h-9" />
      </div>
    );
  }

  // Duplicate items for a truly infinite seamless scroll
  const marqueeItems = [...announcements, ...announcements, ...announcements];

  return (
    <div className="bg-primary text-primary-foreground overflow-hidden border-b border-white/10 relative z-[70] select-none">
      <div className="py-2.5 flex items-center h-9">
        <motion.div
          animate={{
            x: [0, -2500],
          }}
          transition={{
            duration: 80,
            repeat: Infinity,
            ease: "linear",
          }}
          className="flex whitespace-nowrap items-center gap-16 md:gap-24"
        >
          {marqueeItems.map((item, index) => (
            <div key={index} className="flex items-center gap-4 text-[9px] md:text-[10px] uppercase tracking-[0.3em] font-bold opacity-80 hover:opacity-100 transition-opacity">
              <item.icon size={12} strokeWidth={1.5} className="text-primary-foreground/60" />
              <span>{item.text}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
