import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t bg-gray-50">
      <div className="container px-4 py-8 md:px-6">
        {/* Medical Disclaimer */}
        <div className="mb-8 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <div className="flex items-start space-x-3">
            <span className="text-2xl">⚠️</span>
            <div>
              <h3 className="font-semibold text-yellow-800 mb-1">
                Disclaimer Medis
              </h3>
              <p className="text-sm text-yellow-700">
                Aplikasi ini hanya untuk tujuan <strong>edukasi dan screening awal</strong>. 
                Hasil yang ditampilkan <strong>BUKAN</strong> pengganti diagnosis medis profesional. 
                Selalu konsultasikan dengan dokter atau tenaga kesehatan profesional untuk diagnosis 
                dan pengobatan yang akurat.
              </p>
            </div>
          </div>
        </div>

        {/* Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About */}
          <div>
            <h4 className="font-semibold mb-3 flex items-center">
              <span className="text-2xl mr-2">🩺</span>
              Diabetes Predictor
            </h4>
            <p className="text-sm text-gray-600">
              Aplikasi web berbasis AI untuk penilaian risiko diabetes menggunakan 
              model machine learning demografi.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-3">Tautan Cepat</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="text-gray-600 hover:text-blue-600 transition-colors">
                  Beranda
                </Link>
              </li>
              <li>
                <Link href="/assessment" className="text-gray-600 hover:text-blue-600 transition-colors">
                  Assessment
                </Link>
              </li>
              <li>
                <Link href="/history" className="text-gray-600 hover:text-blue-600 transition-colors">
                  Riwayat
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Info */}
          <div>
            <h4 className="font-semibold mb-3">Informasi</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>📍 Untuk keperluan edukasi</li>
              <li>🔒 Data Anda tersimpan dengan aman</li>
              <li>⚡ Hasil instan &lt;100ms</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 pt-6 border-t text-center text-sm text-gray-500">
          <p>
            &copy; {currentYear} Diabetes Risk Predictor. Dibuat untuk tujuan edukasi.
          </p>
          <p className="mt-2">
            Versi 2.0 | Berdasarkan model diabetes_demografi_lifecycle.ipynb
          </p>
        </div>
      </div>
    </footer>
  );
}
