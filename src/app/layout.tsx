import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Webodynamics | Modern Digital Experiences & Web Development Agency",
  description:
    "Fast, responsive websites that help businesses grow, build trust, and convert visitors into customers. Apple-inspired minimalism & luxury web engineering.",
  keywords: [
    "Web Development Agency",
    "Next.js Websites",
    "React.js Websites",
    "Luxury Web Design",
    "E-commerce Development",
    "Webodynamics",
    "UI/UX Engineering",
    "SEO Optimization",
  ],
  openGraph: {
    title: "Webodynamics | Modern Digital Experiences",
    description:
      "Fast, responsive websites that help businesses grow, build trust, and convert visitors into customers.",
    url: "https://webodynamics.com",
    siteName: "Webodynamics",
    images: [
      {
        url: "/mockup_saas.png",
        width: 1200,
        height: 630,
        alt: "Webodynamics Digital Experiences",
      },
    ],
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
      className={`${inter.variable} ${outfit.variable} dark scroll-smooth h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#0B0F19] text-white selection:bg-[#3B82F6]/30 selection:text-[#22D3EE] font-sans overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
