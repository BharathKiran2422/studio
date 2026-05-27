
'use client';

import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { PageTransitionWrapper } from '@/components/page-transition-wrapper';
import { motion } from 'framer-motion';

export default function AboutPage() {
    const aboutImage = PlaceHolderImages.find(img => img.id === 'about-image');

    return (
        <PageTransitionWrapper>
            <div className="bg-background min-h-screen">
                <div className="container mx-auto px-6 py-24 md:py-40">
                    <div className="grid lg:grid-cols-12 gap-12 md:gap-20 items-center">
                        <div className="lg:col-span-7 space-y-8 md:space-y-12">
                            <div className="space-y-6">
                                <motion.p 
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="text-primary font-bold uppercase tracking-[0.5em] text-[10px] md:text-xs"
                                >
                                    Platform Vision
                                </motion.p>
                                <motion.h1 
                                    initial={{ opacity: 0, x: -30 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    className="text-4xl sm:text-6xl md:text-9xl font-bold tracking-tighter uppercase leading-[0.9] md:leading-[0.85] break-words"
                                >
                                    THE FUTURE <br />
                                    OF FASHION <br />
                                    <span className="text-primary italic font-serif font-light">DISCOVERY.</span>
                                </motion.h1>
                            </div>

                            <motion.div 
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.5 }}
                                className="space-y-6 md:space-y-8"
                            >
                                <p className="text-xl md:text-3xl font-light text-muted-foreground leading-snug tracking-tight">
                                    Yoloo! is a modern fashion discovery platform built to simplify how people explore brands, styles, and fashion culture online.
                                </p>
                                <p className="text-base md:text-lg text-muted-foreground/80 leading-relaxed max-w-2xl">
                                    Instead of overwhelming users with repetitive feeds and crowded marketplaces, Yoloo! creates a curated experience where users can discover products from multiple fashion brands in one seamless journey. By combining intelligent recommendations and personalized exploration, we help users explore fashion that feels personal, modern, and inspiring.
                                </p>
                                <p className="text-base md:text-lg font-bold text-primary uppercase tracking-widest border-l-4 border-primary pl-6">
                                    Find it here. Buy directly from the brand.
                                </p>
                            </motion.div>
                            
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-8 md:gap-10 pt-8 md:pt-12 border-t border-border/50">
                                <div className="space-y-2">
                                    <h4 className="text-[8px] md:text-[10px] font-bold uppercase tracking-widest text-primary">Experience</h4>
                                    <p className="text-xs md:text-sm font-medium">Curated Discovery</p>
                                </div>
                                <div className="space-y-2">
                                    <h4 className="text-[8px] md:text-[10px] font-bold uppercase tracking-widest text-primary">Technology</h4>
                                    <p className="text-xs md:text-sm font-medium">AI-Powered Exploration</p>
                                </div>
                                <div className="space-y-2">
                                    <h4 className="text-[8px] md:text-[10px] font-bold uppercase tracking-widest text-primary">Curation</h4>
                                    <p className="text-xs md:text-sm font-medium">Emerging Brands</p>
                                </div>
                            </div>
                        </div>

                        <div className="lg:col-span-5 relative mt-12 md:mt-0">
                            {aboutImage && (
                                <div className="relative aspect-[3/4] w-full border-4 md:border-8 border-card shadow-2xl grayscale hover:grayscale-0 transition-all duration-1000 overflow-hidden">
                                    <Image
                                        src={aboutImage.imageUrl}
                                        alt="Yoloo! Vision"
                                        fill
                                        className="object-cover animate-slow-pan"
                                    />
                                </div>
                            )}
                            <div className="absolute -bottom-6 md:-bottom-10 -left-6 md:-left-10 bg-primary p-6 md:p-12 hidden sm:block">
                                <p className="text-primary-foreground text-2xl md:text-4xl font-black uppercase tracking-tighter leading-none">
                                    BEYOND <br /> TRADITIONAL <br /> SHOPPING.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="mt-32 md:mt-60 text-center space-y-6 md:space-y-8">
                        <h2 className="text-3xl sm:text-4xl md:text-7xl font-bold tracking-tighter uppercase leading-tight">Fashion discovery should feel <br className="hidden md:block" /> immersive, personal, and inspiring.</h2>
                        <div className="w-24 md:w-40 h-1 bg-primary mx-auto" />
                    </div>
                </div>
            </div>
        </PageTransitionWrapper>
    );
}
