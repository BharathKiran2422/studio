import { HeroDiscovery } from '@/components/sections/hero-discovery';
import { AIDiscoveryShowcase } from '@/components/sections/ai-discovery-showcase';
import { AestheticWorlds } from '@/components/sections/aesthetic-worlds';
import { BrandDiscoverySpotlight } from '@/components/sections/brand-discovery-spotlight';
import { PageTransitionWrapper } from '@/components/page-transition-wrapper';
import { EditorialMarquee } from '@/components/editorial-marquee';
import { DiscoveryCta } from '@/components/sections/discovery-cta';
import { BrandCarousel } from '@/components/brand-carousel';
import { ContactSection } from '@/components/sections/contact-section';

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
            <h2 className="text-5xl md:text-8xl font-bold tracking-tighter mb-8 opacity-10 uppercase">Curated Fashion</h2>
            <div className="-mt-12 md:-mt-20">
                <p className="text-xl md:text-3xl font-light tracking-wide max-w-4xl mx-auto leading-relaxed">
                    We believe your style has a language. We're here to translate your vibe into a personalized discovery journey.
                </p>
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

      {/* App Ecosystem CTA */}
      <DiscoveryCta />

      {/* Contact & Inquiry */}
      <ContactSection />
    </PageTransitionWrapper>
  );
}