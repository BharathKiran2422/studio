'use client';

import { usePathname } from 'next/navigation';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Toaster } from '@/components/ui/toaster';
import { WhatsAppFab } from '@/components/whatsapp-fab';

export function AppContent({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isComingSoonPage = pathname === '/' || pathname === '/comingsoon';

  if (isComingSoonPage) {
    return (
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1 flex flex-col pt-24 md:pt-20">{children}</main>
        <Toaster />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col pattern-background overflow-x-hidden">
      <Header />
      <main className="flex-1 pt-28 md:pt-32">
        {children}
      </main>
      <Footer />
      <Toaster />
      <WhatsAppFab phoneNumber="8297297197" />
    </div>
  );
}
