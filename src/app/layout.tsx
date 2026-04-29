import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pavan Hadimani | Portfolio",
  description:
    "Personal portfolio of Pavan Hadimani — Full-Stack Developer specializing in React, Next.js and Node.js.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-white text-gray-900 dark:bg-gray-950 dark:text-gray-100 antialiased font-sans">
        {children}
      </body>
    </html>
  );
}
