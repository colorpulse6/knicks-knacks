import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Wordle Clone",
  description: "A word guessing game - guess the 5-letter word in 6 tries!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased`}>{children}<footer style={{ padding: "0.75rem", textAlign: "center", fontSize: "0.75rem" }}><a href="/knicks-knacks/copyright.html">© 2026 Nichalas Barnes and contributors · Copyright and licensing</a></footer></body>
    </html>
  );
}
