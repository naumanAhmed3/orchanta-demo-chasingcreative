import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Chasing Creative Productions AI — Shopify store connector concept",
  description:
    "A concept preview by Orchanta of a rock-solid, review-ready Shopify store connector for Chasing Creative Productions AI.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
