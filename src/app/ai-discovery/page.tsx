'use client';

import { motion } from 'framer-motion';
import { PageTransitionWrapper } from '@/components/page-transition-wrapper';
import { Search, Sparkles, BrainCircuit, Eye, Target } from 'lucide-react';
import Link from 'next/link';

const showcaseSections = [
  { icon: Search, title: "Search Through Mood", desc: "Discover fashion the way you think — using emotional and aesthetic intent instead of static keywords." },
  { icon: BrainCircuit, title: "Intelligent style Suggestions", desc: "Experience discovery that adapts to your unique fashion language and evolving personal tastes." },
  { icon: Eye, title: "Fashion Intent Exploration", desc: "Explore styles based on specific life moments, from 'rooftop dinner fits' to 'clean streetwear' vibes." },
  { icon: Target, title: "Style Understanding", desc: "UI simulations that interpret high-fashion concepts into personalized discovery journeys." },
];

export default function AIDiscoveryPage() {
  return (
    <PageTransitionWrapper>
      <div className="bg-background min-h-screen">
        <div className="container mx-auto px-6 py-40">
            {/* Immersive Header */}
            <div className="editorial-grid items-end gap-y-12 mb-40">
                <div className="col-span-12 lg:col-span-8 space-y-8">
                    <div className="inline-flex items-center gap-3 bg-primary/10 text-primary px-5 py-2">
                        <Sparkles size={16} />
                        <span className="text-[10px] font-bold uppercase tracking-widest">UI Concept Showcase</span>
                    </div>
                    <motion.h1 
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="text-6xl md:text-9xl font-bold tracking-tighter uppercase leading-[0.85]"
                    >
                        DISCOVERY <br />
                        POWERED BY <br />
                        <span className="italic font-serif font-light text-muted-foreground">INTENT.</span>
                    </motion.h1>
                </div>
                <div className="col-span-12 lg:col-span-4">
                    <p className="text-xl md:text-2xl font-light text-muted-foreground leading-relaxed italic border-l-4 border-primary pl-8">
                        Yoloo! visually showcases how users can discover fashion through moods, aesthetics, and interests — creating a more personal and immersive experience.
                    </p>
                </div>
            </div>

            {/* Concept Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 mb-60">
                {showcaseSections.map((section, idx) => (
                    <motion.div 
                        key={section.title}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className="group space-y-6 p-10 bg-card border hover:border-primary transition-all duration-700"
                    >
                        <section.icon size={40} className="text-primary/40 group-hover:text-primary transition-colors" />
                        <h3 className="text-4xl font-bold tracking-tighter uppercase">{section.title}</h3>
                        <p className="text-lg text-muted-foreground leading-relaxed font-light">
                            {section.desc}
                        </p>
                    </motion.div>
                ))}
            </div>

            {/* AI Note Banner */}
            <div className="p-12 md:p-24 bg-primary text-primary-foreground text-center space-y-10 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('/grid-pattern.svg')] bg-repeat" />
                <h2 className="text-3xl md:text-5xl font-bold tracking-tight uppercase z-10 relative">Personalized Discovery That Evolves With You</h2>
                <p className="text-sm uppercase tracking-[0.4em] font-bold opacity-60 z-10 relative">Note: This page visually demonstrates conceptual app interactions only.</p>
                <Link href="/download" className="relative z-10 inline-block bg-background text-foreground px-12 py-5 font-bold uppercase tracking-widest text-[10px] hover:invert transition-all">
                    EXPERIENCE ON THE APP
                </Link>
            </div>
        </div>
      </div>
    </PageTransitionWrapper>
  );
}
