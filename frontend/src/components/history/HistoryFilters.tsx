import { Card, CardContent } from "@/components/ui/card";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";

interface HistoryFiltersProps {
  filterRisk: string;
  filterDiabetes: string;
  onRiskChange: (value: string) => void;
  onDiabetesChange: (value: string) => void;
  onClearFilters: () => void;
}

export default function HistoryFilters({
  filterRisk,
  filterDiabetes,
  onRiskChange,
  onDiabetesChange,
  onClearFilters,
}: HistoryFiltersProps) {
  const hasFilters = filterRisk || filterDiabetes;

  return (
    <Card className="mb-6">
      <CardContent className="pt-6">
        <div className="flex gap-4 flex-wrap">
          <div className="flex-1 min-w-[200px]">
            <label className="text-sm font-medium mb-2 block">
              Filter berdasarkan Tingkat Risiko
            </label>
            <Select
              value={filterRisk}
              onChange={(e) => onRiskChange(e.target.value)}
            >
              <option value="">Semua Tingkat Risiko</option>
              <option value="Low">🟢 Rendah</option>
              <option value="Medium">🟡 Sedang</option>
              <option value="High">🔴 Tinggi</option>
            </Select>
          </div>

          <div className="flex-1 min-w-[200px]">
            <label className="text-sm font-medium mb-2 block">
              Filter berdasarkan Hasil
            </label>
            <Select
              value={filterDiabetes}
              onChange={(e) => onDiabetesChange(e.target.value)}
            >
              <option value="">Semua Hasil</option>
              <option value="false">✅ Tidak Terdeteksi</option>
              <option value="true">⚠️ Diabetes Terdeteksi</option>
            </Select>
          </div>

          {hasFilters && (
            <div className="flex items-end">
              <Button
                variant="ghost"
                onClick={onClearFilters}
                className="text-red-600 hover:text-red-700"
              >
                🗑️ Hapus Filter
              </Button>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
