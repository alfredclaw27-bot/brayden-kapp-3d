import type { Metadata } from "next";
import { Inter, Syne } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const syne = Syne({ subsets: ["latin"], variable: "--font-syne" });

export const metadata: Metadata = {
  title: "Brayden Kapp 3D Prints — Custom 3D Printing in Clayton",
  description:
    "Custom 3D printing for the Clayton area. Browse open-source designs from Thingiverse and Printables, or bring your own idea. Fast turnaround, professional quality.",
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🖨️</text></svg>",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${syne.variable} font-sans antialiased`}
        style={{
          "--bg": "#0d0d12",
          "--bg-secondary": "#13131a",
          "--card": "#18181f",
          "--border": "#2a2a3a",
          "--text": "#f0f0f5",
          "--text-secondary": "#8888a0",
          "--accent": "#a855f7",
          "--accent-hover": "#c084fc",
        } as React.CSSProperties}
      >
        {children}
      </body>
    </html>
  );
}
