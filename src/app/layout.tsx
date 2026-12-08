import type { Metadata } from 'next';
import { Inter, Geist } from 'next/font/google';
import './globals.css';
import AuthProvider from '../context/AuthProvider';
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});


import { Toaster } from '@/components/ui/toast';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'True Feedback',
  description: 'Real feedback from real people.',
};

interface RootLayoutProps {
  children: React.ReactNode;
}

export default async function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" className={cn("font-sans", geist.variable)} >
      <AuthProvider>
        <body className={cn(inter.className, "bg-linear-to-br from-[#0b0908] via-[#552a12] to-[#f97316] bg-fixed")}>
          {children}
          <Toaster />
        </body>
      </AuthProvider>
    </html>
  );
}
