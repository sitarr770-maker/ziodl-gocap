import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Human Verification",
  description: "Please verify to continue",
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
