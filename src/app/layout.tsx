import type { Metadata } from 'next';
import './globals.css';
import Navigation from '@/components/Navigation';

export const metadata: Metadata = {
  title: 'Vertical Scroll Video Feed',
  description: 'Mô phỏng TikTok/Shorts UI bằng Next.js',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi">
      <body className="bg-black text-white overflow-hidden">
        <Navigation />
        <main className="h-[100dvh] w-full pb-16 lg:pb-0 lg:pl-20">
          {children}
        </main>
      </body>
    </html>
  );
}