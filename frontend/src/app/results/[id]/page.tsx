"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { getPredictionById } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import ResultCard from "@/components/results/ResultCard";
import Recommendation from "@/components/results/Recommendation";
import InputSummary from "@/components/results/InputSummary";

export default function ResultsPage() {
  const params = useParams();
  const router = useRouter();
  const predictionId = params.id as string;

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<any>(null);

  useEffect(() => {
    async function fetchResult() {
      try {
        setLoading(true);
        setError(null);
        const data = await getPredictionById(parseInt(predictionId));
        setResult(data);
      } catch (err: any) {
        setError(err.message || "Gagal memuat hasil assessment");
      } finally {
        setLoading(false);
      }
    }

    if (predictionId) {
      fetchResult();
    }
  }, [predictionId]);

  if (loading) {
    return (
      <div className="container px-4 py-16 md:px-6 flex items-center justify-center min-h-[60vh]">
        <Card className="w-full max-w-md">
          <CardContent className="pt-8">
            <div className="text-center space-y-4">
              <div className="text-6xl animate-pulse">📊</div>
              <h2 className="text-xl font-semibold text-gray-900">
                Memuat Hasil...
              </h2>
              <p className="text-gray-600">
                Sedang mengambil data assessment Anda
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (error || !result) {
    return (
      <div className="container px-4 py-16 md:px-6 max-w-2xl mx-auto">
        <Alert variant="destructive">
          <AlertTitle>❌ Error</AlertTitle>
          <AlertDescription>
            {error || "Hasil assessment tidak ditemukan"}
          </AlertDescription>
        </Alert>
        <div className="mt-6 flex gap-4">
          <Link href="/assessment">
            <Button>Assessment Baru</Button>
          </Link>
          <Link href="/">
            <Button variant="outline">Kembali ke Beranda</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container px-4 py-8 md:px-6 max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <Link href="/assessment">
          <Button variant="ghost" size="sm" className="mb-4">
            ← Assessment Baru
          </Button>
        </Link>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Hasil Assessment Anda
        </h1>
        <p className="text-gray-600">
          Berikut adalah hasil analisis risiko diabetes berdasarkan data yang Anda input
        </p>
      </div>

      {/* Medical Disclaimer */}
      <Alert className="mb-8" variant="warning">
        <AlertTitle>⚠️ Disclaimer Medis</AlertTitle>
        <AlertDescription>
          Hasil ini hanya untuk tujuan <strong>edukasi dan screening awal</strong>.
          <strong> BUKAN</strong> pengganti diagnosis medis profesional.
          Selalu konsultasikan dengan dokter untuk diagnosis dan pengobatan yang akurat.
        </AlertDescription>
      </Alert>

      {/* Main Results Grid */}
      <div className="grid gap-6 lg:grid-cols-2 mb-8">
        {/* Result Card */}
        <ResultCard
          isDiabetes={result.is_diabetes}
          probability={result.probability}
          riskLevel={result.risk_level}
          predictionId={result.id}
        />

        {/* Recommendation */}
        <div className="flex flex-col justify-center">
          <Recommendation
            riskLevel={result.risk_level}
            isDiabetes={result.is_diabetes}
          />
        </div>
      </div>

      {/* Input Summary */}
      <InputSummary
        age={result.age}
        gender={result.gender}
        bmi={result.bmi}
        hbA1c_level={result.hbA1c_level}
        blood_glucose_level={result.blood_glucose_level}
        hypertension={result.hypertension}
        heart_disease={result.heart_disease}
        smoking_history={result.smoking_history}
      />

      {/* Action Buttons */}
      <div className="mt-8 flex flex-wrap gap-4 justify-center">
        <Link href="/history">
          <Button variant="outline" size="lg">
            📋 Lihat Riwayat Assessment
          </Button>
        </Link>
        <Link href="/assessment">
          <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
            🔄 Assessment Baru
          </Button>
        </Link>
        <Link href="/">
          <Button variant="ghost" size="lg">
            🏠 Kembali ke Beranda
          </Button>
        </Link>
      </div>

      {/* Share Info */}
      <div className="mt-8 text-center text-sm text-gray-500">
        <p>
          💡 Tips: Simpan hasil ini dan konsultasikan dengan dokter Anda untuk tindakan lebih lanjut.
        </p>
      </div>
    </div>
  );
}
