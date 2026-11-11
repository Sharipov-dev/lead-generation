import type { Metadata } from 'next';
import { Geist, Geist_Mono, Inter_Tight, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] });
const geistMono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'] });
// leadscout brand fonts (landing, auth, onboarding): used via the font-ls / font-ls-mono utilities.
const interTight = Inter_Tight({ variable: '--font-inter-tight', subsets: ['latin'], weight: ['300', '400', '500'] });
const jetbrainsMono = JetBrains_Mono({ variable: '--font-jetbrains-mono', subsets: ['latin'], weight: ['400', '500'] });

export const metadata: Metadata = {
  title: 'leadscout',
  description: 'Find local businesses that need what you sell.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} ${interTight.variable} ${jetbrainsMono.variable} h-full`}>
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
