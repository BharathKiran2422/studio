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
      <div className="bg-black text-white selection:bg-white selection:text-black min-h-screen">
        {/* Tech-Editorial Hero */}
        <section className="relative h-screen flex flex-col items-center justify-center text-center px-4">
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="absolute inset-0 z-0 grayscale"
          >
             {heroImage && (
              <Image
                src={heroImage.imageUrl}
                alt="Sneaker Culture Hero"
                fill
                className="object-cover opacity-30"
                priority
              />
            )}
          </motion.div>
          
          <div className="z-10 space-y-6">
             <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-xs tracking-[0.8em] uppercase text-white/50"
            >
              Curated Footwear Culture
            </motion.p>
            <motion.h1 
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-[15vw] md:text-[10vw] font-black tracking-tighter leading-none uppercase"
            >
              KINETIC <br /> SILHOUETTES
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="text-lg md:text-2xl tracking-[0.2em] font-light max-w-2xl mx-auto uppercase"
            >
              Discover Trending Sneakers Across Brands
            </motion.p>
          </div>
        </section>

        {/* Infinite Scroll Band */}
        <section className="py-12 bg-white/5 border-y border-white/10">
          <EditorialMarquee imageIds={campaignImages} speed={30} direction="left" />
        </section>

        {/* Content Intro */}
        <section className="py-32 container mx-auto px-4 text-center">
            <p className="text-2xl md:text-4xl font-light text-white/80 max-w-5xl mx-auto leading-relaxed uppercase tracking-tight">
                Explore trending sneakers, everyday classics, and statement silhouettes from curated sneaker brands and fashion-forward collections.
            </p>
        </section>

        {/* Grid Break Section */}
        <section className="container mx-auto px-4 py-32">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-24 items-end">
             <div className="space-y-12">
                <div className="relative aspect-square w-full grayscale hover:grayscale-0 transition-all duration-1000 border border-white/10">
                   {getImage('sneakers-10') && (
                     <Image
                        src={getImage('sneakers-10')!.imageUrl}
                        alt="Sneaker Close-up"
                        fill
                        className="object-cover"
                     />
                   )}
                </div>
                <div className="max-w-md space-y-8">
                   <h2 className="text-4xl md:text-6xl font-bold tracking-tighter leading-none uppercase">STREET <br/>CULTURE.</h2>
                   <p className="text-white/60 leading-relaxed text-xl font-light">
                      Discover sneakers beyond the algorithm. Our curation features performance silos and technical sneakers that bridge the gap between high-street and modern movement.
                   </p>
                   <div className="flex flex-wrap gap-4 text-[10px] font-bold tracking-widest uppercase text-white/40">
                       <span className="border px-4 py-1">Everyday Rotation</span>
                       <span className="border px-4 py-1">Trending Drops</span>
                       <span className="border px-4 py-1">Performance</span>
                   </div>
                </div>
             </div>
             
             <div className="relative aspect-[3/4] w-full hidden md:block border border-white/10 p-2">
                 {getImage('sneakers-13') && (
                     <Image
                        src={getImage('sneakers-13')!.imageUrl}
                        alt="Sneaker Visual"
                        fill
                        className="object-cover opacity-80"
                     />
                   )}
             </div>
          </div>
        </section>

        {/* Velocity Band */}
        <section className="py-20 bg-white">
          <EditorialMarquee imageIds={['sneakers-14', 'sneakers-15', 'sneakers-16', 'sneakers-17', 'sneakers-18']} speed={20} direction="right" />
        </section>

        {/* CTA */}
        <section className="py-60 text-center">
           <h2 className="text-4xl md:text-7xl font-bold tracking-tighter mb-12 uppercase leading-none">EXPLORE THE FUTURE <br /> OF FOOTWEAR.</h2>
           <Link href="/download">
              <button className="bg-white text-black px-16 py-6 font-bold hover:bg-white/90 transition-all uppercase tracking-[0.4em] text-xs">
                 SECURE YOUR SILHOUETTE
              </button>
           </Link>
        </section>
      </div>
    </PageTransitionWrapper>
  );
}
