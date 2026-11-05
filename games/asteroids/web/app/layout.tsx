import type { Metadata } from "next";
import { Space_Mono } from "next/font/google";
import "./globals.css";

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "Asteroids",
  description: "Classic Asteroids arcade game - destroy asteroids and survive!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${spaceMono.variable} antialiased font-mono`}>
        {children}
      <footer style={{ padding: "0.75rem", textAlign: "center", fontSize: "0.75rem" }}><a href="/knicks-knacks/copyright.html">© 2026 Nichalas Barnes and contributors · Copyright and licensing</a></footer></body>
    </html>
  );
}
