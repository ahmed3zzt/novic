import type { Metadata } from "next";
import { Cairo } from 'next/font/google';
import "./globals.css";
import { AppProvider } from "./context/AppContext";

// Load Cairo font with variable font support
const cairo = Cairo({
  subsets: ['latin', 'arabic'],
  display: 'swap',
  variable: '--font-cairo',
  weight: ['200', '300', '400', '500', '600', '700', '800', '900'],
});

export const metadata: Metadata = {
  title: "Novic - Modern Web Development",
  description: "Build amazing web applications with Next.js, Tailwind CSS, and TypeScript",
  viewport: "width=device-width, initial-scale=1",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${cairo.variable}  font-normal antialiased bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100`}>
        <AppProvider>
          {children}
        </AppProvider>
      </body>
    </html>
  );
}
