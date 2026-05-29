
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
import { cn } from '@/lib/utils';

/* ─────────────────────────────────────────────────────────────
   Floating Background Motion
───────────────────────────────────────────────────────────── */
const FloatItem = ({
  children,
  duration,
  delay,
  x,
  y,
}: {
  children: React.ReactNode;
  duration: number;
  delay: number;
  x: string;
  y: string;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{
      opacity: [0.08, 0.16, 0.08],
      y: [0, -14, 0],
      rotate: [0, 5, -5, 0],
    }}
    transition={{
      duration,
      repeat: Infinity,
      delay,
      ease: 'easeInOut',
    }}
    className="absolute pointer-events-none"
    style={{ left: x, top: y }}
  >
    {children}
  </motion.div>
);

/* ─────────────────────────────────────────────────────────────
   Main Page
───────────────────────────────────────────────────────────── */
export default function ComingSoonPage() {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = mounted && resolvedTheme === 'dark';
  const premiumEase = [0.22, 1, 0.36, 1];

  if (!mounted) return null;

  return (
    <PageTransitionWrapper className="flex-1">
      <style>{`
        @keyframes glowPulse {
          0%,100% { opacity: .45; transform: scale(1); }
          50% { opacity: .8; transform: scale(1.08); }
        }
        .glow-1 { animation: glowPulse 7s ease-in-out infinite; }
        .glow-2 { animation: glowPulse 9s ease-in-out infinite; }
      `}</style>

      <div
        className="relative h-screen max-h-screen min-h-screen overflow-hidden flex items-center justify-center px-4 sm:px-6 lg:px-10"
        style={{
          background: isDark
            ? `radial-gradient(circle at top left, rgba(77,70,229,.12), transparent 40%),
               radial-gradient(circle at bottom right, rgba(99,102,241,.08), transparent 40%),
               linear-gradient(to bottom, hsl(var(--background)), hsl(var(--card)))`
            : `radial-gradient(circle at top left, rgba(99,102,241,.06), transparent 40%),
               radial-gradient(circle at bottom right, rgba(99,102,241,.04), transparent 40%),
               linear-gradient(to bottom, #ffffff, #f9f9ff)`,
        }}
      >
        {/* Ambient Blur Lights */}
        <div className="absolute inset-0 overflow-hidden z-0">
          <div
            className="absolute top-[-5%] left-[-5%] w-[500px] h-[500px] rounded-full blur-[120px] glow-1"
            style={{ background: 'radial-gradient(circle, rgba(99,102,241,.18), transparent 70%)' }}
          />
          <div
            className="absolute bottom-[-5%] right-[-5%] w-[450px] h-[450px] rounded-full blur-[120px] glow-2"
            style={{ background: 'radial-gradient(circle, rgba(99,102,241,.14), transparent 70%)' }}
          />
        </div>

        {/* Floating Fashion Icons */}
        <div className="absolute inset-0 overflow-hidden z-0">
          <FloatItem duration={10} delay={0} x="5%" y="15%"><Shirt className="w-8 h-8 text-foreground/5" /></FloatItem>
          <FloatItem duration={12} delay={1} x="85%" y="12%"><ShoppingBag className="w-9 h-9 text-foreground/5" /></FloatItem>
          <FloatItem duration={14} delay={2} x="75%" y="75%"><Watch className="w-9 h-9 text-foreground/5" /></FloatItem>
          <FloatItem duration={15} delay={1.5} x="15%" y="80%"><Package className="w-9 h-9 text-foreground/5" /></FloatItem>
          <FloatItem duration={13} delay={0.5} x="45%" y="10%"><Clock className="w-8 h-8 text-foreground/5" /></FloatItem>
          <FloatItem duration={11} delay={2} x="92%" y="45%"><Gem className="w-8 h-8 text-foreground/5" /></FloatItem>
          <FloatItem duration={12} delay={1} x="8%" y="55%"><Glasses className="w-8 h-8 text-foreground/5" /></FloatItem>
          <FloatItem duration={10} delay={1.2} x="50%" y="85%"><Crown className="w-8 h-8 text-foreground/5" /></FloatItem>
        </div>

        {/* Main Container */}
        <div className="relative z-10 w-full max-w-7xl grid lg:grid-cols-2 items-center gap-6 lg:gap-4 h-full">
          {/* LEFT SIDE - CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, ease: premiumEase }}
            className="flex flex-col items-center lg:items-start text-center lg:text-left py-4"
          >
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8, ease: premiumEase }}
              className="flex items-center gap-2 text-primary uppercase tracking-[0.4em] text-[10px] sm:text-[11px] font-bold"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Fashion Discovery App
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 1, ease: premiumEase }}
              className="mt-4 leading-[0.88] font-black text-4xl sm:text-5xl md:text-7xl xl:text-8xl tracking-[-0.04em] uppercase"
            >
              DISCOVER <br /> FASHION <br />
              <span className="italic font-light text-muted-foreground/60">LIKE NEVER BEFORE.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 1, ease: premiumEase }}
              className="mt-6 max-w-lg text-sm sm:text-base text-muted-foreground leading-relaxed font-medium opacity-80"
            >
              Yoloo! transforms fashion discovery into a curated visual experience — 
              helping you explore emerging brands, mood-based styles, and 
              modern fashion culture.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 1, ease: premiumEase }}
              className="mt-8 flex flex-col sm:flex-row gap-4 items-center"
            >
              <div className="flex flex-row gap-3 flex-wrap justify-center lg:justify-start">
                <Link href="/download">
                  <motion.div whileHover={{ scale: 1.04, y: -2 }} whileTap={{ scale: 0.98 }}>
                    <GooglePlayButton darkMode={isDark} className="h-11 sm:h-12 border rounded-xl shadow-xl" />
                  </motion.div>
                </Link>
                <Link href="/download">
                  <motion.div whileHover={{ scale: 1.04, y: -2 }} whileTap={{ scale: 0.98 }}>
                    <AppStoreButton darkMode={isDark} className="h-11 sm:h-12 border rounded-xl shadow-xl" />
                  </motion.div>
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 1, ease: premiumEase }}
              className="flex items-center gap-3 mt-8"
            >
              <Link href="https://www.instagram.com/yoloo_lifestyle" target="_blank" className="text-muted-foreground/60 hover:text-primary p-2 bg-foreground/5 rounded-full">
                <Instagram className="w-5 h-5" />
              </Link>
              <div className="flex flex-col items-start text-left">
                <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Connect With Us</span>
                <span className="text-xs font-bold tracking-tight">@yoloo_lifestyle</span>
              </div>
            </motion.div>
          </motion.div>

          {/* RIGHT SIDE - VISUALS */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.4, ease: premiumEase }}
            className="relative flex justify-center items-center h-full"
          >
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <motion.div
                animate={{ rotate: [0, 2, -2, 0] }}
                transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                className="absolute w-[80%] h-[70%] rounded-[4rem] backdrop-blur-3xl border shadow-2xl"
                style={{
                  background: isDark ? 'rgba(255,255,255,.01)' : 'rgba(255,255,255,.3)',
                  borderColor: isDark ? 'rgba(255,255,255,.04)' : 'rgba(0,0,0,.04)',
                }}
              />
              <div className="absolute w-[60%] h-[60%] rounded-full blur-[80px] opacity-40" style={{ background: 'radial-gradient(circle, hsl(var(--primary)), transparent 70%)' }} />
            </div>

            <motion.div animate={{ y: [0, -15, 0], rotate: [0, 1.2, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} className="relative z-10 w-full flex justify-center h-full items-center">
              <div className="absolute inset-0 rounded-full blur-[100px] scale-75 pointer-events-none opacity-20 bg-primary/30" />
              <div className="relative w-full max-w-[280px] sm:max-w-[420px] lg:max-w-[620px] xl:max-w-[760px] aspect-square flex items-center justify-center bg-muted/5 animate-pulse rounded-full">
                <Image 
                  src="/app_download.png" 
                  alt="Yoloo Discovery App" 
                  width={1200} 
                  height={1200} 
                  priority 
                  loading="eager"
                  sizes="(max-width: 768px) 280px, (max-width: 1024px) 420px, 620px"
                  className="relative w-full h-full object-contain drop-shadow-[0_35px_60px_rgba(0,0,0,0.3)] opacity-0 transition-opacity duration-700"
                  onLoad={(e) => {
                    e.currentTarget.classList.remove('opacity-0');
                    e.currentTarget.parentElement?.classList.remove('animate-pulse', 'bg-muted/5');
                  }}
                />
              </div>
            </motion.div>

            <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }} className="hidden md:flex absolute top-[18%] left-[0%] z-20">
              <div className="px-5 py-4 rounded-2xl border bg-background/80 backdrop-blur-2xl shadow-2xl border-white/10">
                <p className="text-[10px] uppercase tracking-[0.3em] text-primary font-bold">CURATED STYLE</p>
                <p className="mt-1 text-sm font-bold tracking-tight">Emerging Indian Brands</p>
              </div>
            </motion.div>

            <motion.div animate={{ y: [0, 12, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} className="hidden md:flex absolute bottom-[15%] right-[2%] z-20">
              <div className="px-5 py-4 rounded-2xl border bg-background/80 backdrop-blur-2xl shadow-2xl border-white/10">
                <p className="text-[10px] uppercase tracking-[0.3em] text-primary font-bold">DISCOVERY FEED</p>
                <p className="mt-1 text-sm font-bold tracking-tight">Fashion Beyond Algorithms</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </PageTransitionWrapper>
  );
}
