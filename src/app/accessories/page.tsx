
'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { PageTransitionWrapper } from '@/components/page-transition-wrapper';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { EditorialMarquee } from '@/components/editorial-marquee';

export default function AccessoriesPage() {
  const getImage = (id: string) => PlaceHolderImages.find(img => img.id === id);

  const heroImage = getImage('accessories-4');
  const campaignImages = ['accessories-1', 'accessories-2', 'accessories-3', 'accessories-5', 'accessories-6', 'accessories-7'];

  return (
    <PageTransitionWrapper>
      <div className="bg-background text-foreground selection:bg-primary/10 min-h-screen">
        {/* Luxury Still Life Hero */}
        <section className="relative min-h-[70vh] md:min-h-[85vh] flex items-center px-6 md:px-20 py-24 md:py-32 overflow-hidden">
           <div className="grid grid-cols-1 md:grid-cols-2 w-full gap-12 md:gap-20 items-center container mx-auto">
              <div className="space-y-8 md:space-y-12 z-10">
                 <div className="space-y-4">
                    <motion.p 
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="text-primary font-bold uppercase tracking-[0.5em] text-[9px] md:text-[10px]"
                    >
                      Discovery Series 04
                    </motion.p>
                    <motion.h1 
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl sm:text-7xl md:text-[10vw] font-bold tracking-tighter uppercase leading-[1] md:leading-[0.8] break-words"
                    >
                        THE <br /> 
                        <span className="text-muted-foreground/40 italic font-serif font-light lowercase">finish.</span>
                    </motion.h1>
                 </div>
                 <motion.p 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="text-lg md:text-2xl font-light text-muted-foreground max-w-md tracking-tight uppercase leading-relaxed"
                 >
                    Details That Complete the Look. Discover Modern Accents.
                 </motion.p>
              </div>
              
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.5 }}
                className="relative aspect-square w-full max-w-xl md:max-w-2xl ml-auto border border-border/50 bg-card p-4"
              >
                 {heroImage && (
                    <Image
                       src={heroImage.imageUrl}
                       alt="Accessories Editorial"
                       fill
                       className="object-cover grayscale opacity-80"
                    />
                 )}
                 <div className="absolute top-6 md:top-10 right-6 md:right-10 flex flex-col items-end">
                    <span className="text-[8px] md:text-[10px] font-bold uppercase tracking-widest text-foreground/20">Ref. Acc-04</span>
                 </div>
              </motion.div>
           </div>
        </section>

        {/* Editorial Scroll */}
        <section className="py-16 md:py-24 border-y border-border/50 bg-card/5">
           <div className="container mx-auto px-6 mb-8 md:mb-12 flex justify-between items-end gap-4">
              <h2 className="text-[8px] md:text-[10px] font-bold uppercase tracking-[0.3em] md:tracking-[0.5em] text-muted-foreground">The Narrative / Details</h2>
              <Link href="/download" className="text-[8px] md:text-[10px] font-bold uppercase tracking-widest text-primary hover:opacity-50 transition-opacity whitespace-nowrap">Explore on App</Link>
           </div>
           <EditorialMarquee imageIds={campaignImages} speed={45} direction="left" />
        </section>

        {/* Content Intro */}
        <section className="py-24 md:py-32 container mx-auto px-6">
             <div className="max-w-5xl space-y-8 md:space-y-12">
                <h2 className="text-4xl sm:text-5xl md:text-8xl font-bold tracking-tighter uppercase leading-tight md:leading-none">MODERN <br/>ESSENTIALS.</h2>
                <p className="text-xl md:text-4xl font-light text-muted-foreground leading-relaxed tracking-tight">
                    Discover accessories curated to complement every aesthetic — from minimal bags and modern essentials to statement eyewear and everyday accents.
                </p>
                <div className="flex flex-wrap gap-x-6 gap-y-4 text-[9px] md:text-[10px] font-bold uppercase tracking-[0.3em] md:tracking-[0.4em] text-primary pt-6 md:pt-8">
                    <span className="border-b-2 border-primary/20 pb-2 hover:border-primary transition-all">Statement Details</span>
                    <span className="border-b-2 border-primary/20 pb-2 hover:border-primary transition-all">Everyday Carry</span>
                    <span className="border-b-2 border-primary/20 pb-2 hover:border-primary transition-all">Styling Accents</span>
                </div>
             </div>
        </section>

        {/* Staggered Grid */}
        <section className="container mx-auto px-6 py-24 md:py-40">
           <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-16">
              <motion.div 
                whileInView={{ y: 0, opacity: 1 }}
                initial={{ y: 40, opacity: 0 }}
                viewport={{ once: true }}
                className="relative aspect-[3/4] mt-12 md:mt-24 border border-border/50 bg-card overflow-hidden"
              >
                 {getImage('accessories-9') && (
                    <Image src={getImage('accessories-9')!.imageUrl} alt="Wallet" fill className="object-cover grayscale hover:grayscale-0 transition-all duration-1000" />
                 )}
              </motion.div>
              
              <motion.div 
                whileInView={{ y: 0, opacity: 1 }}
                initial={{ y: 20, opacity: 0 }}
                viewport={{ once: true }}
                className="relative aspect-[3/4] border border-border/50 bg-card overflow-hidden"
              >
                 {getImage('accessories-10') && (
                    <Image src={getImage('accessories-10')!.imageUrl} alt="Jewelry" fill className="object-cover grayscale hover:grayscale-0 transition-all duration-1000" />
                 )}
                 <div className="absolute top-0 right-0 p-4 md:p-8">
                    <h3 className="text-lg md:text-2xl font-bold tracking-widest uppercase text-foreground/5">DETAIL 01</h3>
                 </div>
              </motion.div>

              <motion.div 
                whileInView={{ y: 0, opacity: 1 }}
                initial={{ y: 60, opacity: 0 }}
                viewport={{ once: true }}
                className="relative aspect-[3/4] hidden md:block border border-border/50 bg-card overflow-hidden"
              >
                 {getImage('accessories-13') && (
                    <Image src={getImage('accessories-13')!.imageUrl} alt="Travel Bag" fill className="object-cover grayscale hover:grayscale-0 transition-all duration-1000" />
                 )}
              </motion.div>
           </div>
        </section>

        {/* Wide Band */}
        <section className="bg-foreground py-10 md:py-12">
           <EditorialMarquee imageIds={['accessories-14', 'accessories-15', 'accessories-16', 'accessories-17', 'accessories-18']} speed={35} direction="right" />
        </section>

        {/* Final Statement */}
        <section className="py-32 md:py-60 text-center container mx-auto px-6">
           <motion.div
             whileInView={{ opacity: 1 }}
             initial={{ opacity: 0 }}
             transition={{ duration: 1 }}
           >
              <h2 className="text-4xl sm:text-6xl md:text-[10vw] font-bold tracking-tighter uppercase mb-12 md:mb-16 leading-tight md:leading-none">ELEVATION THROUGH <br className="hidden md:block" /> THE ACCENT.</h2>
              <Link href="/download" className="inline-block w-full sm:w-auto">
                  <button className="w-full sm:w-auto border-2 border-primary/20 px-10 md:px-16 py-5 md:py-6 text-[9px] md:text-[10px] font-bold tracking-[0.4em] md:tracking-[0.5em] hover:bg-primary hover:text-primary-foreground transition-all uppercase">
                    ACCESS THE CURATION
                  </button>
              </Link>
              <p className="mt-8 md:mt-12 text-[9px] md:text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground/30">Modern Fashion, Thoughtfully Curated.</p>
           </motion.div>
        </section>
      </div>
    </PageTransitionWrapper>
  );
}
