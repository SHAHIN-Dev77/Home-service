import type { Metadata } from "next";
import { Inter } from "next/font/google"; // Use Inter as specific font
import "./globals.css";
import Providers from "@/components/Providers";
import Footer from "@/components/Footer";

import Navbar from "@/components/Navbar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "GoMrFix.com - Service Marketplace",
  description: "Find trusted service providers in Bangladesh",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>
          <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-grow bg-gray-50">
              {children}
            </main>
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  );
}
