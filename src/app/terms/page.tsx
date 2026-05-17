'use client';

import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PageTransitionWrapper } from '@/components/page-transition-wrapper';

export default function TermsPage() {
    return (
        <PageTransitionWrapper>
            <div className="bg-background text-foreground min-h-screen p-4 sm:p-6 flex flex-col items-center py-40">
                <div className="w-full max-w-4xl">
                    <Link href="/home" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-12">
                        <ArrowLeft size={16} />
                        <span className="uppercase font-bold tracking-widest text-[10px]">Back to Discovery</span>
                    </Link>
                </div>
                <div className="bg-card rounded-none p-8 sm:p-20 w-full max-w-4xl space-y-12 border shadow-2xl">
                    <div className="space-y-4">
                        <h1 className="text-4xl md:text-6xl font-bold text-foreground uppercase tracking-tighter">Platform Guidelines & User Experience Terms</h1>
                        <p className="text-xl text-muted-foreground font-light leading-relaxed">
                            Yoloo! provides a curated fashion discovery platform that connects users with products and brands across multiple fashion websites.
                        </p>
                    </div>

                    <div className="space-y-8">
                        <section className="space-y-4">
                            <h2 className="text-xl font-bold uppercase tracking-widest text-sm">1. Platform Usage</h2>
                            <p className="text-muted-foreground leading-relaxed">
                                Content on this site is for general discovery and inspiration. We provide a bridge between your fashion intent and curated brand worlds. Do not misuse the discovery interface or attempt to scrape platform curation data.
                            </p>
                        </section>

                        <section className="space-y-4">
                            <h2 className="text-xl font-bold uppercase tracking-widest text-sm">2. Brand Redirection</h2>
                            <p className="text-muted-foreground leading-relaxed font-bold">
                                Yoloo! is NOT a direct seller. Purchases are completed directly on the respective brand’s website.
                            </p>
                            <p className="text-muted-foreground leading-relaxed">
                                We are not responsible for transactions, logistics, or customer service issues related to your purchase on external brand websites.
                            </p>
                        </section>

                        <section className="space-y-4">
                            <h2 className="text-xl font-bold uppercase tracking-widest text-sm">3. Discovery Experience</h2>
                            <p className="text-muted-foreground leading-relaxed">
                                We strive for accuracy in our curations, but we do not guarantee the availability or exact pricing of products on third-party websites.
                            </p>
                        </section>
                    </div>
                    
                    <div className="pt-12 border-t">
                        <Link href="/home">
                            <Button variant="outline" className="rounded-none px-12 uppercase font-bold tracking-widest text-[10px]">I Understand</Button>
                        </Link>
                    </div>
                </div>
            </div>
        </PageTransitionWrapper>
    );
}
