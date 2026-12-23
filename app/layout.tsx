import type { Metadata } from "next";
import "./globals.css";
import type { Viewport } from 'next'

export const dynamic = 'force-dynamic';
export const instant = false;

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1, // Optional: Prevents auto-zooming into input fields on iOS
}
export const metadata: Metadata = {
  title: "ChordMap",
  description: "Interactive chord charts and transposition app",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="max-h-screen antialiased">
        {children}
      </body>
    </html>
  );
}