import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ay'Smart Viral-Hub",
  description: "A starter ecosystem experience for automotive, real-estate discovery, and connected content."
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
