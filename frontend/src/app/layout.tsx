import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Diabetes Risk Predictor - AI-Powered Health Screening",
  description: "Aplikasi berbasis AI untuk penilaian risiko diabetes menggunakan model machine learning demografi. Dapatkan hasil instan dengan rekomendasi kesehatan yang dipersonalisasi.",
  keywords: ["diabetes", "kesehatan", "AI", "screening medis", "penilaian risiko"],
  authors: [{ name: "Diabetes Predictor Team" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className={`${inter.className} flex flex-col min-h-screen`}>
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
