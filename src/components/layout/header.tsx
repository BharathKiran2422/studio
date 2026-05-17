"use client";

import Link from 'next/link';
import { Logo } from './logo';
import { Menu, X, Search, Heart } from 'lucide-react';
import { ThemeToggle } from '../theme-toggle';
import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { href: '/men', label: 'Men' },
    { href: '/women', label: 'Women' },
    { href: '/sneakers', label: 'Sneakers' },
    { href: '/accessories', label: 'Accessories' },
  ];

  return (
    <header className={cn(
      "fixed top-0 left-0 right-0 z-[60] transition-all duration-500",
      isScrolled ? "py-3 bg-background/80 backdrop-blur-xl border-b" : "py-6 bg-transparent"
    )}>
      <div className="container mx-auto px-6 flex items-center justify-between">
        {/* Left: Nav Links (Desktop) */}
        <nav className="hidden md:flex items-center gap-8 text-[10px] font-bold uppercase tracking-[0.3em] text-foreground/70">
          {links.map(link => (
            <Link key={link.href} href={link.href} className="hover:text-primary transition-colors">
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Center: Logo */}
        <div className="absolute left-1/2 -translate-x-1/2">
          <Link href="/home">
            <Logo className="h-10 w-24 md:h-12 md:w-32" />
          </Link>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-6">
          <div className="hidden md:flex items-center gap-6">
            <ThemeToggle />
            <Link href="/home" className="text-foreground/70 hover:text-primary"><Search size={20} /></Link>
            <Link href="/download" className="text-foreground/70 hover:text-primary"><Heart size={20} /></Link>
          </div>
          <button 
            className="md:hidden text-foreground"
            onClick={() => setIsMenuOpen(true)}
          >
            <Menu size={24} />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[70] bg-background flex flex-col p-8"
          >
            <div className="flex justify-between items-center mb-16">
              <Logo className="h-10 w-24" />
              <button onClick={() => setIsMenuOpen(false)}><X size={32} /></button>
            </div>
            
            <nav className="flex flex-col gap-8">
              {['Home', 'Men', 'Women', 'Sneakers', 'Accessories', 'About', 'Contact'].map((item) => (
                <Link 
                  key={item} 
                  href={item === 'Home' ? '/home' : `/${item.toLowerCase()}`}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-4xl font-bold tracking-tighter uppercase hover:text-primary transition-colors"
                >
                  {item}
                </Link>
              ))}
            </nav>

            <div className="mt-auto pt-12 border-t flex items-center justify-between">
              <ThemeToggle />
              <Link href="/download" className="text-sm font-bold uppercase tracking-widest">Get the App</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}