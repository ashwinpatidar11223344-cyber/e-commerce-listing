import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Suspense } from "react";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "E-commerce Listing App",
  description: "General Products Listing for your shopping entertain",
  icons: {
    icon: "/e-com-icon.png",
    apple: "/e-com-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={` w-[100vw] overflow-x-hidden ${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Suspense fallback={<div className="p-6">Loading...</div>}>
          {children}
        </Suspense>
      </body>
    </html>
  );
}
