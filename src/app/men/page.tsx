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
        <section className="relative min-h-[90vh] flex flex-col justify-center px-4 md:px-12 py-20">
          <motion.h1 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-[12vw] leading-[0.9] font-bold tracking-tighter uppercase z-10 mix-blend-difference text-white md:text-black dark:text-white"
          >
            MODERN <br />
            <span className="ml-[10vw]">MENSWEAR</span>
          </motion.h1>
          
          <motion.div 
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2 }}
            className="absolute right-0 top-0 w-full md:w-3/5 h-full z-0"
          >
            {heroImage && (
              <Image
                src={heroImage.imageUrl}
                alt="Men's Collection Hero"
                fill
                className="object-cover grayscale"
                priority
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-l from-transparent via-background/20 to-background hidden md:block" />
          </motion.div>
        </section>

        {/* Campaign Introduction */}
        <section className="py-24 container mx-auto px-4">
            <div className="max-w-3xl">
                <h2 className="text-sm uppercase tracking-[0.4em] text-primary mb-8 font-bold">The Curation</h2>
                <p className="text-3xl md:text-5xl font-light leading-tight tracking-tight">
                    Explore curated menswear collections from India’s most loved fashion brands — from elevated essentials and oversized streetwear to clean aesthetics and contemporary fits.
                </p>
            </div>
        </section>

        {/* Cinematic Scroll 1 */}
        <section className="py-24 overflow-hidden border-y border-border/50">
          <div className="px-4 md:px-12 mb-8 flex justify-between items-end">
            <h2 className="text-[10px] uppercase tracking-[0.4em] text-muted-foreground font-bold">Modern Style Culture / FW24</h2>
            <span className="text-[10px] uppercase tracking-widest opacity-40 hidden md:block">Discovery in Motion</span>
          </div>
          <EditorialMarquee imageIds={campaignImages} speed={50} direction="left" />
        </section>

        {/* Asymmetrical Feature Section */}
        <section className="container mx-auto px-4 py-32">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
            <motion.div 
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 100 }}
              viewport={{ once: true }}
              className="md:col-span-5 space-y-12"
            >
              <div className="space-y-4">
                  <h3 className="text-4xl md:text-6xl font-bold tracking-tighter uppercase leading-none">EVERYDAY <br/>ESSENTIALS.</h3>
                  <p className="text-xl text-muted-foreground font-light leading-relaxed">
                    Discover styles curated for modern culture. Fashion that moves with your identity, crafted by brands that redefine contemporary menswear.
                  </p>
              </div>
              
              <div className="grid grid-cols-2 gap-4 text-[10px] font-bold uppercase tracking-[0.3em]">
                  <span className="border-l pl-4 py-1">Minimal Fits</span>
                  <span className="border-l pl-4 py-1">Oversized</span>
                  <span className="border-l pl-4 py-1">Clean Aesthetic</span>
                  <span className="border-l pl-4 py-1">Techwear</span>
              </div>

              <Link href="/download" className="inline-flex items-center gap-4 border-b-2 border-primary pb-2 font-bold tracking-widest hover:text-primary transition-colors">
                EXPLORE LOOKS BEYOND TRENDS
              </Link>
            </motion.div>
            
            <div className="md:col-span-7 relative">
              <div className="relative aspect-[4/5] w-full max-w-xl ml-auto group overflow-hidden">
                {featureImage1 && (
                  <Image
                    src={featureImage1.imageUrl}
                    alt={featureImage1.description}
                    fill
                    className="object-cover transition-transform duration-1000 group-hover:scale-105"
                  />
                )}
              </div>
              <motion.div 
                 whileInView={{ x: [-50, 0], opacity: [0, 1] }}
                 viewport={{ once: true }}
                 className="absolute -bottom-12 -left-12 hidden md:block w-72 aspect-[3/4] shadow-2xl z-10 border-4 border-background"
              >
                {featureImage2 && (
                  <Image
                    src={featureImage2.imageUrl}
                    alt={featureImage2.description}
                    fill
                    className="object-cover grayscale"
                  />
                )}
              </motion.div>
            </div>
          </div>
        </section>

        {/* Scroll 2: High Velocity */}
        <section className="bg-black py-20">
          <EditorialMarquee imageIds={['men-14', 'men-15', 'men-16', 'men-17', 'men-18']} speed={30} direction="right" />
        </section>

        {/* CTA Footer Section */}
        <section className="py-40 text-center container mx-auto px-4">
           <motion.div
             whileInView={{ opacity: 1 }}
             initial={{ opacity: 0 }}
             className="max-w-4xl mx-auto border-t pt-20"
           >
              <h2 className="text-5xl md:text-8xl font-bold tracking-tighter mb-8 uppercase">YOLOO! MAN</h2>
              <p className="text-lg text-muted-foreground uppercase tracking-[0.3em] mb-12">Discover Men's Fashion Beyond the usual Feed</p>
              <Link href="/download">
                 <button className="bg-foreground text-background px-16 py-6 rounded-none text-xs font-bold tracking-[0.4em] uppercase hover:invert transition-all duration-500">
                    START EXPLORING
                 </button>
              </Link>
           </motion.div>
        </section>
      </div>
    </PageTransitionWrapper>
  );
}
