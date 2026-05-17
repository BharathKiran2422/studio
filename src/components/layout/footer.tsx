'use client';

import { Instagram, Linkedin, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { Logo } from './logo';
import { VisitorCounter } from '../visitor-counter';
import { ThemeToggle } from '../theme-toggle';

export function Footer() {
  const [currentYear, setCurrentYear] = useState('');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear().toString());
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <footer className="bg-background w-full relative overflow-hidden pt-40 pb-12 border-t border-white/5">
      {/* Cinematic Background Logo */}
      <div className="absolute top-0 left-0 right-0 flex justify-center pointer-events-none opacity-[0.03] dark:opacity-[0.06] -translate-y-20">
        <Logo className="w-[140%] h-[500px] md:h-[800px] grayscale" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 mb-40">
          {/* Brand Vision */}
          <div className="lg:col-span-5 space-y-10">
            <Logo className="h-10 w-28" />
            <div className="space-y-6">
              <h3 className="text-3xl md:text-5xl font-bold tracking-tighter leading-tight max-w-md uppercase">
                The Future of <br /> Fashion Discovery.
              </h3>
              <p className="text-sm text-muted-foreground font-medium leading-relaxed max-w-md uppercase tracking-widest opacity-60">
                Explore curated styles, emerging brands, and personalized fashion discovery experiences through Yoloo!. We simplify exploration by connecting modern style culture across one intelligent platform.
              </p>
            </div>
            <div className="flex gap-8 items-center">
              <Link href="https://www.instagram.com/yoloo_lifestyle" className="text-foreground/40 hover:text-primary transition-colors"><Instagram size={20}/></Link>
              <Link href="https://www.linkedin.com/company/yoloo-lifestyle" className="text-foreground/40 hover:text-primary transition-colors"><Linkedin size={20}/></Link>
            </div>
          </div>

          {/* Navigtion Clusters */}
          <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-16">
            <div className="space-y-8">
              <h4 className="text-[10px] font-bold uppercase tracking-[0.5em] text-primary">Discover</h4>
              <ul className="flex flex-col gap-5 text-xs font-bold uppercase tracking-widest">
                <li><Link href="/men" className="hover:text-primary transition-all">Men</Link></li>
                <li><Link href="/women" className="hover:text-primary transition-all">Women</Link></li>
                <li><Link href="/sneakers" className="hover:text-primary transition-all">Sneakers</Link></li>
                <li><Link href="/accessories" className="hover:text-primary transition-all">Accessories</Link></li>
                <li><Link href="/ai-discovery" className="hover:text-primary transition-all text-primary">AI Discovery</Link></li>
              </ul>
            </div>

            <div className="space-y-8">
              <h4 className="text-[10px] font-bold uppercase tracking-[0.5em] text-primary">Style Worlds</h4>
              <ul className="flex flex-col gap-5 text-xs font-bold uppercase tracking-widest">
                <li><Link href="/about" className="hover:text-primary">Our Story</Link></li>
                <li><Link href="/how-it-works" className="hover:text-primary">How it Works</Link></li>
                <li><Link href="/style-journey" className="hover:text-primary">Style Journey</Link></li>
                <li><Link href="/download" className="hover:text-primary flex items-center gap-2">App Store <ArrowUpRight size={10}/></Link></li>
                <li><ThemeToggle /></li>
              </ul>
            </div>

            <div className="space-y-8 col-span-2 md:col-span-1">
              <h4 className="text-[10px] font-bold uppercase tracking-[0.5em] text-primary">Policies</h4>
              <ul className="flex flex-col gap-5 text-xs font-bold uppercase tracking-widest text-muted-foreground/60">
                <li><Link href="/privacy-policy" className="hover:text-primary">Privacy Policy</Link></li>
                <li><Link href="/terms" className="hover:text-primary">Terms & Conditions</Link></li>
                <li><Link href="/shipping" className="hover:text-primary">Shipping Info</Link></li>
                <li><Link href="/return-and-exchange-policy" className="hover:text-primary">Returns Policy</Link></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Metadata Strip */}
        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="flex flex-col md:flex-row items-center gap-10 text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground/40">
            <p>&copy; {currentYear} Yoloo Fashion Network.</p>
            <p className="hidden md:block">Made with ❤️ in India</p>
            <div className="flex items-center gap-3">
                <span className="relative flex h-1.5 w-1.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-green-500"></span>
                </span>
                <span className="text-[9px]">Intelligent Discovery active</span>
            </div>
          </div>
          
          <div className="flex items-center gap-12 scale-90 opacity-60 grayscale hover:grayscale-0 transition-all duration-700">
            <VisitorCounter />
          </div>
        </div>
      </div>
    </footer>
  );
}