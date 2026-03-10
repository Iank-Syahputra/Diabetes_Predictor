import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

interface ResultCardProps {
  isDiabetes: boolean;
  probability: number;
  riskLevel: string;
  predictionId?: number;
}

export default function ResultCard({ isDiabetes, probability, riskLevel, predictionId }: ResultCardProps) {
  const probabilityPercent = Math.round(probability * 100);

  const getRiskBgColor = (level: string) => {
    switch (level) {
      case "Low":
        return "bg-green-500";
      case "Medium":
        return "bg-yellow-500";
      case "High":
        return "bg-red-500";
      default:
        return "bg-gray-500";
    }
  };

  const getRiskTextColor = (level: string) => {
    switch (level) {
      case "Low":
        return "text-green-600";
      case "Medium":
        return "text-yellow-600";
      case "High":
        return "text-red-600";
      default:
        return "text-gray-600";
    }
  };

  const getStatusColor = () => {
    return isDiabetes ? "text-red-600" : "text-green-600";
  };

  const getStatusIcon = () => {
    return isDiabetes ? "⚠️" : "✅";
  };

  const getStatusText = () => {
    return isDiabetes ? "Diabetes Terdeteksi" : "Tidak Terdeteksi Diabetes";
  };

  return (
    <Card className="border-2">
      <CardHeader className="text-center pb-2">
        <CardTitle className="text-2xl">Hasil Assessment</CardTitle>
        <CardDescription>
          Hasil analisis risiko diabetes Anda
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Diabetes Status */}
        <div className={`text-center p-6 rounded-lg ${isDiabetes ? "bg-red-50" : "bg-green-50"}`}>
          <div className="text-5xl mb-3">{getStatusIcon()}</div>
          <div className={`text-2xl font-bold ${getStatusColor()}`}>
            {getStatusText()}
          </div>
        </div>

        {/* Risk Level Badge */}
        <div className="text-center">
          <div className="text-sm text-gray-600 mb-2">Tingkat Risiko</div>
          <div
            className={`inline-block px-6 py-3 rounded-full font-bold text-lg ${getRiskTextColor(riskLevel)}`}
          >
            {riskLevel === "Low" ? "🟢 Rendah" : riskLevel === "Medium" ? "🟡 Sedang" : "🔴 Tinggi"}
          </div>
        </div>

        {/* Probability Progress */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Probabilitas Risiko</span>
            <span className="font-bold text-gray-900">{probabilityPercent}%</span>
          </div>
          <div className="h-4 bg-gray-100 rounded-full overflow-hidden">
            <div
              className={`h-full transition-all duration-500 ${getRiskBgColor(riskLevel)}`}
              style={{ width: `${probabilityPercent}%` }}
            ></div>
          </div>
        </div>

        {/* Prediction ID */}
        {predictionId && (
          <div className="text-center text-xs text-gray-500 pt-4 border-t">
            ID Prediksi: #{predictionId}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
