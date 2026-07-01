import "./globals.css";
import { Cabin } from "next/font/google";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import Script from "next/script";

const cabin = Cabin({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${cabin.className} bg-black text-white`}>
        <Navbar />

        {children}

        <Footer />

        {/* ✅ PANNELLUM SCRIPT (CLIENT ONLY) */}
        <Script
          src="https://cdn.jsdelivr.net/npm/pannellum@2.5.6/build/pannellum.js"
          strategy="beforeInteractive"
        />
      </body>
    </html>
  );
}
