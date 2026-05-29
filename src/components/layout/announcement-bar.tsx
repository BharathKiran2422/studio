'use client';

import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { Sparkles, Compass, Star, Sparkle, Globe, Heart, Zap, Crown, BrainCircuit, Search, ShoppingBag } from 'lucide-react';
import { useState, useEffect } from 'react';

const announcements = [
    { text: "Discover Fashion Beyond the Usual Feed", icon: Sparkles },
    { text: "Shop Trending Styles From India’s Most Loved Brands", icon: Star },
    { text: "Explore Curated Fashion Across Multiple Brands", icon: Compass },
    { text: "AI-Powered Fashion Discovery Experience", icon: BrainCircuit },
    { text: "Discover Emerging Brands & Modern Style Culture", icon: Crown },
    { text: "Fashion Curated Around Your Style & Mood", icon: Heart },
    { text: "Scroll Through The Most Loved And Emerging Brands", icon: ShoppingBag },
    { text: "Explore Smarter Fashion Discovery", icon: Zap },
    { text: "Modern Fashion. Curated Smarter.", icon: Sparkle },
    { text: "Discover Styles That Match Your Vibe", icon: Search },
    { text: "Explore Fashion Through Mood & Aesthetic", icon: Globe }
];

export function AnnouncementBar() {
  const [mounted, setMounted] = useState(false);
  const [hidden, setHidden] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="bg-primary text-primary-foreground border-b border-white/10 h-7" />
    );
  }

  const marqueeItems = [...announcements, ...announcements, ...announcements];

  return (
    <motion.div 
      variants={{
        visible: { height: "28px", opacity: 1 },
        hidden: { height: "0px", opacity: 0 }
      }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.4, ease: [0.32, 0.72, 0, 1] }}
      className="bg-primary text-primary-foreground overflow-hidden border-b border-white/10 relative z-[70] select-none"
    >
      <div className="flex items-center h-7">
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
            <div key={index} className="flex items-center gap-4 text-[9px] uppercase tracking-[0.3em] font-bold opacity-80">
              <item.icon size={10} strokeWidth={1.5} className="text-primary-foreground/60" />
              <span>{item.text}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
}
