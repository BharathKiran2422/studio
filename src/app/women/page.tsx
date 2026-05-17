'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { PageTransitionWrapper } from '@/components/page-transition-wrapper';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { EditorialMarquee } from '@/components/editorial-marquee';

export default function WomenPage() {
  const getImage = (id: string) => PlaceHolderImages.find(img => img.id === id);

  const heroImage = getImage('women-11');
  const featureImage1 = getImage('women-3');
  const featureImage2 = getImage('women-1');
  const campaignImages = ['women-2', 'women-4', 'women-5', 'women-6', 'women-7', 'women-8'];

  return (
    <PageTransitionWrapper>
      <div className="bg-background text-foreground selection:bg-pink-200">
        {/* Editorial Hero */}
        <section className="relative min-h-[90vh] flex flex-col justify-center px-4 md:px-12 py-20">
          <motion.h1 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-[12vw] leading-[0.9] font-bold tracking-tighter uppercase z-10 text-right md:text-left text-black dark:text-white"
          >
            CURATED <br />
            <span className="md:ml-[20vw] italic font-serif">EXPRESSION</span>
          </motion.h1>
          
          <motion.div 
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2 }}
            className="absolute left-0 top-0 w-full md:w-1/2 h-full z-0 opacity-80"
          >
            {heroImage && (
              <Image
                src={heroImage.imageUrl}
                alt="Women's Editorial Hero"
                fill
                className="object-cover grayscale"
                priority
              />
            )}
          </motion.div>
        </section>

        {/* Campaign Introduction */}
        <section className="py-24 container mx-auto px-4 text-center md:text-left">
            <div className="max-w-4xl">
                <h2 className="text-xs uppercase tracking-[0.5em] text-primary mb-8 font-bold">The Narrative</h2>
                <p className="text-3xl md:text-6xl font-light leading-tight tracking-tight uppercase">
                    Discover modern women’s fashion from curated brands, emerging labels, and trend-forward collections designed around style, mood, and individuality.
                </p>
            </div>
        </section>

        {/* Cinematic Scroll 1 */}
        <section className="py-24 bg-card/20 border-y border-border/10">
          <div className="px-4 md:px-12 mb-8 text-center">
            <h2 className="text-[10px] uppercase tracking-[1em] text-muted-foreground font-bold">Discover Differently / Edition 01</h2>
          </div>
          <EditorialMarquee imageIds={campaignImages} speed={60} direction="right" />
        </section>

        {/* Asymmetrical Feature Section */}
        <section className="container mx-auto px-4 py-32">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
            <div className="md:col-span-7 order-2 md:order-1">
               <div className="relative aspect-[4/5] w-full max-w-xl mr-auto group overflow-hidden border">
                {featureImage1 && (
                  <Image
                    src={featureImage1.imageUrl}
                    alt={featureImage1.description}
                    fill
                    className="object-cover grayscale transition-transform duration-1000 group-hover:scale-105"
                  />
                )}
              </div>
            </div>

            <motion.div 
              whileInView={{ opacity: 1, x: 0 }}
              initial={{ opacity: 0, x: 50 }}
              viewport={{ once: true }}
              className="md:col-span-5 space-y-12 order-1 md:order-2"
            >
              <div className="space-y-6">
                  <h3 className="text-4xl md:text-7xl font-bold tracking-tighter uppercase leading-none">MODERN <br/>AESTHETICS.</h3>
                  <p className="text-xl text-muted-foreground font-light leading-relaxed">
                    Ethereal silhouettes meet contemporary fashion. Explore styles curated around your vibe — from minimal essentials to Korean-inspired looks that celebrate femininity.
                  </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 text-[10px] font-bold uppercase tracking-[0.4em]">
                  <span className="flex items-center gap-2"><div className="w-2 h-2 bg-primary rounded-full"/> Minimal Aesthetic</span>
                  <span className="flex items-center gap-2"><div className="w-2 h-2 bg-primary rounded-full"/> Korean Fashion</span>
                  <span className="flex items-center gap-2"><div className="w-2 h-2 bg-primary rounded-full"/> Elevated Everyday</span>
                  <span className="flex items-center gap-2"><div className="w-2 h-2 bg-primary rounded-full"/> Statement Looks</span>
              </div>

              <Link href="/download" className="inline-block border-b border-foreground pb-2 text-xs font-bold tracking-[0.4em] uppercase hover:opacity-50 transition-all">
                DISCOVER STYLES BEFORE MAINSTREAM
              </Link>
            </motion.div>
          </div>
        </section>

        {/* Horizontal Band: Monochrome */}
        <section className="py-20 border-y border-border/50">
          <EditorialMarquee imageIds={['women-12', 'women-13', 'women-14', 'women-15']} speed={40} direction="left" />
        </section>

        {/* CTA Footer Section */}
        <section className="py-40 text-center">
            <div className="container mx-auto px-4">
               <h2 className="text-[15vw] font-bold tracking-tighter leading-none mb-12 opacity-5">YOLOO!</h2>
               <div className="-mt-[10vw]">
                  <p className="text-xl md:text-3xl font-light mb-12 tracking-[0.2em] uppercase">Fashion Exploration Made Immersive</p>
                  <Link href="/download">
                     <button className="bg-foreground text-background px-16 py-6 rounded-none text-xs font-bold tracking-[0.4em] uppercase hover:invert transition-all duration-700">
                        ACCESS THE COLLECTION
                     </button>
                  </Link>
               </div>
            </div>
        </section>
      </div>
    </PageTransitionWrapper>
  );
}
