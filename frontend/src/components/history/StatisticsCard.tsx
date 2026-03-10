import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getPredictionStats } from "@/lib/api";
import { useEffect, useState } from "react";

export default function StatisticsCard() {
  const [stats, setStats] = useState({
    total_predictions: 0,
    diabetes_detected: 0,
    diabetes_rate: 0,
    low_risk: 0,
    medium_risk: 0,
    high_risk: 0,
    avg_probability: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStats() {
      try {
        const data = await getPredictionStats();
        setStats(data);
      } catch (error) {
        console.error("Failed to fetch stats:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchStats();
  }, []);

  if (loading || stats.total_predictions === 0) {
    return null;
  }

  const statCards = [
    {
      label: "Total Assessment",
      value: stats.total_predictions,
      icon: "📊",
      color: "text-blue-600 bg-blue-50",
    },
    {
      label: "Diabetes Terdeteksi",
      value: stats.diabetes_detected,
      subtext: `${stats.diabetes_rate.toFixed(1)}% dari total`,
      icon: "⚠️",
      color: "text-red-600 bg-red-50",
    },
    {
      label: "Risiko Rendah",
      value: stats.low_risk,
      icon: "🟢",
      color: "text-green-600 bg-green-50",
    },
    {
      label: "Risiko Sedang",
      value: stats.medium_risk,
      icon: "🟡",
      color: "text-yellow-600 bg-yellow-50",
    },
    {
      label: "Risiko Tinggi",
      value: stats.high_risk,
      icon: "🔴",
      color: "text-red-600 bg-red-50",
    },
    {
      label: "Rata-rata Probabilitas",
      value: `${stats.avg_probability.toFixed(1)}%`,
      icon: "📈",
      color: "text-purple-600 bg-purple-50",
    },
  ];

  return (
    <Card className="mb-6">
      <CardHeader>
        <CardTitle className="text-lg">📈 Statistik Ringkas</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {statCards.map((stat, index) => (
            <div key={index} className={`${stat.color} rounded-lg p-4 text-center`}>
              <div className="text-2xl mb-2">{stat.icon}</div>
              <div className="text-2xl font-bold">{stat.value}</div>
              <div className="text-xs mt-1 opacity-80">{stat.label}</div>
              {stat.subtext && (
                <div className="text-xs mt-1 opacity-60">{stat.subtext}</div>
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
