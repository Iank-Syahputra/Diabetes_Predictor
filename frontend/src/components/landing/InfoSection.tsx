import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Card, CardContent } from "@/components/ui/card";

export default function InfoSection() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container px-4 md:px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Bagaimana Cara Kerjanya?
          </h2>
          <p className="text-lg text-gray-600">
            Proses assessment yang sederhana dan cepat dalam 3 langkah mudah
          </p>
        </div>

        {/* Steps */}
        <div className="grid gap-8 md:grid-cols-3 mb-12">
          {/* Step 1 */}
          <Card className="border-gray-200 hover:shadow-lg transition-shadow">
            <CardContent className="pt-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-blue-600">1</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">Isi Form Assessment</h3>
                <p className="text-gray-600">
                  Masukkan 13 parameter kesehatan termasuk data demografi, riwayat medis, 
                  dan pengukuran klinis Anda.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Step 2 */}
          <Card className="border-gray-200 hover:shadow-lg transition-shadow">
            <CardContent className="pt-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-cyan-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-cyan-600">2</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">AI Memproses Data</h3>
                <p className="text-gray-600">
                  Model machine learning kami menganalisis data Anda dalam waktu kurang dari 100ms 
                  untuk menentukan tingkat risiko.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Step 3 */}
          <Card className="border-gray-200 hover:shadow-lg transition-shadow">
            <CardContent className="pt-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-green-600">3</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">Dapatkan Hasil</h3>
                <p className="text-gray-600">
                  Lihat hasil assessment dengan kategori risiko dan rekomendasi kesehatan 
                  yang dipersonalisasi untuk Anda.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Medical Disclaimer */}
        <div className="max-w-4xl mx-auto">
          <Alert variant="warning" className="bg-yellow-50 border-yellow-200">
            <AlertTitle className="text-yellow-800 flex items-center">
              <span className="mr-2">⚠️</span>
              Penting untuk Diketahui
            </AlertTitle>
            <AlertDescription className="text-yellow-700 mt-2">
              <p className="mb-2">
                Aplikasi ini hanya untuk tujuan <strong>edukasi dan screening awal</strong>. 
                Hasil yang ditampilkan <strong>BUKAN</strong> pengganti diagnosis medis profesional.
              </p>
              <p>
                <strong>Selalu konsultasikan dengan dokter</strong> atau tenaga kesehatan profesional 
                untuk diagnosis yang akurat dan rencana pengobatan yang tepat.
              </p>
            </AlertDescription>
          </Alert>
        </div>
      </div>
    </section>
  );
}
