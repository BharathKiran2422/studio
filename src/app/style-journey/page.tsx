'use client';

import { motion } from 'framer-motion';
import { PageTransitionWrapper } from '@/components/page-transition-wrapper';
import { Compass, Sparkles, Map, Mountain } from 'lucide-react';
import Link from 'next/link';

const journeyNodes = [
  { icon: Compass, title: "Inspiration", desc: "Start with an aesthetic or a life moment. Discover visual stories that define modern fashion culture." },
  { icon: Sparkles, title: "Intelligent Matching", desc: "Our platform interprets your intent, connecting your mood with brands that speak your style language." },
  { icon: Map, title: "Personalized Exploration", desc: "Your feed evolves with your journey, showcasing emerging labels and curated hidden gems." },
  { icon: Mountain, title: "Discovery Peak", desc: "Confident, inspired, and connected to the brands that matter to your unique fashion identity." },
];

export default function StyleJourneyPage() {
  return (
    <PageTransitionWrapper>
      <div className="bg-background min-h-screen">
        <div className="container mx-auto px-6 py-40">
            <div className="max-w-4xl mb-40 space-y-8">
                <motion.h1 
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-6xl md:text-9xl font-bold tracking-tighter uppercase leading-[0.85]"
                >
                    YOUR STYLE <br />
                    JOURNEY <br />
                    <span className="text-primary italic font-serif font-light">STARTS HERE.</span>
                </motion.h1>
                <p className="text-2xl md:text-3xl font-light text-muted-foreground max-w-2xl leading-relaxed">
                    From discovery to inspiration, Yoloo! helps users explore fashion that evolves with their interests, moods, and personal style identity.
                </p>
            </div>

            <div className="relative border-l-2 border-primary/20 ml-6 pl-12 space-y-40">
                {journeyNodes.map((node, idx) => (
                    <motion.div 
                        key={node.title}
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="relative"
                    >
                        <div className="absolute -left-[61px] top-0 p-3 bg-background border-2 border-primary rounded-full">
                            <node.icon size={20} className="text-primary" />
                        </div>
                        <div className="space-y-4 max-w-2xl">
                            <h3 className="text-4xl font-bold tracking-tighter uppercase">{node.title}</h3>
                            <p className="text-xl text-muted-foreground font-light leading-relaxed">
                                {node.desc}
                            </p>
                        </div>
                    </motion.div>
                ))}
            </div>

            <div className="mt-60 text-center py-40 border-t">
                <p className="text-[10px] font-bold uppercase tracking-[0.5em] text-primary mb-8">Evolution of discovery</p>
                <h2 className="text-5xl md:text-8xl font-bold tracking-tighter uppercase mb-12">Fashion discovery <br/> meets intelligence.</h2>
                <Link href="/download">
                    <button className="bg-foreground text-background px-16 py-6 rounded-none text-xs font-bold tracking-[0.4em] uppercase hover:invert transition-all duration-700">
                        ACCESS THE APP
                    </button>
                </Link>
            </div>
        </div>
      </div>
    </PageTransitionWrapper>
  );
}
