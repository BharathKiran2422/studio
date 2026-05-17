'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function BrandDiscoverySpotlight() {
  const brands = [
    { id: 'bear', name: 'The Bear House', imageId: 'men-1' },
    { id: 'keshu', name: 'Keshubaba', imageId: 'women-11' },
    { id: 'burger', name: 'Burger Bae', imageId: 'men-2' },
    { id: 'terra', name: 'Terractive', imageId: 'women-1' },
  ];

  return (
    <section className="py-40 relative overflow-hidden bg-card/20">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center text-center mb-24 space-y-6">
          <h2 className="text-xs font-bold uppercase tracking-[0.5em] text-primary">Brand Discovery</h2>
          <h3 className="text-6xl md:text-9xl font-bold tracking-tighter leading-none">
            BEYOND THE <br /> ALGORITHM.
          </h3>
          <p className="text-xl text-muted-foreground font-light max-w-2xl leading-relaxed">
            Move beyond repetitive feeds and explore curated fashion labels, rising brands, and unique collections tailored to modern fashion culture.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {brands.map((brand, idx) => {
            const img = PlaceHolderImages.find(i => i.id === brand.imageId);
            return (
              <motion.div
                key={brand.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="group flex flex-col items-center"
              >
                <div className="relative aspect-[3/4] w-full mb-8 grayscale hover:grayscale-0 transition-all duration-1000 border border-transparent hover:border-primary/20 p-2">
                  {img && (
                    <Image 
                      src={img.imageUrl} 
                      alt={brand.name} 
                      fill 
                      className="object-cover"
                    />
                  )}
                  <div className="absolute top-4 right-4 bg-background px-4 py-2 text-[10px] font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                    Discover Brand
                  </div>
                </div>
                <h4 className="text-2xl font-bold tracking-tighter uppercase">{brand.name}</h4>
                <Link href="/download" className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mt-2 hover:text-primary transition-colors">
                  Hidden Gems. Curated Daily.
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
