import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "700", "900"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500"],
});

export const metadata: Metadata = {
  title: "Michal Hammer",
  description:
    "Multidisciplinary Designer & Futurist. Design research, strategic thinking, and futures worth building.",
  openGraph: {
    title: "Michal Hammer",
    description: "Multidisciplinary Designer & Futurist",
    siteName: "Michal Hammer",
    locale: "en_US",
    type: "website",
    url: "https://michalhammer.com",
  },
  twitter: {
    card: "summary_large_image",
    title: "Michal Hammer",
    description: "Multidisciplinary Designer & Futurist",
  },
  metadataBase: new URL("https://michalhammer.com"),
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${dmSans.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-bg text-primary antialiased">
        {children}
      </body>
    </html>
  );
}
