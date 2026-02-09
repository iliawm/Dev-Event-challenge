import type { Metadata } from "next";
import { Schibsted_Grotesk ,Martian_Mono } from "next/font/google";
import "./globals.css";
import LightRays from "@/components/LightRays";
import Navbar from "@/components/Navbar";

const geistSans = Schibsted_Grotesk({
  variable: "--font-Schibsted_Grotesk",
  subsets: ["latin"],
});

const geistMono = Martian_Mono ({
  variable: "--font-Martian_Mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "dev event challenge",
  description: "some thing to write",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen`}
      >
      <Navbar/>
      <div className={"absolute inset-0 top-0 z-[-1] min-h-screen"}>
          <LightRays
              raysOrigin="top-center-offset"
              raysColor="#5dfeca"
              raysSpeed={0.5}
              lightSpread={0.9}
              rayLength={1.4}
              followMouse={true}
              mouseInfluence={0.02}
              noiseAmount={0}
              distortion={0.01}
              className="custom-rays"
              pulsating={false}
              fadeDistance={1}
              saturation={1}
          />
      </div>
<main>
        {children}
</main>
</body>
    </html>
  );
}
