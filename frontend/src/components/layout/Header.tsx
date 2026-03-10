"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";

export default function Header() {
  const pathname = usePathname();

  const isActive = (path: string) => {
    return pathname === path;
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="container flex h-16 items-center justify-between px-4 md:px-6">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2">
          <span className="text-2xl">🩺</span>
          <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
            Diabetes Predictor
          </span>
        </Link>

        {/* Navigation */}
        <nav className="hidden md:flex items-center space-x-6">
          <Link
            href="/"
            className={`text-sm font-medium transition-colors hover:text-blue-600 ${
              isActive("/") ? "text-blue-600" : "text-gray-600"
            }`}
          >
            Beranda
          </Link>
          <Link
            href="/assessment"
            className={`text-sm font-medium transition-colors hover:text-blue-600 ${
              isActive("/assessment") ? "text-blue-600" : "text-gray-600"
            }`}
          >
            Assessment
          </Link>
          <Link
            href="/history"
            className={`text-sm font-medium transition-colors hover:text-blue-600 ${
              isActive("/history") ? "text-blue-600" : "text-gray-600"
            }`}
          >
            Riwayat
          </Link>
        </nav>

        {/* CTA Button */}
        <div className="flex items-center space-x-4">
          <Link href="/assessment">
            <Button className="bg-blue-600 hover:bg-blue-700 text-white">
              Mulai Assessment
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
