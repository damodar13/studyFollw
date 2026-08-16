import type { Metadata } from 'next';
import { Instrument_Sans, Source_Serif_4, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';
import { cn } from '@/components/ui/FlowRing';
import { Sidebar } from '@/components/Sidebar';
import { MobileTab } from '@/components/MobileTab';
import { MiniTimerWidget } from '@/components/MiniTimerWidget';

const instrumentSans = Instrument_Sans({
  subsets: ['latin'],
  variable: '--font-instrument-sans',
  display: 'swap',
});

const sourceSerif4 = Source_Serif_4({
  subsets: ['latin'],
  variable: '--font-source-serif-4',
  display: 'swap',
});

const ibmPlexMono = IBM_Plex_Mono({
  weight: ['400', '500'],
  subsets: ['latin'],
  variable: '--font-ibm-plex-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'StudyFlow',
  description: 'A unified workspace for students',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={cn(
        instrumentSans.variable,
        sourceSerif4.variable,
        ibmPlexMono.variable,
        "bg-paper text-ink font-sans antialiased min-h-screen"
      )}>
        <div className="flex min-h-screen relative">
          <Sidebar />
          <main className="flex-1 flex flex-col min-w-0 pb-16 md:pb-0">
            {children}
          </main>
          <MobileTab />
          <MiniTimerWidget />
        </div>
      </body>
    </html>
  );
}
