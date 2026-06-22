import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: "Ay'Smart Viral-Hub",
  description: 'A connected MVP for premium asset discovery, editorial storytelling, and ecosystem growth.'
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
