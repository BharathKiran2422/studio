
'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useTheme } from 'next-themes';
import GooglePlayButton from '@/components/icons/google-play-button';
import AppStoreButton from '@/components/icons/app-store-button';
import {
  Package,
  Clock,
  Shirt,
  Gem,
  ShoppingBag,
  Watch,
  Glasses,
  Crown,
  Instagram,
  Sparkles,
} from 'lucide-react';
import { PageTransitionWrapper } from '@/components/page-transition-wrapper';
import Image from 'next/image';

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

const floatingIconVariants = {
  animate: (i: number) => ({
    y: [0, -10, 0],
    x: [0, 5, 0],
    rotate: [0, 3, -3, 0],
    transition: {
      duration: 6 + i * 2,
      repeat: Infinity,
      ease: "easeInOut",
    },
  }),
};

// Drift items for background depth - reduced count for single viewport clarity
const backgroundIcons = [
  { Icon: Shirt, top: '15%', left: '10%', size: 40, opacity: 0.05 },
  { Icon: Watch, top: '20%', left: '85%', size: 50, opacity: 0.08 },
  { Icon: ShoppingBag, top: '70%', left: '8%', size: 45, opacity: 0.04 },
  { Icon: Gem, top: '10%', left: '60%', size: 30, opacity: 0.06 },
  { Icon: Glasses, top: '80%', left: '75%', size: 40, opacity: 0.05 },
  { Icon: Crown, top: '40%', left: '90%', size: 60, opacity: 0.03 },
  { Icon: Package, top: '75%', left: '20%', size: 35, opacity: 0.07 },
];

export default function ComingSoonPage() {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <PageTransitionWrapper className="flex-1 h-full">
      <div className="relative h-full w-full bg-background overflow-hidden flex items-center justify-center selection:bg-primary/20">
        
        {/* Cinematic Background Atmosphere */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-[-5%] left-[-5%] w-[40%] h-[40%] rounded-full bg-primary/5 blur-[100px]" />
          <div className="absolute bottom-[-5%] right-[-5%] w-[35%] h-[35%] rounded-full bg-primary/8 blur-[80px]" />
          
          {/* Magazine Grid Texture */}
          <div className="absolute inset-0 opacity-[0.02] dark:opacity-[0.04] pointer-events-none" 
               style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)', backgroundSize: '32px 32px' }} />
        </div>

        {/* Floating Luxury Elements */}
        {mounted && backgroundIcons.map((item, i) => (
          <motion.div
            key={i}
            custom={i}
            variants={floatingIconVariants}
            animate="animate"
            className="absolute hidden md:block pointer-events-none"
            style={{ top: item.top, left: item.left, opacity: item.opacity }}
          >
            <item.Icon size={item.size} strokeWidth={1} />
          </motion.div>
        ))}

        <div className="container mx-auto px-5 sm:px-8 md:px-12 relative z-10 h-full flex items-center justify-center">
          <div className="grid lg:grid-cols-2 items-center gap-6 lg:gap-10 w-full max-w-7xl">
            
            {/* Left: Editorial Content Wrapper */}
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              animate="show"
              className="flex flex-col justify-center items-center lg:items-start text-center lg:text-left space-y-4 sm:space-y-6"
            >
              <motion.div variants={itemVariants} className="space-y-2">
                <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-3 py-1 rounded-full">
                  <Sparkles size={10} className="animate-pulse" />
                  <span className="text-[9px] font-bold uppercase tracking-[0.3em]">Discover Fashion Differently</span>
                </div>
                
                <h1 className="text-4xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tighter uppercase leading-[0.85] py-2">
                  DISCOVER <br />
                  <span className="italic font-serif font-light text-muted-foreground/40 lowercase">fashion</span> <br />
                  BEYOND <br />
                  <span className="text-primary">THE FEED.</span>
                </h1>
              </motion.div>

              <motion.p 
                variants={itemVariants}
                className="text-sm sm:text-lg lg:text-xl font-light text-muted-foreground leading-relaxed max-w-lg"
              >
                Yoloo! transforms fashion discovery into a curated visual experience — helping you explore emerging brands beyond traditional marketplaces.
              </motion.p>

              {/* Enhanced Compact App Store Buttons Container */}
              <motion.div 
                variants={itemVariants}
                className="flex flex-col sm:flex-row items-center gap-3 p-4 sm:p-5 rounded-2xl bg-card/30 backdrop-blur-xl border border-white/5 shadow-2xl"
              >
                <Link href="/download" target="_blank" rel="noopener noreferrer" className="group">
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="transition-all">
                    {mounted && <GooglePlayButton darkMode={resolvedTheme === 'dark'} className="h-10 sm:h-12 w-auto border border-white/10 rounded-lg" />}
                  </motion.div>
                </Link>
                <Link href="/download" target="_blank" rel="noopener noreferrer" className="group">
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="transition-all">
                    {mounted && <AppStoreButton darkMode={resolvedTheme === 'dark'} className="h-10 sm:h-12 w-auto border border-white/10 rounded-lg" />}
                  </motion.div>
                </Link>
              </motion.div>

              {/* Instagram Meta - Compact */}
              <motion.div variants={itemVariants} className="flex items-center gap-4 pt-2">
                <Link 
                  href="https://www.instagram.com/yoloo_lifestyle" 
                  target="_blank" 
                  className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-all group"
                >
                  <div className="p-2 rounded-full border border-border group-hover:border-primary transition-colors">
                    <Instagram size={16} />
                  </div>
                  <div className="space-y-0 text-left">
                    <p className="text-[8px] font-bold uppercase tracking-widest leading-none">Follow</p>
                    <p className="text-xs font-medium">@yoloo_lifestyle</p>
                  </div>
                </Link>
              </motion.div>
            </motion.div>

            {/* Right: Immersive App Showcase Wrapper */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, x: 20 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
              className="relative flex justify-center items-center h-full"
            >
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="relative z-10 w-full flex justify-center"
              >
                <div className="absolute inset-0 bg-primary/15 blur-[100px] rounded-full scale-75 -z-10 animate-pulse" />
                <Image
                  src="/app_download.png"
                  alt="Yoloo! App Preview"
                  width={600}
                  height={1200}
                  className="w-full max-w-[200px] sm:max-w-[300px] lg:max-w-md drop-shadow-[0_25px_50px_rgba(0,0,0,0.25)]"
                  priority
                />
              </motion.div>
              
              {/* Decorative Background Text */}
              <div className="absolute -bottom-10 -right-5 hidden xl:block text-[12vw] font-black text-foreground/[0.03] pointer-events-none select-none leading-none">
                YOLOO
              </div>
            </motion.div>
          </div>
        </div>

        {/* Floating Poster Footer - Compact */}
        <div className="absolute bottom-6 left-0 w-full text-center px-6 pointer-events-none">
           <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="text-[9px] font-bold uppercase tracking-[0.6em] text-muted-foreground/30"
           >
            When style needs you. When you need style. Yoloo!
           </motion.p>
        </div>
      </div>
    </PageTransitionWrapper>
  );
}

