import type { Metadata } from "next";
import localFont from "next/font/local";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import "./globals.css";

const geistSans = localFont({
  src: "../fonts/GeistVF.woff2",
  variable: "--font-geist-sans",
  display: "swap",
});

const geistMono = localFont({
  src: "../fonts/GeistMonoVF.woff2",
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sanjyot Deshpande | Engineering OS",
  description:
    "Hardware by instinct. Software by intent. Engineering portfolio of Sanjyot Deshpande — ECE student building at the intersection of circuits and code.",
  metadataBase: new URL("https://sanjyot.vercel.app"),
  openGraph: {
    title: "Sanjyot Deshpande | Engineering OS",
    description:
      "Hardware by instinct. Software by intent. Engineering portfolio showcasing sensor fusion, ML, and embedded systems projects.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sanjyot Deshpande | Engineering OS",
    description:
      "Hardware by instinct. Software by intent.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <a href="#main-content" className="skip-to-content">
          Skip to content
        </a>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
