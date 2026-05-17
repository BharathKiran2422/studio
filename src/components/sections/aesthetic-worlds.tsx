'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const worlds = [
  { id: 'darkwear', title: 'Darkwear', imageId: 'men-17', col: 'col-span-12 md:col-span-7' },
  { id: 'minimal', title: 'Minimalist', imageId: 'women-11', col: 'col-span-12 md:col-span-5' },
  { id: 'street', title: 'Street Culture', imageId: 'sneakers-2', col: 'col-span-12 md:col-span-5' },
  { id: 'clean', title: 'Clean Aesthetic', imageId: 'men-6', col: 'col-span-12 md:col-span-7' },
];

export function AestheticWorlds() {
  return (
    <section className="py-40 bg-background">
      <div className="container mx-auto px-6 mb-20">
        <div className="flex flex-col md:flex-row justify-between items-end gap-8">
          <div className="space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-[0.6em] text-primary">Discover Your Aesthetic</h2>
            <h3 className="text-6xl md:text-8xl font-bold tracking-tighter">THE AESTHETIC <br /> UNIVERSE.</h3>
            <p className="text-xl text-muted-foreground font-light max-w-xl leading-relaxed mt-4">
                From minimal looks to bold streetwear, Yoloo! helps you explore fashion identities through immersive style-driven discovery experiences.
            </p>
          </div>
          <Link href="/style-journey" className="text-sm font-bold uppercase tracking-widest border-b-2 border-primary pb-1 hover:text-primary transition-all">
            Start Your Style Journey
          </Link>
        </div>
      </div>

      <div className="container mx-auto px-6 editorial-grid gap-4 md:gap-8">
        {worlds.map((world, idx) => {
          const img = PlaceHolderImages.find(i => i.id === world.imageId);
          return (
            <motion.div
              key={world.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.8 }}
              className={world.col}
            >
              <Link href={`/${idx % 2 === 0 ? 'men' : 'women'}`} className="group relative block aspect-[16/9] overflow-hidden grayscale hover:grayscale-0 transition-all duration-700">
                {img && (
                  <Image 
                    src={img.imageUrl} 
                    alt={world.title} 
                    fill 
                    className="object-cover transition-transform duration-1000 group-hover:scale-105"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />
                <div className="absolute bottom-10 left-10 space-y-2">
                  <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/60">Discover World</p>
                  <h4 className="text-4xl md:text-6xl font-bold text-white tracking-tighter uppercase">{world.title}</h4>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}