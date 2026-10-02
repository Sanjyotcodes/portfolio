import type { Metadata } from "next";
import localFont from "next/font/local";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import "./globals.css";

const plexSans = localFont({
  src: [
    { path: "../fonts/PlexSans-400.woff2", weight: "400", style: "normal" },
    { path: "../fonts/PlexSans-500.woff2", weight: "500", style: "normal" },
    { path: "../fonts/PlexSans-600.woff2", weight: "600", style: "normal" },
    { path: "../fonts/PlexSans-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-plex-sans",
  display: "swap",
});

const plexMono = localFont({
  src: [
    { path: "../fonts/PlexMono-400.woff2", weight: "400", style: "normal" },
    { path: "../fonts/PlexMono-500.woff2", weight: "500", style: "normal" },
  ],
  variable: "--font-plex-mono",
  display: "swap",
});

const title = "Sanjyot Deshpande — Engineering Portfolio";
const description =
  "Hardware by instinct. Software by intent. Embedded systems, robotics, IoT and machine learning projects by Sanjyot Deshpande, Electronics & Computer Engineering (AI/ML), DES Pune University.";

export const metadata: Metadata = {
  title,
  description,
  metadataBase: new URL("https://sanjyot-deshpande-nine.vercel.app"),
  openGraph: { title, description, type: "website", locale: "en_US" },
  twitter: { card: "summary_large_image", title, description: "Hardware by instinct. Software by intent." },
  robots: { index: true, follow: true },
};

/* Runs before first paint: skip the home intro for returning visitors (this
   browser session) and for anyone who prefers reduced motion. */
const introGate = `try{if(sessionStorage.getItem("sd-intro")==="1"||matchMedia("(prefers-reduced-motion: reduce)").matches){document.documentElement.dataset.intro="skip"}}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${plexSans.variable} ${plexMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: introGate }} />
        <noscript>
          <style>{`.intro-overlay{display:none}`}</style>
        </noscript>
      </head>
      <body className="flex min-h-full flex-col">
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
