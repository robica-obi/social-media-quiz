import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Care e jobul tău în Social Media? | Quiz Interactiv",
  description: "Descoperă ce rol în social media ți se potrivește: Content Creator, Social Media Manager, Media Buyer sau Strategist",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ro">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
