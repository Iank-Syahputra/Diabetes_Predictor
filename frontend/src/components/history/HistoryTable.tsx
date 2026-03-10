import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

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

interface HistoryTableProps {
  history: HistoryItem[];
  onViewDetail: (id: number) => void;
  onDelete: (id: number) => Promise<void>;
}

export default function HistoryTable({
  history,
  onViewDetail,
  onDelete,
}: HistoryTableProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("id-ID", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getRiskBadgeClass = (riskLevel: string) => {
    switch (riskLevel) {
      case "Low":
        return "bg-green-100 text-green-800";
      case "Medium":
        return "bg-yellow-100 text-yellow-800";
      case "High":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Apakah Anda yakin ingin menghapus assessment ini?")) return;
    await onDelete(id);
  };

  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[60px]">ID</TableHead>
            <TableHead>Tanggal</TableHead>
            <TableHead>Usia</TableHead>
            <TableHead>Gender</TableHead>
            <TableHead>BMI</TableHead>
            <TableHead>HbA1c</TableHead>
            <TableHead>Glukosa</TableHead>
            <TableHead>Tingkat Risiko</TableHead>
            <TableHead>Hasil</TableHead>
            <TableHead>Probabilitas</TableHead>
            <TableHead className="text-right">Aksi</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {history.map((item) => (
            <TableRow key={item.id} className="hover:bg-gray-50">
              <TableCell className="font-medium">#{item.id}</TableCell>
              <TableCell>{formatDate(item.created_at)}</TableCell>
              <TableCell>{item.age}</TableCell>
              <TableCell>
                {item.gender === "Male" ? "Laki-laki" : "Perempuan"}
              </TableCell>
              <TableCell>{item.bmi.toFixed(1)}</TableCell>
              <TableCell>{item.hbA1c_level.toFixed(1)}%</TableCell>
              <TableCell>{item.blood_glucose_level}</TableCell>
              <TableCell>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${getRiskBadgeClass(
                    item.risk_level
                  )}`}
                >
                  {item.risk_level === "Low"
                    ? "🟢 Rendah"
                    : item.risk_level === "Medium"
                    ? "🟡 Sedang"
                    : "🔴 Tinggi"}
                </span>
              </TableCell>
              <TableCell>
                <span
                  className={`font-medium ${
                    item.is_diabetes ? "text-red-600" : "text-green-600"
                  }`}
                >
                  {item.is_diabetes ? "⚠️ Diabetes" : "✅ Normal"}
                </span>
              </TableCell>
              <TableCell>{(item.probability * 100).toFixed(1)}%</TableCell>
              <TableCell className="text-right">
                <div className="flex justify-end gap-2">
                  <Link href={`/history/${item.id}`}>
                    <Button variant="outline" size="sm">
                      👁️ Detail
                    </Button>
                  </Link>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDelete(item.id)}
                    className="text-red-600 hover:text-red-700"
                  >
                    🗑️ Hapus
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
