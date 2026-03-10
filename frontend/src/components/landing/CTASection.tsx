import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function CTASection() {
  return (
    <section className="py-20 bg-gradient-to-br from-blue-600 to-cyan-600">
      <div className="container px-4 md:px-6">
        <Card className="bg-white/10 backdrop-blur-sm border-white/20">
          <CardContent className="py-16 px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Siap untuk Mengecek Risiko Diabetes Anda?
            </h2>
            <p className="text-lg text-blue-100 mb-8 max-w-2xl mx-auto">
              Mulai assessment sekarang hanya dengan mengisi 13 parameter kesehatan. 
              Proses cepat, hasil instan, dan rekomendasi yang dapat Anda percayai.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/assessment">
                <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50">
                  🚀 Mulai Assessment Gratis
                </Button>
              </Link>
              <Link href="/history">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                  Lihat Riwayat Assessment
                </Button>
              </Link>
            </div>
            
            {/* Trust indicators */}
            <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6 text-white/80">
              <div className="text-center">
                <div className="text-2xl font-bold text-white">13+</div>
                <div className="text-sm">Parameter Kesehatan</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-white">&lt;100ms</div>
                <div className="text-sm">Waktu Pemrosesan</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-white">24/7</div>
                <div className="text-sm">Akses Kapan Saja</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-white">100%</div>
                <div className="text-sm">Aman & Privat</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
