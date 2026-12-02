import type { Metadata } from "next";
import { Inter_Tight, Overpass_Mono } from "next/font/google";
import "./globals.css";

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
});

const overpassMono = Overpass_Mono({
  variable: "--font-overpass-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.serazy.dev"),
  title: "Tanvir Hasan Serazy - Software Engineer Portfolio",
  description:
    "Personal portfolio of Tanvir Hasan Serazy, a software engineer specializing in web development and design. Showcasing projects, skills, and experience in creating innovative web solutions.",
  applicationName: "Serazy",
  creator: "Tanvir Hasan Serazy",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Tanvir Hasan Serazy - Software Engineer Portfolio",
    description: "Front-end Engineer. Problem Solver. Experience Builder.",
    url: "https://www.serazy.dev",
    siteName: "Serazy",
    images: ["/images/og-image.png"],
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${interTight.variable} ${overpassMono.variable} h-full antialiased`}
    >
      <body className="min-h-full font-sans">
        <noscript>
          <style>{`[data-anim],[data-reveal]{visibility:visible!important}`}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
