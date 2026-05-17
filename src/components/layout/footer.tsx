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
    <footer className="bg-background w-full relative overflow-hidden pt-32 pb-16 border-t">
      {/* Background Text Effect */}
      <div className="absolute top-0 left-0 right-0 flex justify-center pointer-events-none opacity-[0.02] dark:opacity-[0.04]">
        <Logo className="w-[120%] h-[400px] md:h-[600px] grayscale" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-32">
          {/* Brand Info */}
          <div className="lg:col-span-4 space-y-8">
            <Logo className="h-12 w-32" />
            <p className="text-lg text-muted-foreground font-light leading-relaxed max-w-sm">
              Discover fashion smarter, faster, and more personally. Your intelligent gateway to India's most loved emerging brands.
            </p>
            <div className="flex gap-6">
              <Link href="https://www.instagram.com/yoloo_lifestyle" className="hover:text-primary transition-colors"><Instagram /></Link>
              <Link href="https://www.linkedin.com/company/yoloo-lifestyle" className="hover:text-primary transition-colors"><Linkedin /></Link>
            </div>
          </div>

          {/* Links */}
          <div className="lg:col-span-8 grid grid-cols-2 md:grid-cols-3 gap-12">
            <div className="space-y-6">
              <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground/60">Discovery</h3>
              <ul className="flex flex-col gap-4 text-sm font-medium">
                <li><Link href="/men" className="hover:text-primary transition-all flex items-center gap-1 group">Men <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" /></Link></li>
                <li><Link href="/women" className="hover:text-primary transition-all flex items-center gap-1 group">Women <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" /></Link></li>
                <li><Link href="/sneakers" className="hover:text-primary transition-all flex items-center gap-1 group">Sneakers <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" /></Link></li>
                <li><Link href="/accessories" className="hover:text-primary transition-all flex items-center gap-1 group">Accessories <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" /></Link></li>
              </ul>
            </div>

            <div className="space-y-6">
              <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground/60">Platform</h3>
              <ul className="flex flex-col gap-4 text-sm font-medium">
                <li><Link href="/about" className="hover:text-primary">Our Story</Link></li>
                <li><Link href="/loyalty-and-rewards" className="hover:text-primary">Yoloo! Rewards</Link></li>
                <li><Link href="/download" className="hover:text-primary">Download App</Link></li>
                <li><ThemeToggle /></li>
              </ul>
            </div>

            <div className="space-y-6 col-span-2 md:col-span-1">
              <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground/60">Policies</h3>
              <ul className="flex flex-col gap-4 text-sm font-medium">
                <li><Link href="/privacy-policy" className="hover:text-primary">Privacy Policy</Link></li>
                <li><Link href="/terms" className="hover:text-primary">Terms of Service</Link></li>
                <li><Link href="/shipping" className="hover:text-primary">Shipping Policy</Link></li>
                <li><Link href="/return-and-exchange-policy" className="hover:text-primary">Returns</Link></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t flex flex-col md:flex-row justify-between items-center gap-8 text-[11px] font-bold uppercase tracking-widest text-muted-foreground/50">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <p>&copy; {currentYear} Yoloo Fashion Network. All rights reserved.</p>
            <p className="flex items-center gap-2">Made with ❤️ in India</p>
          </div>
          
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2 bg-accent/20 px-4 py-2 rounded-full border">
                <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                </span>
                <span>Active Discovery Service</span>
            </div>
            <div className="scale-75 origin-right">
                <VisitorCounter />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}