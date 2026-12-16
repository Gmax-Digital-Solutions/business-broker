import type { Metadata } from "next";
import { Hanken_Grotesk, IBM_Plex_Mono, Newsreader } from "next/font/google";
import { NuqsAdapter } from "nuqs/adapters/next/app";
import { DemoBanner } from "@/src/components/demo-banner";
import { MotionProvider } from "@/src/components/motion/motion-provider";
import { demoBannerDismissedScript } from "@/src/config/site";
import "./globals.css";

// next/font adds size-adjusted local fallbacks (adjustFontFallback) so the
// swap from fallback to web font does not shift layout.
const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  display: "swap",
});

const hankenGrotesk = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: "500",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Palmgate Business Advisors | Southwest Florida M&A Advisory",
  description:
    "Confidential business sales, acquisitions, and commercial advisory across Southwest Florida.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${hankenGrotesk.variable} ${plexMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{ __html: demoBannerDismissedScript }}
        />
      </head>
      <body className="flex min-h-full flex-col">
        <DemoBanner />
        <NuqsAdapter>{children}</NuqsAdapter>
        <MotionProvider />
      </body>
    </html>
  );
}
