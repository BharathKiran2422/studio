'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { PageTransitionWrapper } from '@/components/page-transition-wrapper';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { EditorialMarquee } from '@/components/editorial-marquee';

export default function SneakersPage() {
  const getImage = (id: string) => PlaceHolderImages.find(img => img.id === id);

  const heroImage = getImage('sneakers-1');
  const campaignImages = ['sneakers-2', 'sneakers-3', 'sneakers-4', 'sneakers-5', 'sneakers-6', 'sneakers-7'];

  return (
    <PageTransitionWrapper>
      <div className="bg-background text-foreground selection:bg-primary/20 min-h-screen transition-colors duration-500">
        {/* Tech-Editorial Hero */}
        <section className="relative h-[85vh] flex flex-col items-center justify-center text-center px-4 overflow-hidden pt-20">
          <motion.div 
            initial={{ scale: 1.05, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="absolute inset-0 z-0"
          >
             {heroImage && (
              <Image
                src={heroImage.imageUrl}
                alt="Sneaker Culture Hero"
                fill
                className="object-cover grayscale opacity-60 dark:opacity-50 contrast-[1.15] brightness-[1.05]"
                priority
              />
            )}
            {/* Refined Cinematic Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-background/10 to-background" />
            <div className="absolute inset-0 bg-black/5 dark:bg-black/20" />
          </motion.div>
          
          <div className="z-10 space-y-6 max-w-6xl mx-auto">
             <motion.p 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-[10px] tracking-[0.8em] uppercase text-primary font-bold"
            >
              Curated Footwear Culture
            </motion.p>
            <motion.h1 
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-[12vw] md:text-[9vw] font-bold tracking-tighter leading-none uppercase"
            >
              KINETIC <br /> 
              <span className="italic font-serif font-light text-muted-foreground/80">SILHOUETTES</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="text-sm md:text-lg tracking-[0.3em] font-light max-w-2xl mx-auto uppercase text-muted-foreground"
            >
              Discover Trending Sneakers Across Brands
            </motion.p>
          </div>
        </section>

        {/* Infinite Scroll Band */}
        <section className="py-12 bg-card/10 border-y border-border/50">
          <div className="container mx-auto px-6 mb-8 flex justify-between items-center">
             <span className="text-[10px] font-bold uppercase tracking-widest opacity-40">Velocity Edition</span>
             <span className="text-[10px] font-bold uppercase tracking-widest opacity-40">FW24 Collections</span>
          </div>
          <EditorialMarquee imageIds={campaignImages} speed={40} direction="left" />
        </section>

        {/* Content Intro */}
        <section className="py-32 container mx-auto px-6 text-center">
            <h2 className="text-3xl md:text-5xl font-light text-foreground max-w-5xl mx-auto leading-tight uppercase tracking-tight">
                Explore trending sneakers, everyday classics, and statement silhouettes from curated sneaker brands and fashion-forward collections.
            </h2>
        </section>

        {/* Grid Break Section */}
        <section className="container mx-auto px-6 py-40">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-24 items-center">
             <div className="space-y-12">
                <div className="relative aspect-square w-full grayscale hover:grayscale-0 transition-all duration-1000 border border-border/50 overflow-hidden bg-card">
                   {getImage('sneakers-10') && (
                     <Image
                        src={getImage('sneakers-10')!.imageUrl}
                        alt="Sneaker Close-up"
                        fill
                        className="object-cover transition-transform duration-1000 hover:scale-105"
                     />
                   )}
                </div>
                <div className="max-w-md space-y-8">
                   <h2 className="text-5xl md:text-7xl font-bold tracking-tighter leading-none uppercase">STREET <br/>CULTURE.</h2>
                   <p className="text-muted-foreground leading-relaxed text-xl font-light">
                      Discover sneakers beyond the algorithm. Our curation features performance silos and technical sneakers that bridge the gap between high-street and modern movement.
                   </p>
                   <div className="flex flex-wrap gap-4 text-[10px] font-bold tracking-widest uppercase text-primary">
                       <span className="border border-primary/20 px-4 py-2 hover:bg-primary/5 transition-colors">Everyday Rotation</span>
                       <span className="border border-primary/20 px-4 py-2 hover:bg-primary/5 transition-colors">Trending Drops</span>
                   </div>
                </div>
             </div>
             
             <div className="relative aspect-[3/4] w-full hidden md:block border border-border/50 p-3 bg-card/20">
                 {getImage('sneakers-13') && (
                     <Image
                        src={getImage('sneakers-13')!.imageUrl}
                        alt="Sneaker Visual"
                        fill
                        className="object-cover grayscale"
                     />
                   )}
                   <div className="absolute bottom-10 left-10 z-10">
                      <p className="text-[10px] font-bold uppercase tracking-[0.5em] text-foreground/40">Visual Reference 09</p>
                   </div>
             </div>
          </div>
        </section>

        {/* Velocity Band */}
        <section className="py-24 bg-foreground">
          <EditorialMarquee imageIds={['sneakers-14', 'sneakers-15', 'sneakers-16', 'sneakers-17', 'sneakers-18']} speed={25} direction="right" />
        </section>

        {/* CTA */}
        <section className="py-60 text-center container mx-auto px-6">
           <motion.div
             whileInView={{ opacity: 1, y: 0 }}
             initial={{ opacity: 0, y: 30 }}
             viewport={{ once: true }}
           >
              <h2 className="text-6xl md:text-9xl font-bold tracking-tighter mb-12 uppercase leading-none">EXPLORE THE FUTURE <br /> OF FOOTWEAR.</h2>
              <Link href="/download">
                  <button className="bg-foreground text-background px-16 py-6 font-bold hover:invert transition-all uppercase tracking-[0.4em] text-[10px]">
                    SECURE YOUR SILHOUETTE
                  </button>
              </Link>
              <p className="mt-12 text-[10px] font-bold uppercase tracking-[0.5em] text-muted-foreground/40">Yoloo! Sneaker Discovery Experience</p>
           </motion.div>
        </section>
      </div>
    </PageTransitionWrapper>
  );
}
