import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function HeroSection() {
  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 via-cyan-50 to-white">
      <div className="container px-4 md:px-6">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12 items-center">
          {/* Left Content - Text */}
          <div className="space-y-6">
            <div className="inline-flex items-center rounded-full bg-blue-100 px-4 py-2 text-sm font-medium text-blue-700">
              🩺 AI-Powered Health Screening
            </div>
            
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl text-gray-900">
              Deteksi Dini Risiko{" "}
              <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                Diabetes
              </span>{" "}
              dengan AI
            </h1>
            
            <p className="text-lg text-gray-600 leading-relaxed">
              Aplikasi berbasis kecerdasan buatan untuk penilaian risiko diabetes 
              menggunakan 13 parameter demografi dan klinis. Dapatkan hasil instan 
              dengan rekomendasi kesehatan yang dipersonalisasi.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/assessment">
                <Button size="lg" className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white">
                  🚀 Mulai Assessment Sekarang
                </Button>
              </Link>
              <Link href="/history">
                <Button size="lg" variant="outline" className="w-full sm:w-auto">
                  Lihat Riwayat
                </Button>
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600">13</div>
                <div className="text-sm text-gray-600">Parameter</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600">&lt;100ms</div>
                <div className="text-sm text-gray-600">Hasil Instan</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600">24/7</div>
                <div className="text-sm text-gray-600">Akses Kapan Saja</div>
              </div>
            </div>
          </div>

          {/* Right Content - Illustration */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              {/* Background decoration */}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-200 to-cyan-200 rounded-3xl blur-3xl opacity-30"></div>
              
              {/* Main card */}
              <div className="relative bg-white rounded-3xl shadow-2xl p-8 max-w-md">
                <div className="space-y-6">
                  {/* Header */}
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                      <span className="text-2xl">📊</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Risk Assessment</h3>
                      <p className="text-sm text-gray-500">Analisis AI</p>
                    </div>
                  </div>

                  {/* Progress indicator */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Analisis Risiko</span>
                      <span className="font-medium text-blue-600">100%</span>
                    </div>
                    <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full"></div>
                    </div>
                  </div>

                  {/* Result mockup */}
                  <div className="bg-green-50 border border-green-200 rounded-xl p-4">
                    <div className="flex items-center space-x-2 mb-2">
                      <span className="text-2xl">✅</span>
                      <span className="font-semibold text-green-800">Risiko Rendah</span>
                    </div>
                    <p className="text-sm text-green-700">
                      Risiko diabetes Anda rendah. Terus pertahankan gaya hidup sehat!
                    </p>
                  </div>

                  {/* Features list */}
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <span className="text-green-500">✓</span>
                      <span>Analisis 13 parameter kesehatan</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <span className="text-green-500">✓</span>
                      <span>Model AI terlatih secara ilmiah</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <span className="text-green-500">✓</span>
                      <span>Rekomendasi personal</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
