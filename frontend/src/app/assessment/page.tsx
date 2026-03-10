"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { predictionSchema, type PredictionFormData } from "@/lib/validations";
import { createPrediction } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import Link from "next/link";

export default function AssessmentPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    control,
    watch,
    reset,
    formState: { errors },
  } = useForm<PredictionFormData>({
    resolver: zodResolver(predictionSchema),
    defaultValues: {
      age: 0,
      gender: "Male",
      race_african_american: 0,
      race_asian: 0,
      race_caucasian: 0,
      race_hispanic: 0,
      race_other: 0,
      hypertension: 0,
      heart_disease: 0,
      smoking_history: "never",
      bmi: 0,
      hbA1c_level: 0,
      blood_glucose_level: 0,
    },
  });

  const raceValues = watch([
    "race_african_american",
    "race_asian",
    "race_caucasian",
    "race_hispanic",
    "race_other",
  ]);

  const handleRaceChange = (index: number, value: number) => {
    const newValues = raceValues.map((v, i) => (i === index ? value : 0));
    newValues.forEach((v, i) => {
      const fieldName = [
        "race_african_american",
        "race_asian",
        "race_caucasian",
        "race_hispanic",
        "race_other",
      ][i];
      (register(fieldName as any).onChange as any)({ target: { value: v } });
    });
  };

  const onSubmit = async (data: PredictionFormData) => {
    setLoading(true);
    setError(null);

    try {
      const response = await createPrediction(data);
      // Redirect ke halaman processing dengan ID prediksi sebagai query param
      router.push(`/processing?id=${response.prediction_id}`);
    } catch (err: any) {
      setError(err.message || "Gagal membuat prediksi. Silakan coba lagi.");
      setLoading(false);
    }
  };

  const handleReset = () => {
    reset({
      age: 0,
      gender: "Male",
      race_african_american: 0,
      race_asian: 0,
      race_caucasian: 0,
      race_hispanic: 0,
      race_other: 0,
      hypertension: 0,
      heart_disease: 0,
      smoking_history: "never",
      bmi: 0,
      hbA1c_level: 0,
      blood_glucose_level: 0,
    });
    setError(null);
  };

  return (
    <div className="container px-4 py-8 md:px-6 max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <Link href="/">
          <Button variant="ghost" size="sm" className="mb-4">
            ← Kembali ke Beranda
          </Button>
        </Link>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Assessment Risiko Diabetes
        </h1>
        <p className="text-gray-600">
          Isi form berikut dengan data kesehatan Anda untuk mendapatkan analisis risiko diabetes
        </p>
      </div>

      {/* Medical Disclaimer */}
      <Alert className="mb-8" variant="warning">
        <AlertTitle>⚠️ Disclaimer Medis</AlertTitle>
        <AlertDescription>
          Alat ini hanya untuk tujuan <strong>edukasi dan screening awal</strong>.
          Hasil BUKAN pengganti diagnosis medis profesional.
          Selalu konsultasikan dengan dokter untuk diagnosis dan pengobatan yang akurat.
        </AlertDescription>
      </Alert>

      {/* Assessment Form */}
      <Card>
        <CardHeader>
          <CardTitle>Form Assessment Kesehatan</CardTitle>
          <CardDescription>
            Masukkan 13 parameter demografi dan klinis Anda
          </CardDescription>
        </CardHeader>
        <CardContent>
          {error && (
            <Alert variant="destructive" className="mb-6">
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Data Demografi Section */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">
                📊 Data Demografi
              </h3>

              <div className="grid gap-4 md:grid-cols-2">
                {/* Age */}
                <div>
                  <Label htmlFor="age">Usia (tahun)</Label>
                  <Input
                    id="age"
                    type="number"
                    min={0}
                    max={120}
                    placeholder="Contoh: 45"
                    {...register("age", { valueAsNumber: true })}
                  />
                  {errors.age && (
                    <p className="text-sm text-red-600 mt-1">{errors.age.message}</p>
                  )}
                </div>

                {/* Gender */}
                <div>
                  <Label htmlFor="gender">Jenis Kelamin</Label>
                  <Controller
                    name="gender"
                    control={control}
                    render={({ field }) => (
                      <Select id="gender" {...field}>
                        <option value="Male">Laki-laki</option>
                        <option value="Female">Perempuan</option>
                      </Select>
                    )}
                  />
                  {errors.gender && (
                    <p className="text-sm text-red-600 mt-1">{errors.gender.message}</p>
                  )}
                </div>
              </div>

              {/* Race */}
              <div>
                <Label>Ras</Label>
                <div className="grid gap-3 mt-2 md:grid-cols-2 lg:grid-cols-3">
                  {[
                    { key: "race_african_american", label: "African American" },
                    { key: "race_asian", label: "Asian" },
                    { key: "race_caucasian", label: "Caucasian" },
                    { key: "race_hispanic", label: "Hispanic" },
                    { key: "race_other", label: "Lainnya" },
                  ].map((race, index) => (
                    <div key={race.key} className="flex items-center space-x-2 p-3 border rounded-lg hover:bg-gray-50">
                      <input
                        type="radio"
                        id={race.key}
                        name="race"
                        checked={raceValues[index] === 1}
                        onChange={() => handleRaceChange(index, 1)}
                        className="h-4 w-4"
                      />
                      <Label htmlFor={race.key} className="font-normal cursor-pointer">
                        {race.label}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Riwayat Medis Section */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">
                📋 Riwayat Medis
              </h3>

              {/* Hypertension */}
              <div>
                <Label>Hipertensi (Darah Tinggi)</Label>
                <div className="flex items-center space-x-6 mt-2">
                  <Controller
                    name="hypertension"
                    control={control}
                    render={({ field }) => (
                      <>
                        <label className="flex items-center space-x-2 cursor-pointer">
                          <input
                            type="radio"
                            checked={field.value === 1}
                            onChange={() => field.onChange(1)}
                            className="h-4 w-4"
                          />
                          <span className="text-sm">Ya</span>
                        </label>
                        <label className="flex items-center space-x-2 cursor-pointer">
                          <input
                            type="radio"
                            checked={field.value === 0}
                            onChange={() => field.onChange(0)}
                            className="h-4 w-4"
                          />
                          <span className="text-sm">Tidak</span>
                        </label>
                      </>
                    )}
                  />
                </div>
              </div>

              {/* Heart Disease */}
              <div>
                <Label>Penyakit Jantung</Label>
                <div className="flex items-center space-x-6 mt-2">
                  <Controller
                    name="heart_disease"
                    control={control}
                    render={({ field }) => (
                      <>
                        <label className="flex items-center space-x-2 cursor-pointer">
                          <input
                            type="radio"
                            checked={field.value === 1}
                            onChange={() => field.onChange(1)}
                            className="h-4 w-4"
                          />
                          <span className="text-sm">Ya</span>
                        </label>
                        <label className="flex items-center space-x-2 cursor-pointer">
                          <input
                            type="radio"
                            checked={field.value === 0}
                            onChange={() => field.onChange(0)}
                            className="h-4 w-4"
                          />
                          <span className="text-sm">Tidak</span>
                        </label>
                      </>
                    )}
                  />
                </div>
              </div>

              {/* Smoking History */}
              <div>
                <Label htmlFor="smoking_history">Riwayat Merokok</Label>
                <Controller
                  name="smoking_history"
                  control={control}
                  render={({ field }) => (
                    <Select id="smoking_history" {...field}>
                      <option value="never">Tidak Pernah</option>
                      <option value="current">Perokok Aktif</option>
                      <option value="former">Mantan Perokok</option>
                      <option value="No Info">Tidak Ada Informasi</option>
                    </Select>
                  )}
                />
              </div>
            </div>

            {/* Pengukuran Klinis Section */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">
                🏥 Pengukuran Klinis
              </h3>

              <div className="grid gap-4 md:grid-cols-3">
                {/* BMI */}
                <div>
                  <Label htmlFor="bmi">BMI (kg/m²)</Label>
                  <Input
                    id="bmi"
                    type="number"
                    step="0.1"
                    min={10}
                    max={60}
                    placeholder="Contoh: 27.5"
                    {...register("bmi", { valueAsNumber: true })}
                  />
                  {errors.bmi && (
                    <p className="text-sm text-red-600 mt-1">{errors.bmi.message}</p>
                  )}
                </div>

                {/* HbA1c */}
                <div>
                  <Label htmlFor="hbA1c_level">Kadar HbA1c (%)</Label>
                  <Input
                    id="hbA1c_level"
                    type="number"
                    step="0.1"
                    min={3}
                    max={15}
                    placeholder="Contoh: 5.8"
                    {...register("hbA1c_level", { valueAsNumber: true })}
                  />
                  {errors.hbA1c_level && (
                    <p className="text-sm text-red-600 mt-1">{errors.hbA1c_level.message}</p>
                  )}
                </div>

                {/* Blood Glucose */}
                <div>
                  <Label htmlFor="blood_glucose_level">Glukosa Darah (mg/dL)</Label>
                  <Input
                    id="blood_glucose_level"
                    type="number"
                    min={50}
                    max={400}
                    placeholder="Contoh: 100"
                    {...register("blood_glucose_level", { valueAsNumber: true })}
                  />
                  {errors.blood_glucose_level && (
                    <p className="text-sm text-red-600 mt-1">{errors.blood_glucose_level.message}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Submit Buttons */}
            <div className="flex gap-4 pt-6 border-t">
              <Button 
                type="submit" 
                className="flex-1 bg-blue-600 hover:bg-blue-700" 
                disabled={loading}
              >
                {loading ? "⏳ Menganalisis..." : "🚀 Mulai Assessment"}
              </Button>
              <Button 
                type="button" 
                variant="outline" 
                onClick={handleReset}
                disabled={loading}
              >
                Reset
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Help Text */}
      <div className="mt-6 text-center text-sm text-gray-500">
        <p>
          📝 Butuh bantuan? Pastikan semua data yang Anda masukkan akurat untuk hasil yang optimal.
        </p>
      </div>
    </div>
  );
}
