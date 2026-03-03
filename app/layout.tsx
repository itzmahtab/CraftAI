import type { Metadata } from "next";
import { Rubik } from "next/font/google";
import "./globals.css";

const appFont = Rubik({
  subsets: ["latin"],
  variable: "--font-rubik",
});

export const metadata: Metadata = {
  title: "UI/Ux Generator App",
  description: "Generate UI/Ux designs with AI",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body 
      className={`${appFont.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
