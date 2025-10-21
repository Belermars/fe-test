"use client"

import type { Pasien } from "@/lib/types"

interface PasienTableProps {
  data: Pasien[]
  sortBy: "nama" | "tanggalMasuk"
  sortOrder: "asc" | "desc"
  onSort: (field: "nama" | "tanggalMasuk") => void
}

export default function PasienTable({ data, sortBy, sortOrder, onSort }: PasienTableProps) {
  const SortIcon = ({ field }: { field: "nama" | "tanggalMasuk" }) => {
    if (sortBy !== field) {
      return <span className="text-slate-400 ml-1">↕</span>
    }
    return <span className="text-blue-600 ml-1">{sortOrder === "asc" ? "↑" : "↓"}</span>
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b-2 border-slate-200">
            <th className="text-left py-3 px-4 font-semibold text-slate-700">
              <button
                onClick={() => onSort("nama")}
                className="flex items-center hover:text-blue-600 transition-colors"
              >
                Nama Pasien
                <SortIcon field="nama" />
              </button>
            </th>
            <th className="text-left py-3 px-4 font-semibold text-slate-700">NIK</th>
            <th className="text-left py-3 px-4 font-semibold text-slate-700">Diagnosa</th>
            <th className="text-left py-3 px-4 font-semibold text-slate-700">
              <button
                onClick={() => onSort("tanggalMasuk")}
                className="flex items-center hover:text-blue-600 transition-colors"
              >
                Tanggal Masuk
                <SortIcon field="tanggalMasuk" />
              </button>
            </th>
            <th className="text-left py-3 px-4 font-semibold text-slate-700">Dokter</th>
            <th className="text-left py-3 px-4 font-semibold text-slate-700">Ruangan</th>
          </tr>
        </thead>
        <tbody>
          {data.map((pasien, index) => (
            <tr
              key={pasien.id}
              className={`border-b border-slate-200 hover:bg-slate-50 transition-colors ${
                index % 2 === 0 ? "bg-white" : "bg-slate-50"
              }`}
            >
              <td className="py-3 px-4 text-slate-900 font-medium">{pasien.nama}</td>
              <td className="py-3 px-4 text-slate-600">{pasien.nik}</td>
              <td className="py-3 px-4 text-slate-600 max-w-xs truncate">{pasien.diagnosaMasuk}</td>
              <td className="py-3 px-4 text-slate-600">{pasien.tanggalMasuk}</td>
              <td className="py-3 px-4 text-slate-600">{pasien.dokterPenanggungJawab}</td>
              <td className="py-3 px-4">
                <span className="inline-block bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                  {pasien.ruangan}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
