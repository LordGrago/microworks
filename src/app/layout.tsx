import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Microworks",
  description: "A platform to publish your micro projects",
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
