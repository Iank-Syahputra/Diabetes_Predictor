"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function ProcessingPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState("Memproses data Anda...");

  // Simulasi progress loading
  useEffect(() => {
    const stages = [
      { progress: 20, status: "Mengvalidasi data..." },
      { progress: 40, status: "Menganalisis parameter demografi..." },
      { progress: 60, status: "Memproses riwayat medis..." },
      { progress: 80, status: "Menghitung risiko diabetes..." },
      { progress: 100, status: "Menyiapkan hasil..." },
    ];

    let currentStage = 0;

    const interval = setInterval(() => {
      if (currentStage < stages.length) {
        const stage = stages[currentStage];
        setProgress(stage.progress);
        setStatus(stage.status);
        currentStage++;
      } else {
        clearInterval(interval);
        // Redirect otomatis ke halaman hasil setelah loading selesai
        const predictionId = searchParams.get("id");
        if (predictionId) {
          setTimeout(() => {
            router.push(`/results/${predictionId}`);
          }, 500);
        }
      }
    }, 400); // Total ~2.4 detik untuk semua stage

    return () => clearInterval(interval);
  }, [router, searchParams]);

  return (
    <div className="container px-4 py-16 md:px-6 flex items-center justify-center min-h-[80vh]">
      <Card className="w-full max-w-md">
        <CardContent className="pt-8">
          <div className="text-center space-y-6">
            {/* Loading Icon */}
            <div className="relative w-24 h-24 mx-auto">
              <div className="absolute inset-0 border-4 border-gray-200 rounded-full"></div>
              <div 
                className="absolute inset-0 border-4 border-blue-600 rounded-full border-t-transparent animate-spin"
                style={{ animationDuration: "1s" }}
              ></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-3xl">🔬</span>
              </div>
            </div>

            {/* Title */}
            <div>
              <h1 className="text-2xl font-bold text-gray-900 mb-2">
                Sedang Menganalisis
              </h1>
              <p className="text-gray-600">
                Model AI kami sedang memproses data kesehatan Anda
              </p>
            </div>

            {/* Progress Bar */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">{status}</span>
                <span className="font-medium text-blue-600">{progress}%</span>
              </div>
              <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full transition-all duration-300 ease-out"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
            </div>

            {/* Info Cards */}
            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="bg-blue-50 rounded-lg p-3 text-center">
                <div className="text-2xl font-bold text-blue-600">&lt;100ms</div>
                <div className="text-xs text-gray-600">Waktu Proses</div>
              </div>
              <div className="bg-green-50 rounded-lg p-3 text-center">
                <div className="text-2xl font-bold text-green-600">13</div>
                <div className="text-xs text-gray-600">Parameter</div>
              </div>
            </div>

            {/* Manual Redirect Link */}
            <div className="pt-4">
              <p className="text-sm text-gray-500 mb-3">
                Atau tunggu, Anda akan diarahkan otomatis...
              </p>
              <Link href="/">
                <Button variant="outline" size="sm">
                  Kembali ke Beranda
                </Button>
              </Link>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
