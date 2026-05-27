
'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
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
  ArrowRight,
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
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
};

const floatingIconVariants = {
  animate: (i: number) => ({
    y: [0, -20, 0],
    x: [0, 10, 0],
    rotate: [0, 5, -5, 0],
    transition: {
      duration: 5 + i * 2,
      repeat: Infinity,
      ease: "easeInOut",
    },
  }),
};

// Drift items for background depth
const backgroundIcons = [
  { Icon: Shirt, top: '15%', left: '10%', size: 48, opacity: 0.05, delay: 0 },
  { Icon: Watch, top: '25%', left: '85%', size: 64, opacity: 0.08, delay: 1 },
  { Icon: ShoppingBag, top: '65%', left: '5%', size: 56, opacity: 0.04, delay: 2 },
  { Icon: Gem, top: '10%', left: '70%', size: 40, opacity: 0.06, delay: 3 },
  { Icon: Glasses, top: '80%', left: '80%', size: 52, opacity: 0.05, delay: 4 },
  { Icon: Crown, top: '45%', left: '90%', size: 72, opacity: 0.03, delay: 5 },
  { Icon: Package, top: '75%', left: '15%', size: 44, opacity: 0.07, delay: 6 },
  { Icon: Clock, top: '5%', left: '30%', size: 36, opacity: 0.04, delay: 7 },
];

export default function ComingSoonPage() {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <PageTransitionWrapper className="flex-1">
      <div className="relative min-h-screen w-full bg-background overflow-hidden selection:bg-primary/20">
        
        {/* Cinematic Background Atmosphere */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-primary/5 blur-[120px] animate-pulse" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-primary/10 blur-[100px]" />
          
          {/* Magazine Grid Texture */}
          <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] pointer-events-none" 
               style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)', backgroundSize: '40px 40px' }} />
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

        <div className="container mx-auto px-6 pt-32 pb-24 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
            
            {/* Left: Editorial Content */}
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              animate="show"
              className="lg:col-span-7 space-y-12"
            >
              <motion.div variants={itemVariants} className="space-y-4">
                <div className="inline-flex items-center gap-3 bg-primary/10 text-primary px-4 py-1.5 rounded-full">
                  <Sparkles size={12} className="animate-pulse" />
                  <span className="text-[10px] font-bold uppercase tracking-[0.3em]">Discover Fashion Differently</span>
                </div>
                
                <h1 className="text-6xl md:text-8xl xl:text-[10vw] font-bold tracking-tighter uppercase leading-[0.85] py-4">
                  DISCOVER <br />
                  <span className="italic font-serif font-light text-muted-foreground/40 lowercase">fashion</span> <br />
                  BEYOND <br />
                  <span className="text-primary">THE FEED.</span>
                </h1>
              </motion.div>

              <motion.p 
                variants={itemVariants}
                className="text-xl md:text-2xl font-light text-muted-foreground leading-relaxed max-w-xl"
              >
                Yoloo! transforms fashion discovery into a curated visual experience — helping you explore emerging brands, mood-based styles, and modern fashion culture beyond traditional marketplaces.
              </motion.p>

              {/* Enhanced App Store Buttons */}
              <motion.div 
                variants={itemVariants}
                className="flex flex-col sm:flex-row items-center gap-6 p-6 md:p-8 rounded-2xl bg-card/40 backdrop-blur-xl border border-white/5 shadow-2xl max-w-max"
              >
                <Link href="/download" target="_blank" rel="noopener noreferrer" className="group">
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="transition-all">
                    {mounted && <GooglePlayButton darkMode={resolvedTheme === 'dark'} className="h-14 w-auto border border-white/10 rounded-xl" />}
                  </motion.div>
                </Link>
                <Link href="/download" target="_blank" rel="noopener noreferrer" className="group">
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="transition-all">
                    {mounted && <AppStoreButton darkMode={resolvedTheme === 'dark'} className="h-14 w-auto border border-white/10 rounded-xl" />}
                  </motion.div>
                </Link>
              </motion.div>

              {/* Instagram Meta */}
              <motion.div variants={itemVariants} className="flex items-center gap-6 pt-4">
                <Link 
                  href="https://www.instagram.com/yoloo_lifestyle" 
                  target="_blank" 
                  className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-all group"
                >
                  <div className="p-3 rounded-full border border-border group-hover:border-primary transition-colors">
                    <Instagram size={20} />
                  </div>
                  <div className="space-y-0.5">
                    <p className="text-[10px] font-bold uppercase tracking-widest">Follow the Journey</p>
                    <p className="text-sm font-medium">@yoloo_lifestyle</p>
                  </div>
                </Link>
              </motion.div>
            </motion.div>

            {/* Right: Immersive App Showcase */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, x: 40 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
              className="lg:col-span-5 relative"
            >
              <motion.div
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="relative z-10"
              >
                <div className="absolute inset-0 bg-primary/20 blur-[120px] rounded-full scale-75 -z-10 animate-pulse" />
                <Image
                  src="/app_download.png"
                  alt="Yoloo! App Preview"
                  width={600}
                  height={1200}
                  className="w-full max-w-md mx-auto drop-shadow-[0_35px_60px_rgba(0,0,0,0.3)] transition-transform duration-700 hover:scale-105"
                  priority
                />
              </motion.div>
              
              {/* Decorative Text */}
              <div className="absolute -bottom-20 -right-10 hidden xl:block text-[15vw] font-black text-foreground/5 pointer-events-none select-none">
                APP
              </div>
            </motion.div>
          </div>

          {/* Footer Statement */}
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="mt-40 pt-20 border-t border-border/50 text-center space-y-8"
          >
            <p className="text-[10px] font-bold uppercase tracking-[0.8em] text-muted-foreground/40">The Future of Discovery</p>
            <h2 className="text-3xl md:text-5xl lg:text-7xl font-bold tracking-tighter uppercase leading-tight max-w-5xl mx-auto">
              When style needs you. <br />
              When you need style. <br />
              <span className="italic font-serif font-light text-primary">Yoloo!</span>
            </h2>
            
            <motion.div 
              whileInView={{ width: "100px" }}
              initial={{ width: "0px" }}
              className="h-1 bg-primary mx-auto rounded-full"
            />
          </motion.div>
        </div>
      </div>
    </PageTransitionWrapper>
  );
}
