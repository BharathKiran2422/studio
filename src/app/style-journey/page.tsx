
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
        <div className="container mx-auto px-6 py-24 md:py-40">
            <div className="max-w-4xl mb-24 md:mb-40 space-y-6 md:space-y-8">
                <motion.h1 
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-4xl sm:text-6xl md:text-9xl font-bold tracking-tighter uppercase leading-[1] md:leading-[0.85] break-words"
                >
                    YOUR STYLE <br />
                    JOURNEY <br />
                    <span className="text-primary italic font-serif font-light">STARTS HERE.</span>
                </motion.h1>
                <p className="text-lg md:text-3xl font-light text-muted-foreground max-w-2xl leading-relaxed">
                    From discovery to inspiration, Yoloo! helps users explore fashion that evolves with their interests, moods, and personal style identity.
                </p>
            </div>

            <div className="relative border-l-2 border-primary/20 ml-4 md:ml-6 pl-8 md:pl-12 space-y-24 md:space-y-40">
                {journeyNodes.map((node, idx) => (
                    <motion.div 
                        key={node.title}
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="relative"
                    >
                        <div className="absolute -left-[45px] md:-left-[61px] top-0 p-2 md:p-3 bg-background border-2 border-primary rounded-full">
                            <node.icon size={18} className="text-primary md:size-[20px]" />
                        </div>
                        <div className="space-y-3 md:space-y-4 max-w-2xl">
                            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tighter uppercase">{node.title}</h3>
                            <p className="text-base md:text-xl text-muted-foreground font-light leading-relaxed">
                                {node.desc}
                            </p>
                        </div>
                    </motion.div>
                ))}
            </div>

            <div className="mt-32 md:mt-60 text-center py-24 md:py-40 border-t">
                <p className="text-[9px] md:text-[10px] font-bold uppercase tracking-[0.5em] text-primary mb-6 md:mb-8">Evolution of discovery</p>
                <h2 className="text-3xl sm:text-5xl md:text-8xl font-bold tracking-tighter uppercase mb-10 md:mb-12 leading-tight">Fashion discovery <br className="hidden md:block" /> meets intelligence.</h2>
                <Link href="/download" className="inline-block w-full sm:w-auto">
                    <button className="w-full sm:w-auto bg-foreground text-background px-12 md:px-16 py-5 md:py-6 rounded-none text-[10px] md:text-xs font-bold tracking-[0.4em] uppercase hover:invert transition-all duration-700">
                        ACCESS THE APP
                    </button>
                </Link>
            </div>
        </div>
      </div>
    </PageTransitionWrapper>
  );
}
