import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

interface RecommendationProps {
  riskLevel: string;
  isDiabetes: boolean;
}

export default function Recommendation({ riskLevel, isDiabetes }: RecommendationProps) {
  const getRecommendation = () => {
    if (isDiabetes) {
      return {
        icon: "🚨",
        title: "Segera Konsultasi Dokter",
        message:
          "Hasil assessment menunjukkan risiko diabetes yang tinggi. Segera konsultasikan dengan dokter atau spesialis endokrin untuk diagnosis lebih lanjut dan rencana pengobatan yang tepat.",
        variant: "destructive" as const,
      };
    }

    switch (riskLevel) {
      case "Low":
        return {
          icon: "💚",
          title: "Pertahankan Gaya Hidup Sehat",
          message:
            "Risiko diabetes Anda rendah. Terus pertahankan gaya hidup sehat dengan pola makan seimbang, olahraga teratur, dan pemeriksaan kesehatan berkala.",
          variant: "success" as const,
        };
      case "Medium":
        return {
          icon: "⚠️",
          title: "Tingkatkan Kewaspadaan",
          message:
            "Risiko diabetes Anda sedang. Pertimbangkan untuk konsultasi dengan dokter, tingkatkan aktivitas fisik, perhatikan pola makan, dan lakukan pemeriksaan gula darah secara berkala.",
          variant: "warning" as const,
        };
      case "High":
        return {
          icon: "🔴",
          title: "Risiko Tinggi - Segera Bertindak",
          message:
            "Risiko diabetes Anda tinggi. Sangat disarankan untuk segera berkonsultasi dengan dokter untuk pemeriksaan lebih lanjut dan mendapatkan rekomendasi penanganan yang tepat.",
          variant: "destructive" as const,
        };
      default:
        return {
          icon: "ℹ️",
          title: "Informasi",
          message:
            "Terima kasih telah melakukan assessment. Jaga kesehatan Anda dan lakukan pemeriksaan berkala.",
          variant: "default" as const,
        };
    }
  };

  const recommendation = getRecommendation();

  return (
    <Alert variant={recommendation.variant} className="border-l-4">
      <AlertTitle className="text-lg flex items-center">
        <span className="mr-2 text-2xl">{recommendation.icon}</span>
        {recommendation.title}
      </AlertTitle>
      <AlertDescription className="mt-2 text-base">
        {recommendation.message}
      </AlertDescription>
    </Alert>
  );
}
