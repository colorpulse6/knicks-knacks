import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["700"],
});

export const metadata: Metadata = {
  title: "2048 Game",
  description: "Join the tiles and get to 2048!",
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
