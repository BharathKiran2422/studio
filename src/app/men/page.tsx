'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { PageTransitionWrapper } from '@/components/page-transition-wrapper';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { EditorialMarquee } from '@/components/editorial-marquee';

export default function MenPage() {
  const getImage = (id: string) => PlaceHolderImages.find(img => img.id === id);

  const heroImage = getImage('men-1');
  const featureImage1 = getImage('men-6');
  const featureImage2 = getImage('men-13');
  const campaignImages = ['men-2', 'men-3', 'men-4', 'men-5', 'men-7', 'men-8'];

  return (
    <PageTransitionWrapper>
      <div className="bg-background text-foreground selection:bg-primary selection:text-white">
        {/* Editorial Hero */}
        <section className="relative h-[85vh] flex flex-col justify-center px-4 md:px-12 overflow-hidden">
          <div className="container mx-auto relative z-10 h-full flex flex-col justify-center">
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-[12vw] leading-[0.8] font-bold tracking-tighter uppercase text-foreground"
            >
              MODERN <br />
              <span className="ml-[8vw] text-primary">MENSWEAR</span>
            </motion.h1>
            
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-8 md:mt-12 max-w-sm ml-[8vw]"
            >
              <p className="text-[10px] uppercase tracking-[0.5em] font-bold text-muted-foreground mb-4">Discovery Edition 01</p>
              <p className="text-base md:text-lg font-light leading-relaxed">
                Elevated essentials and oversized streetwear curated for modern culture.
              </p>
            </motion.div>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5 }}
            className="absolute right-0 top-0 w-full md:w-3/5 h-full z-0 bg-muted/20"
          >
            {heroImage && (
              <Image
                src={heroImage.imageUrl}
                alt="Men's Collection"
                fill
                className="object-cover grayscale opacity-0 transition-opacity duration-700"
                priority
                loading="eager"
                sizes="(max-width: 768px) 100vw, 60vw"
                onLoad={(e) => e.currentTarget.classList.remove('opacity-0')}
              />
            )}
            {/* Theme-adaptive mask */}
            <div className="absolute inset-0 bg-gradient-to-r from-background via-background/40 to-transparent" />
          </motion.div>
        </section>

        {/* Campaign Introduction */}
        <section className="py-24 md:py-32 container mx-auto px-6">
            <div className="max-w-4xl">
                <h2 className="text-[10px] uppercase tracking-[0.5em] text-primary mb-6 md:mb-10 font-bold">The Curation</h2>
                <p className="text-3xl md:text-7xl font-light leading-tight tracking-tight uppercase">
                    Discover menswear beyond the algorithm — from emerging labels to contemporary fits.
                </p>
            </div>
        </section>

        {/* Cinematic Scroll 1 */}
        <section className="py-16 md:py-24 overflow-hidden border-y border-border/50 bg-card/10">
          <div className="px-6 md:px-12 mb-8 md:mb-10 flex justify-between items-end">
            <h2 className="text-[10px] uppercase tracking-[0.5em] text-muted-foreground font-bold">FW24 / Style Culture</h2>
            <span className="text-[10px] uppercase tracking-widest opacity-40 hidden md:block">Infinite Perspective</span>
          </div>
          <EditorialMarquee imageIds={campaignImages} speed={50} direction="left" />
        </section>

        {/* Asymmetrical Feature Section */}
        <section className="container mx-auto px-6 py-24 md:py-40">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-20 items-center">
            <motion.div 
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 50 }}
              viewport={{ once: true }}
              className="md:col-span-5 space-y-8 md:space-y-12"
            >
              <div className="space-y-6">
                  <h3 className="text-3xl md:text-6xl font-bold tracking-tighter uppercase leading-none">EVERYDAY <br/>ESSENTIALS.</h3>
                  <p className="text-lg md:text-xl text-muted-foreground font-light leading-relaxed">
                    Discover styles curated for modern identity. Fashion that moves with your aesthetic, crafted by brands that redefine contemporary menswear.
                  </p>
              </div>
              
              <div className="grid grid-cols-2 gap-y-4 text-[10px] font-bold uppercase tracking-[0.4em]">
                  <span className="border-l-2 border-primary pl-4">Minimal Fits</span>
                  <span className="border-l-2 border-primary pl-4">Oversized</span>
                  <span className="border-l-2 border-primary pl-4">Clean Aesthetic</span>
                  <span className="border-l-2 border-primary pl-4">Techwear</span>
              </div>

              <Link href="/download" className="inline-block border-b-2 border-foreground pb-2 font-bold tracking-widest hover:text-primary transition-colors uppercase text-[10px]">
                Start Your Style Journey
              </Link>
            </motion.div>
            
            <div className="md:col-span-7 relative">
              <div className="relative aspect-[4/5] w-full max-w-2xl ml-auto group overflow-hidden border border-border/50 bg-muted/20">
                {featureImage1 && (
                  <Image
                    src={featureImage1.imageUrl}
                    alt={featureImage1.description}
                    fill
                    className="object-cover transition-transform duration-1000 group-hover:scale-105 opacity-0"
                    sizes="(max-width: 768px) 100vw, 50vw"
                    onLoad={(e) => e.currentTarget.classList.remove('opacity-0')}
                  />
                )}
              </div>
              <motion.div 
                 whileInView={{ x: [-40, 0], opacity: [0, 1] }}
                 viewport={{ once: true }}
                 className="absolute -bottom-16 -left-16 hidden lg:block w-80 aspect-[3/4] shadow-2xl z-10 border-[12px] border-background bg-muted/20"
              >
                {featureImage2 && (
                  <Image
                    src={featureImage2.imageUrl}
                    alt={featureImage2.description}
                    fill
                    className="object-cover grayscale opacity-0 transition-opacity duration-700"
                    sizes="320px"
                    onLoad={(e) => e.currentTarget.classList.remove('opacity-0')}
                  />
                )}
              </motion.div>
            </div>
          </div>
        </section>

        {/* Scroll 2: High Velocity */}
        <section className="bg-foreground py-16 md:py-24">
          <EditorialMarquee imageIds={['men-14', 'men-15', 'men-16', 'men-17', 'men-18']} speed={30} direction="right" />
        </section>

        {/* CTA Footer Section */}
        <section className="py-32 md:py-60 text-center container mx-auto px-6">
           <motion.div
             whileInView={{ opacity: 1 }}
             initial={{ opacity: 0 }}
             className="max-w-4xl mx-auto border-t pt-24 md:pt-32"
           >
              <h2 className="text-4xl md:text-9xl font-bold tracking-tighter mb-8 md:mb-10 uppercase">YOLOO! MAN</h2>
              <p className="text-[10px] md:text-xs text-muted-foreground uppercase tracking-[0.8em] mb-12 md:mb-16">The Future of Menswear Discovery</p>
              <Link href="/download">
                 <button className="bg-foreground text-background px-12 md:px-16 py-5 md:py-6 text-[10px] font-bold tracking-[0.5em] uppercase hover:invert transition-all duration-500">
                    ACCESS THE APP
                 </button>
              </Link>
           </motion.div>
        </section>
      </div>
    </PageTransitionWrapper>
  );
}