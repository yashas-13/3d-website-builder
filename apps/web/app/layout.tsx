import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { Providers } from '@/components/providers';

const fontHeading = Inter({
  subsets: ['latin'],
  variable: '--font-heading',
  display: 'swap',
});

const fontMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: '3D Forge — AI-Powered 3D Website Builder',
  description: 'Create stunning 3D websites with AI. No coding required.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className={`${fontHeading.variable} ${fontMono.variable} font-heading antialiased`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
