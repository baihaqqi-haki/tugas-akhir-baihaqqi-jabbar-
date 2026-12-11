
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "STONE ISLAND | Research & Innovation",
  description: "Explore the Stone Island fashion collection.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
