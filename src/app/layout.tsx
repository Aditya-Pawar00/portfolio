import type { Metadata } from "next";
import { Space_Grotesk, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Aditya Pawar — AI, Computer Vision & Systems Engineer",
  description:
    "Interactive developer portfolio of Aditya Pawar (B.E. AI & DS '28, Pune). Computer Vision, FastAPI systems, Three.js, Full-Stack PWAs, and Embedded IoT.",
  keywords: [
    "Aditya Pawar",
    "Aditya-Pawar00",
    "AI Engineer Pune",
    "Computer Vision Portfolio",
    "FastAPI",
    "Next.js",
    "YOLOv8",
    "MediaPipe",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="min-h-screen bg-[#07080a] text-[#f4f4f5] antialiased selection:bg-amber-500/30">
        {children}
      </body>
    </html>
  );
}
