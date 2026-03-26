import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Bleu Round Table LLC | Virtual Consulting & Professional Roundtable Services",
  description: "Bleu Round Table LLC offers professional virtual consulting, strategy sessions, roundtable discussions, coaching, and collaborative online business conversations.",
  openGraph: {
    title: "Bleu Round Table LLC | Virtual Consulting & Professional Roundtable Services",
    description: "Bleu Round Table LLC offers professional virtual consulting, strategy sessions, roundtable discussions, coaching, and collaborative online business conversations.",
    url: "https://bleuroundtable.com",
    siteName: "Bleu Round Table LLC",
    locale: "en_US",
    type: "website",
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
      className={`${inter.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
