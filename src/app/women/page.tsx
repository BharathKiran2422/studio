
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
      <div className="bg-background text-foreground selection:bg-primary/20">
        {/* Editorial Hero */}
        <section className="relative h-[85vh] flex flex-col justify-center px-4 md:px-12 overflow-hidden">
          <div className="container mx-auto relative z-10 h-full flex flex-col justify-center items-end text-right">
            <motion.h1 
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-[12vw] leading-[0.85] font-bold tracking-tighter uppercase text-foreground"
            >
              CURATED <br />
              <span className="italic font-serif text-primary">EXPRESSION</span>
            </motion.h1>
            
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-8 md:mt-12 max-w-sm mr-[5vw]"
            >
              <p className="text-[10px] uppercase tracking-[0.5em] font-bold text-muted-foreground mb-4">Discovery Edition 01</p>
              <p className="text-base md:text-lg font-light leading-relaxed">
                Modern silhouettes and trend-forward collections designed for individuality.
              </p>
            </motion.div>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5 }}
            className="absolute left-0 top-0 w-full md:w-1/2 h-full z-0 opacity-80"
          >
            {heroImage && (
              <Image
                src={heroImage.imageUrl}
                alt="Women's Editorial"
                fill
                className="object-cover grayscale"
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-l from-background via-background/40 to-transparent" />
          </motion.div>
        </section>

        {/* Campaign Introduction */}
        <section className="py-24 md:py-32 container mx-auto px-6">
            <div className="max-w-5xl">
                <h2 className="text-[10px] uppercase tracking-[0.5em] text-primary mb-6 md:mb-10 font-bold">The Narrative</h2>
                <p className="text-3xl md:text-7xl font-light leading-tight tracking-tight uppercase">
                    Discover women’s fashion differently — from emerging labels to modern elegance.
                </p>
            </div>
        </section>

        {/* Cinematic Scroll 1 */}
        <section className="py-16 md:py-24 bg-card/10 border-y border-border/50">
          <div className="px-6 md:px-12 mb-8 md:mb-10 text-center">
            <h2 className="text-[10px] uppercase tracking-[1em] text-muted-foreground font-bold">Discovery / FW24</h2>
          </div>
          <EditorialMarquee imageIds={campaignImages} speed={60} direction="right" />
        </section>

        {/* Asymmetrical Feature Section */}
        <section className="container mx-auto px-6 py-24 md:py-40">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-20 items-center">
            <div className="md:col-span-7 order-2 md:order-1">
               <div className="relative aspect-[4/5] w-full max-w-2xl mr-auto group overflow-hidden border border-border/50 bg-muted">
                {featureImage1 && (
                  <Image
                    src={featureImage1.imageUrl}
                    alt={featureImage1.description}
                    fill
                    className="object-cover grayscale transition-transform duration-1000 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                )}
              </div>
            </div>

            <motion.div 
              whileInView={{ opacity: 1, x: 0 }}
              initial={{ opacity: 0, x: 50 }}
              viewport={{ once: true }}
              className="md:col-span-5 space-y-8 md:space-y-12 order-1 md:order-2"
            >
              <div className="space-y-6">
                  <h3 className="text-3xl md:text-7xl font-bold tracking-tighter uppercase leading-none">MODERN <br/>AESTHETICS.</h3>
                  <p className="text-lg md:text-xl text-muted-foreground font-light leading-relaxed">
                    Ethereal silhouettes meet contemporary fashion. Explore styles curated around your vibe — from minimal essentials to Korean-inspired looks.
                  </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 text-[10px] font-bold uppercase tracking-[0.4em]">
                  <span className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-primary rounded-full"/> Minimal Aesthetic</span>
                  <span className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-primary rounded-full"/> Korean Fashion</span>
                  <span className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-primary rounded-full"/> Elevated Everyday</span>
                  <span className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-primary rounded-full"/> Statement Looks</span>
              </div>

              <Link href="/download" className="inline-block border-b-2 border-foreground pb-2 text-[10px] font-bold tracking-[0.4em] uppercase hover:opacity-50 transition-all">
                Discover Styles Before Mainstream
              </Link>
            </motion.div>
          </div>
        </section>

        {/* CTA Footer Section */}
        <section className="py-32 md:py-60 text-center relative overflow-hidden">
            <div className="container mx-auto px-6 relative z-10">
               <h2 className="text-[12vw] md:text-[15vw] font-bold tracking-tighter leading-none mb-6 md:mb-10 opacity-5">YOLOO!</h2>
               <div className="-mt-[6vw] md:-mt-[8vw]">
                  <p className="text-lg md:text-3xl font-light mb-12 md:mb-16 tracking-[0.2em] md:tracking-[0.3em] uppercase">Discovery Meets individuality</p>
                  <Link href="/download">
                     <button className="bg-foreground text-background px-12 md:px-16 py-5 md:py-6 text-[10px] font-bold tracking-[0.5em] uppercase hover:invert transition-all duration-700">
                        EXPLORE THE APP
                     </button>
                  </Link>
               </div>
            </div>
        </section>
      </div>
    </PageTransitionWrapper>
  );
}
