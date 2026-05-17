'use client';

import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PageTransitionWrapper } from '@/components/page-transition-wrapper';

export default function PrivacyPolicyPage() {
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
                        <h1 className="text-4xl md:text-6xl font-bold text-foreground uppercase tracking-tighter">Privacy Designed for a Better Discovery Experience</h1>
                        <p className="text-xl text-muted-foreground font-light leading-relaxed">
                            Yoloo! values user privacy and uses browsing interactions and discovery patterns responsibly to improve personalized fashion recommendations and user experience.
                        </p>
                    </div>

                    <div className="space-y-6">
                        <h2 className="text-2xl font-bold text-foreground uppercase tracking-widest text-sm">1. Information We Collect</h2>
                        <p className="text-muted-foreground leading-relaxed">
                           We may collect personal information such as your name and email address when you contact us. We also securely track discovery patterns, aesthetic preferences, and interaction data within our app to refine the intelligent suggestions provided by our platform.
                        </p>
                    </div>
                    
                    <div className="space-y-6">
                        <h2 className="text-2xl font-bold text-foreground uppercase tracking-widest text-sm">2. Personalized Exploration</h2>
                        <ul className="list-none space-y-4 text-muted-foreground">
                            <li className="flex gap-4"><div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 shrink-0"/> To personalize your fashion discovery journey.</li>
                            <li className="flex gap-4"><div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 shrink-0"/> To communicate about new curated brand spotlights.</li>
                            <li className="flex gap-4"><div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 shrink-0"/> To improve our intelligent style-understanding models.</li>
                        </ul>
                    </div>

                    <div className="space-y-6">
                        <h2 className="text-2xl font-bold text-foreground uppercase tracking-widest text-sm">3. Brand Redirection Privacy</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            Yoloo! is a discovery platform. When you visit a third-party brand website from our platform, their respective privacy policies apply to your actions on their site.
                        </p>
                    </div>

                    <div className="pt-12 border-t">
                        <Link href="/home">
                            <Button variant="outline" className="rounded-none px-12 uppercase font-bold tracking-widest text-[10px]">Return to Home</Button>
                        </Link>
                    </div>
                </div>
            </div>
        </PageTransitionWrapper>
    );
}
