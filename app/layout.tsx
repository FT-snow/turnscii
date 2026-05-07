import type { Metadata } from "next";
import { Geist, Geist_Mono, Newsreader } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "TURNSCII",
  description:
    "Turn images into black minimal ASCII art with live controls, terminal mode, and precision exports.",
  metadataBase: new URL("https://turnscii.vercel.app"),
  openGraph: {
    title: "TURNSCII",
    description:
      "A minimalist black studio for ASCII image conversion, live previews, and terminal-grade exports.",
    url: "https://turnscii.vercel.app",
    siteName: "TURNSCII",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "TURNSCII",
    description:
      "A minimalist black studio for ASCII image conversion, live previews, and terminal-grade exports.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${newsreader.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[var(--bg-0)] text-[var(--text-0)]">
        <div className="noise grid-bg fixed inset-0 -z-10" />
        {children}
      </body>
    </html>
  );
}
