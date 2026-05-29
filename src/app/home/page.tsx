
import { PageTransitionWrapper } from '@/components/page-transition-wrapper';
import { HeroDiscovery } from '@/components/sections/hero-discovery';
import { BrandCarousel } from '@/components/brand-carousel';
import { AIDiscoveryShowcase } from '@/components/sections/ai-discovery-showcase';
import { EditorialMarquee } from '@/components/editorial-marquee';
import { AestheticWorlds } from '@/components/sections/aesthetic-worlds';
import dynamic from 'next/dynamic';

const BrandDiscoverySpotlight = dynamic(() => import('@/components/sections/brand-discovery-spotlight').then(m => m.BrandDiscoverySpotlight), {
  loading: () => <div className="h-96 w-full animate-pulse bg-muted/10" />
});
const DiscoveryCta = dynamic(() => import('@/components/sections/discovery-cta').then(m => m.DiscoveryCta), {
  loading: () => <div className="h-96 w-full animate-pulse bg-muted/10" />
});
const ContactSection = dynamic(() => import('@/components/sections/contact-section').then(m => m.ContactSection), {
  loading: () => <div className="h-96 w-full animate-pulse bg-muted/10" />
});

export default function Home() {
  return (
    <PageTransitionWrapper>
      {/* Cinematic Entry */}
      <HeroDiscovery />
      
      {/* Brand Trust Strip */}
      <BrandCarousel />

      {/* Core Discovery - AI Showcase */}
      <AIDiscoveryShowcase />

      {/* Cinematic Scroll Strip 1 */}
      <div className="py-20 overflow-hidden bg-background">
        <EditorialMarquee 
          imageIds={['men-1', 'women-2', 'sneakers-3', 'accessories-4', 'men-5', 'women-6']} 
          speed={60} 
          direction="left" 
        />
      </div>

      {/* Aesthetic Exploration */}
      <AestheticWorlds />

      {/* Discovery Rhythm Section */}
      <section className="py-40 bg-card/30">
        <div className="container mx-auto px-4 text-center">
            <h2 className="text-xs font-bold uppercase tracking-[0.6em] text-primary mb-6">Curated Discovery</h2>
            <h3 className="text-4xl md:text-7xl font-bold tracking-tighter mb-8 uppercase">Fashion Exploration, <br /> Not Endless Scrolling.</h3>
            <div className="max-w-3xl mx-auto space-y-6">
                <p className="text-xl md:text-2xl font-light tracking-wide leading-relaxed text-muted-foreground">
                    Traditional shopping platforms feel crowded and repetitive. Yoloo! creates a cleaner, smarter, and more immersive way to discover fashion worth exploring.
                </p>
                <div className="flex flex-wrap justify-center gap-8 text-[10px] font-bold uppercase tracking-[0.4em] pt-8">
                    <span className="opacity-50 hover:opacity-100 transition-opacity">Less Noise</span>
                    <span className="opacity-50 hover:opacity-100 transition-opacity">Better Discovery</span>
                    <span className="opacity-50 hover:opacity-100 transition-opacity">Curated Exploration</span>
                </div>
            </div>
        </div>
      </section>

      {/* Brand Discovery Spotlight */}
      <BrandDiscoverySpotlight />

      {/* Cinematic Scroll Strip 2 */}
      <div className="py-20 bg-background">
        <EditorialMarquee 
          imageIds={['sneakers-10', 'accessories-11', 'women-12', 'men-13', 'sneakers-14', 'women-15']} 
          speed={45} 
          direction="right" 
        />
      </div>

      {/* Multi-Brand Experience Section */}
      <DiscoveryCta />

      {/* Contact & Inquiry */}
      <ContactSection />
    </PageTransitionWrapper>
  );
}
