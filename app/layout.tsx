import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Saudi Arabia Travel Journal",
  description: "A calm, elegant travel blog sharing personal journeys across Saudi Arabia—cities, deserts, and the sea.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}> 
        <div className="mx-auto max-w-3xl px-6 py-10">
          <header className="mb-12 border-b border-black/10 dark:border-white/15 pb-6">
            <h1 className="text-3xl font-semibold tracking-tight">Saudi Arabia Travel Journal</h1>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">Stories, photos, and notes from the Kingdom.</p>
          </header>
          {children}
          <footer className="mt-16 border-t border-black/10 dark:border-white/15 pt-6 text-sm text-zinc-600 dark:text-zinc-400">
            © {new Date().getFullYear()} Your Travel Blog
          </footer>
        </div>
      </body>
    </html>
  );
}
