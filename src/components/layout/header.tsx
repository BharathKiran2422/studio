
"use client";

import Link from 'next/link';
import { Logo } from './logo';
import { Menu, X, Search, Heart } from 'lucide-react';
import { ThemeToggle } from '../theme-toggle';
import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';
import { AnnouncementBar } from './announcement-bar';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { href: '/men', label: 'Men' },
    { href: '/women', label: 'Women' },
    { href: '/sneakers', label: 'Sneakers' },
    { href: '/accessories', label: 'Accessories' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-[60]">
      <AnnouncementBar />
      
      <div className={cn(
        "w-full transition-all duration-500",
        isScrolled 
          ? "bg-background/80 backdrop-blur-xl border-b border-border/50 py-3 md:py-3" 
          : "bg-transparent py-4 md:py-6"
      )}>
        <div className="container mx-auto px-6 flex items-center justify-between relative">
          {/* Left: Nav Links (Desktop) */}
          <nav className="hidden md:flex items-center gap-8 text-[10px] font-bold uppercase tracking-[0.4em] text-foreground/60">
            {links.map(link => (
              <Link key={link.href} href={link.href} className="hover:text-primary transition-colors">
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Center: Logo */}
          <div className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2">
            <Link href="/home">
              <Logo className="h-8 w-20 sm:h-10 sm:w-24 md:h-12 md:w-32 hover:scale-105 transition-transform" />
            </Link>
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-2 sm:gap-6 ml-auto">
            <div className="hidden md:flex items-center gap-6">
              <Link href="/feed" className="text-foreground/40 hover:text-primary transition-colors" title="Search Feed">
                <Search size={16} />
              </Link>
              <Link href="/feed" className="text-foreground/40 hover:text-primary transition-colors" title="My Journey">
                <Heart size={16} />
              </Link>
              <ThemeToggle />
            </div>
            <div className="flex md:hidden items-center gap-2">
               <Link href="/feed" className="text-foreground/40 p-2">
                  <Search size={18} />
               </Link>
               <button 
                  className="text-foreground p-2"
                  onClick={() => setIsMenuOpen(true)}
                >
                  <Menu size={20} />
                </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed inset-0 z-[100] bg-background flex flex-col p-6 md:p-8"
          >
            <div className="flex justify-between items-center mb-12 md:mb-20">
              <Logo className="h-6 w-20 md:h-8 md:w-24" />
              <button 
                onClick={() => setIsMenuOpen(false)}
                className="p-2 text-foreground/40 hover:text-foreground transition-colors"
              >
                <X size={28} />
              </button>
            </div>
            
            <nav className="flex flex-col gap-6 md:gap-8">
              {['Home', 'Men', 'Women', 'Sneakers', 'Accessories', 'Feed'].map((item) => (
                <Link 
                  key={item} 
                  href={item === 'Home' ? '/home' : `/${item.toLowerCase()}`}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-3xl sm:text-4xl font-bold tracking-tighter uppercase hover:text-primary transition-colors"
                >
                  {item}
                </Link>
              ))}
            </nav>

            <div className="mt-auto pt-8 border-t flex flex-col gap-6">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Appearance</span>
                <ThemeToggle />
              </div>
              <Link href="/download" className="text-center bg-primary text-primary-foreground py-4 text-[10px] font-bold uppercase tracking-widest">
                Download Discovery App
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
