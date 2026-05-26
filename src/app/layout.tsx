import type { Metadata } from "next";
import { Outfit, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Tensure | Next-Gen Platform Engineering & AI MLOps Infrastructure",
  description: "Eliminate console chaos and deploy zero-downtime, compliant software in minutes with North America top 3% Google Cloud Premier Partner Tensure.",
  keywords: ["Platform Engineering", "GitOps", "MLOps", "AI Infrastructure", "Kubernetes", "Spanner", "Google Cloud", "AWS"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${jetbrainsMono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground transition-colors duration-500 font-sans">
        {children}
      </body>
    </html>
  );
}
