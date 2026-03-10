"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { getPredictionHistory, deletePrediction } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import StatisticsCard from "@/components/history/StatisticsCard";
import HistoryFilters from "@/components/history/HistoryFilters";
import HistoryTable from "@/components/history/HistoryTable";

interface HistoryItem {
  id: number;
  created_at: string;
  age: number;
  gender: string;
  bmi: number;
  hbA1c_level: number;
  blood_glucose_level: number;
  risk_level: string;
  is_diabetes: boolean;
  probability: number;
}

export default function HistoryPage() {
  const router = useRouter();
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [filterRisk, setFilterRisk] = useState<string>("");
  const [filterDiabetes, setFilterDiabetes] = useState<string>("");

  const pageSize = 10;

  const fetchHistory = async () => {
    setLoading(true);
    setError(null);
    try {
      const filters: any = {};
      if (filterRisk) filters.risk_level = filterRisk;
      if (filterDiabetes) filters.is_diabetes = filterDiabetes === "true";

      const response = await getPredictionHistory(page, pageSize, filters);
      setHistory(response.items);
      setTotal(response.total);
    } catch (err: any) {
      setError(err.message || "Gagal memuat riwayat assessment");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, [page, filterRisk, filterDiabetes]);

  const handleDelete = async (id: number) => {
    if (!confirm("Apakah Anda yakin ingin menghapus assessment ini?")) return;

    try {
      await deletePrediction(id);
      fetchHistory();
    } catch (err: any) {
      alert("Gagal menghapus assessment: " + err.message);
    }
  };

  const totalPages = Math.ceil(total / pageSize);

  const handleClearFilters = () => {
    setFilterRisk("");
    setFilterDiabetes("");
    setPage(1);
  };

  return (
    <div className="container px-4 py-8 md:px-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <Link href="/">
          <Button variant="ghost" size="sm" className="mb-4">
            ← Kembali ke Beranda
          </Button>
        </Link>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Riwayat Assessment
        </h1>
        <p className="text-gray-600">
          Lihat dan kelola semua assessment risiko diabetes yang telah Anda lakukan
        </p>
      </div>

      {/* Error Alert */}
      {error && (
        <Alert variant="destructive" className="mb-6">
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {/* Statistics Card */}
      <StatisticsCard />

      {/* Filters */}
      <HistoryFilters
        filterRisk={filterRisk}
        filterDiabetes={filterDiabetes}
        onRiskChange={(value) => {
          setFilterRisk(value);
          setPage(1);
        }}
        onDiabetesChange={(value) => {
          setFilterDiabetes(value);
          setPage(1);
        }}
        onClearFilters={handleClearFilters}
      />

      {/* History Table */}
      <Card>
        <CardHeader>
          <CardTitle>
            Riwayat Assessment {total > 0 && `(${total} total)`}
          </CardTitle>
          <CardDescription>
            {total === 0
              ? "Belum ada assessment. Mulai assessment pertama Anda!"
              : `Menampilkan ${history.length} dari ${total} assessment`}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="text-center py-12 text-gray-500">
              <div className="text-4xl mb-4">⏳</div>
              <p>Sedang memuat data...</p>
            </div>
          ) : history.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              <div className="text-6xl mb-4">📋</div>
              <p className="mb-4">Belum ada assessment. Mulai assessment pertama Anda!</p>
              <Link href="/assessment">
                <Button>Buat Assessment</Button>
              </Link>
            </div>
          ) : (
            <>
              <HistoryTable
                history={history}
                onViewDetail={(id) => router.push(`/history/${id}`)}
                onDelete={handleDelete}
              />

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex items-center justify-between mt-6">
                  <div className="text-sm text-gray-600">
                    Halaman {page} dari {totalPages}
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setPage(page - 1)}
                      disabled={page === 1}
                    >
                      ← Sebelumnya
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setPage(page + 1)}
                      disabled={page === totalPages}
                    >
                      Berikutnya →
                    </Button>
                  </div>
                </div>
              )}
            </>
          )}
        </CardContent>
      </Card>

      {/* Help Text */}
      <div className="mt-6 text-center text-sm text-gray-500">
        <p>
          💡 Tips: Anda dapat melihat detail setiap assessment untuk melihat data lengkap dan rekomendasi.
        </p>
      </div>
    </div>
  );
}
