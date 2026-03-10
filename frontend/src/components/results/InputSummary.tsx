import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface InputSummaryProps {
  age: number;
  gender: string;
  bmi: number;
  hbA1c_level: number;
  blood_glucose_level: number;
  hypertension: boolean;
  heart_disease: boolean;
  smoking_history: string;
}

export default function InputSummary({
  age,
  gender,
  bmi,
  hbA1c_level,
  blood_glucose_level,
  hypertension,
  heart_disease,
  smoking_history,
}: InputSummaryProps) {
  const formatValue = (value: any, type: string) => {
    if (type === "boolean") {
      return value ? "Ya" : "Tidak";
    }
    if (type === "number") {
      if (typeof value === "number") {
        return Number.isInteger(value) ? value.toString() : value.toFixed(1);
      }
      return value;
    }
    return value;
  };

  const inputs = [
    { label: "Usia", value: age, unit: "tahun" },
    { label: "Jenis Kelamin", value: gender === "Male" ? "Laki-laki" : "Perempuan", unit: "" },
    { label: "BMI", value: bmi.toFixed(1), unit: "kg/m²" },
    { label: "HbA1c", value: hbA1c_level.toFixed(1), unit: "%" },
    { label: "Glukosa Darah", value: blood_glucose_level, unit: "mg/dL" },
    { label: "Hipertensi", value: formatValue(hypertension, "boolean"), unit: "" },
    { label: "Penyakit Jantung", value: formatValue(heart_disease, "boolean"), unit: "" },
    { label: "Riwayat Merokok", value: smoking_history === "never" ? "Tidak Pernah" : smoking_history === "current" ? "Perokok Aktif" : smoking_history === "former" ? "Mantan Perokok" : "Tidak Ada Informasi", unit: "" },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">📋 Data yang Diinput</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {inputs.map((item, index) => (
            <div key={index} className="space-y-1">
              <div className="text-xs text-gray-500">{item.label}</div>
              <div className="text-sm font-semibold text-gray-900">
                {item.value}
                {item.unit && <span className="text-xs text-gray-500 ml-1">{item.unit}</span>}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
