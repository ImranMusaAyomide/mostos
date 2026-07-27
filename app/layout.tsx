import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import HeroSection from "../Components/HeroSection";
import Welcome from "../Components/Welcome";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Montos",
  description: "Pushing the Pixel with montos agency",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${montserrat.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <HeroSection />
        <Welcome />
        {children}
      </body>
    </html>
  );
}
