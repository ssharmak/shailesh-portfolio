import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { DM_Mono, DM_Sans, Manrope } from "next/font/google";
import "./globals.css";

// Load Google Fonts via next/font for zero layout shift and automatic optimization
const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Shailesh Sharma K | Backend-focused Full-Stack Developer",
  description:
    "Portfolio of Shailesh Sharma K, a backend-focused full-stack developer working with TypeScript, NestJS, Node.js, PostgreSQL, MongoDB, and React.",
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: "Shailesh Sharma K | Developer Portfolio",
    description: "Backend-focused Full-Stack Developer",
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
      className={`${dmSans.variable} ${dmMono.variable} ${manrope.variable}`}
      suppressHydrationWarning
    >
      <body suppressHydrationWarning>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
