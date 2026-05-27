'use client';

import { motion } from 'framer-motion';
import { PageTransitionWrapper } from '@/components/page-transition-wrapper';
import { Search, Sparkles, Compass, ExternalLink, CheckCircle } from 'lucide-react';
import Link from 'next/link';

const steps = [
  { 
    icon: Search, 
    title: "1. EXPLORE", 
    desc: "Dive into curated fashion moods, aesthetic universes, and intelligent style feeds tailored to your vibe." 
  },
  { 
    icon: Sparkles, 
    title: "2. DISCOVER", 
    desc: "Uncover curated products and hidden gems from India's most loved fashion brands, all in one platform." 
  },
  { 
    icon: Compass, 
    title: "3. RECOMMEND", 
    desc: "Receive personalized discovery suggestions powered by intelligent fashion understanding and your interests." 
  },
  { 
    icon: ExternalLink, 
    title: "4. VISIT BRAND", 
    desc: "Once you find your look, continue directly to the respective brand's official website for the final experience." 
  },
  { 
    icon: CheckCircle, 
    title: "5. PURCHASE", 
    desc: "Complete your purchase securely on the brand's site, knowing you've discovered the best in modern fashion." 
  },
];

export default function HowItWorksPage() {
  return (
    <PageTransitionWrapper>
      <div className="bg-background min-h-screen">
        <div className="container mx-auto px-6 py-40">
            <div className="max-w-4xl mb-32 space-y-6">
                <motion.h1 
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-6xl md:text-9xl font-bold tracking-tighter uppercase leading-[0.85]"
                >
                    A SMARTER WAY <br />
                    TO DISCOVER <br />
                    <span className="text-primary italic font-serif font-light">FASHION.</span>
                </motion.h1>
                <p className="text-xl md:text-2xl font-light text-muted-foreground max-w-2xl leading-relaxed">
                    Yoloo! simplifies multi-brand fashion discovery by creating one seamless, immersive exploration experience.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-y-20">
                {steps.map((step, idx) => (
                    <motion.div 
                        key={step.title}
                        initial={{ opacity: 0, x: idx % 2 === 0 ? -30 : 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className={`col-span-12 md:col-span-8 flex flex-col md:flex-row gap-8 items-start ${idx % 2 !== 0 ? 'md:ml-auto' : ''}`}
                    >
                        <div className="p-6 bg-card border rounded-full shrink-0">
                            <step.icon size={32} className="text-primary" />
                        </div>
                        <div className="space-y-4">
                            <h3 className="text-3xl md:text-5xl font-bold tracking-tighter uppercase">{step.title}</h3>
                            <p className="text-lg md:text-xl font-light text-muted-foreground leading-relaxed max-w-xl">
                                {step.desc}
                            </p>
                        </div>
                    </motion.div>
                ))}
            </div>

            <div className="mt-60 bg-card border p-12 md:p-24 text-center space-y-10">
                <h2 className="text-4xl md:text-7xl font-bold tracking-tighter uppercase">Ready to explore?</h2>
                <p className="text-xl text-muted-foreground uppercase tracking-widest font-bold opacity-40">Your Style Discovery Journey Starts Here</p>
                <Link href="/feed">
                    <button className="bg-primary text-primary-foreground px-16 py-6 font-bold text-xs uppercase tracking-[0.5em] hover:invert transition-all">
                        START DISCOVERY
                    </button>
                </Link>
            </div>
        </div>
      </div>
    </PageTransitionWrapper>
  );
}
