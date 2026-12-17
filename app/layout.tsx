import type { Metadata } from "next";
import { Manrope, Space_Grotesk } from "next/font/google";
import { NuqsAdapter } from "nuqs/adapters/next/app";
import { DemoBanner } from "@/src/components/demo-banner";
import { MotionProvider } from "@/src/components/motion/motion-provider";
import { demoBannerDismissedScript } from "@/src/config/site";
import "./globals.css";

// next/font adds size-adjusted local fallbacks (adjustFontFallback) so the
// swap from fallback to web font does not shift layout.
const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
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
      className={`${manrope.variable} ${spaceGrotesk.variable} h-full antialiased`}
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
