import type { Metadata, Viewport } from 'next';
import './globals.css';
import { LoadingScreen } from '@/components/ui/LoadingScreen';
import { ScrollProgress } from '@/components/ui/ScrollProgress';
import { BackToTop } from '@/components/ui/BackToTop';
import { SparkleLayer } from '@/components/ui/Sparkles';

export const metadata: Metadata = {
  title: 'Faiza Ahmed | MBBS Student at AJKMC, Muzaffarabad',
  description: 'Faiza Ahmed, 2nd Year MBBS student at Azad Jammu & Kashmir Medical College. Leadership, community service, poetry and a heart for healing.',
  keywords: ['Faiza Ahmed', 'MBBS', 'AJKMC', 'medical student', 'Muzaffarabad', 'portfolio'],
  icons: { icon: '/favicon.svg' },
  openGraph: { title: 'Faiza Ahmed | Future Doctor, MBBS Student', description: 'Compassion in medicine, leadership in action, creativity in everything.', type: 'website' },
};
export const viewport: Viewport = { themeColor: '#FFF7FA', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=JetBrains+Mono:wght@500&family=Manrope:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body>
        <LoadingScreen />
        <ScrollProgress />
        <div className="amb" />
        <SparkleLayer />
        <BackToTop />
        {children}
      </body>
    </html>
  );
}
