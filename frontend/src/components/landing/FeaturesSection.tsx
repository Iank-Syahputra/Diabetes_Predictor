import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const features = [
  {
    icon: "🤖",
    title: "AI-Powered Analysis",
    description: "Model machine learning terlatih dengan dataset demografi dan klinis dari ribuan pasien untuk akurasi yang optimal."
  },
  {
    icon: "⚡",
    title: "Hasil Instan",
    description: "Dapatkan hasil analisis risiko dalam waktu kurang dari 100ms dengan probabilitas dan kategori risiko yang jelas."
  },
  {
    icon: "📋",
    title: "Riwayat Lengkap",
    description: "Simpan dan pantau semua assessment Anda dari waktu ke waktu dengan fitur riwayat yang terstruktur."
  },
  {
    icon: "🎯",
    title: "13 Parameter",
    description: "Analisis komprehensif menggunakan 13 parameter: usia, gender, ras, riwayat medis, dan pengukuran klinis."
  },
  {
    icon: "🔒",
    title: "Data Aman",
    description: "Data Anda disimpan dengan aman dalam database MySQL terenkripsi dengan akses yang terkontrol."
  },
  {
    icon: "💡",
    title: "Rekomendasi Personal",
    description: "Dapatkan rekomendasi kesehatan yang disesuaikan dengan tingkat risiko Anda untuk tindakan selanjutnya."
  }
];

export default function FeaturesSection() {
  return (
    <section className="py-20 bg-white">
      <div className="container px-4 md:px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Fitur Unggulan
          </h2>
          <p className="text-lg text-gray-600">
            Teknologi canggih untuk memberikan Anda penilaian risiko diabetes yang akurat dan dapat diandalkan
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <Card key={index} className="border-gray-200 hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="text-4xl mb-4">{feature.icon}</div>
                <CardTitle className="text-xl">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base text-gray-600">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
