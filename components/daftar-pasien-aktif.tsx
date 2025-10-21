"use client"

import { useState, useEffect } from "react"
import PasienTable from "./pasien-table"
import type { Pasien } from "@/lib/types"

interface DaftarPasienAktifProps {
  refreshTrigger: number
}

export default function DaftarPasienAktif({ refreshTrigger }: DaftarPasienAktifProps) {
  const [pasienList, setPasienList] = useState<Pasien[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [sortBy, setSortBy] = useState<"nama" | "tanggalMasuk">("tanggalMasuk")
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc")
  const [currentPage, setCurrentPage] = useState(1)

  const itemsPerPage = 10

  useEffect(() => {
    const loadPasienData = async () => {
      setIsLoading(true)
      try {
        // Simulate API call with 500ms delay
        await new Promise((resolve) => setTimeout(resolve, 500))

        let data = localStorage.getItem("pasienData")
        if (!data) {
          const mockData: Pasien[] = [
            {
              id: 1,
              nama: "Budi Santoso",
              nik: "3201234567890123",
              diagnosaMasuk: "Demam tinggi dan batuk berkepanjangan",
              tanggalMasuk: "21/10/2025",
              dokterPenanggungJawab: "Dr. Siti Nurhaliza",
              ruangan: "Ruang A",
            },
            {
              id: 2,
              nama: "Siti Rahayu",
              nik: "3202345678901234",
              diagnosaMasuk: "Fraktur tulang kaki kanan",
              tanggalMasuk: "20/10/2025",
              dokterPenanggungJawab: "Dr. Ahmad Wijaya",
              ruangan: "Ruang B",
            },
            {
              id: 3,
              nama: "Ahmad Hidayat",
              nik: "3203456789012345",
              diagnosaMasuk: "Gastritis akut dengan perdarahan",
              tanggalMasuk: "19/10/2025",
              dokterPenanggungJawab: "Dr. Eka Putri",
              ruangan: "Ruang C",
            },
            {
              id: 4,
              nama: "Dewi Lestari",
              nik: "3204567890123456",
              diagnosaMasuk: "Pneumonia bilateral",
              tanggalMasuk: "18/10/2025",
              dokterPenanggungJawab: "Dr. Bambang Sutrisno",
              ruangan: "ICU",
            },
            {
              id: 5,
              nama: "Rudi Hermawan",
              nik: "3205678901234567",
              diagnosaMasuk: "Hipertensi dengan komplikasi",
              tanggalMasuk: "17/10/2025",
              dokterPenanggungJawab: "Dr. Siti Nurhaliza",
              ruangan: "Ruang D",
            },
            {
              id: 6,
              nama: "Ani Wijaya",
              nik: "3206789012345678",
              diagnosaMasuk: "Diabetes melitus tipe 2 dengan komplikasi",
              tanggalMasuk: "16/10/2025",
              dokterPenanggungJawab: "Dr. Hendra Kusuma",
              ruangan: "Ruang A",
            },
            {
              id: 7,
              nama: "Bambang Sutrisno",
              nik: "3207890123456789",
              diagnosaMasuk: "Stroke iskemik akut",
              tanggalMasuk: "15/10/2025",
              dokterPenanggungJawab: "Dr. Eka Putri",
              ruangan: "ICU",
            },
            {
              id: 8,
              nama: "Citra Dewi",
              nik: "3208901234567890",
              diagnosaMasuk: "Appendisitis akut",
              tanggalMasuk: "14/10/2025",
              dokterPenanggungJawab: "Dr. Ahmad Wijaya",
              ruangan: "Ruang B",
            },
            {
              id: 9,
              nama: "Eka Prasetya",
              nik: "3209012345678901",
              diagnosaMasuk: "Infeksi saluran kemih dengan sepsis",
              tanggalMasuk: "13/10/2025",
              dokterPenanggungJawab: "Dr. Bambang Sutrisno",
              ruangan: "Ruang C",
            },
            {
              id: 10,
              nama: "Fajar Gunawan",
              nik: "3210123456789012",
              diagnosaMasuk: "Asma akut dengan bronkospasme",
              tanggalMasuk: "12/10/2025",
              dokterPenanggungJawab: "Dr. Siti Nurhaliza",
              ruangan: "Ruang D",
            },
            {
              id: 11,
              nama: "Gita Handoko",
              nik: "3211234567890123",
              diagnosaMasuk: "Miokard infark akut",
              tanggalMasuk: "11/10/2025",
              dokterPenanggungJawab: "Dr. Hendra Kusuma",
              ruangan: "ICU",
            },
            {
              id: 12,
              nama: "Hendra Kusuma",
              nik: "3212345678901234",
              diagnosaMasuk: "Cedera kepala dengan trauma",
              tanggalMasuk: "10/10/2025",
              dokterPenanggungJawab: "Dr. Eka Putri",
              ruangan: "Ruang A",
            },
          ]
          localStorage.setItem("pasienData", JSON.stringify(mockData))
          data = JSON.stringify(mockData)
        }

        const pasien = data ? JSON.parse(data) : []
        setPasienList(pasien)
      } finally {
        setIsLoading(false)
      }
    }

    loadPasienData()
  }, [refreshTrigger])

  // Filter data
  const filteredData = pasienList.filter(
    (pasien) => pasien.nama.toLowerCase().includes(searchTerm.toLowerCase()) || pasien.nik.includes(searchTerm),
  )

  // Sort data
  const sortedData = [...filteredData].sort((a, b) => {
    let compareValue = 0

    if (sortBy === "nama") {
      compareValue = a.nama.localeCompare(b.nama)
    } else {
      const dateA = new Date(a.tanggalMasuk).getTime()
      const dateB = new Date(b.tanggalMasuk).getTime()
      compareValue = dateA - dateB
    }

    return sortOrder === "asc" ? compareValue : -compareValue
  })

  // Pagination
  const totalPages = Math.ceil(sortedData.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const paginatedData = sortedData.slice(startIndex, startIndex + itemsPerPage)

  const handleSort = (field: "nama" | "tanggalMasuk") => {
    if (sortBy === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc")
    } else {
      setSortBy(field)
      setSortOrder("asc")
    }
    setCurrentPage(1)
  }

  const handleSearch = (value: string) => {
    setSearchTerm(value)
    setCurrentPage(1)
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-8">
      <h2 className="text-2xl font-bold text-slate-900 mb-6">Daftar Pasien Aktif</h2>

      {/* Search Bar */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="Cari berdasarkan nama atau NIK..."
          value={searchTerm}
          onChange={(e) => handleSearch(e.target.value)}
          className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Loading State */}
      {isLoading ? (
        <div className="flex justify-center items-center py-12">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
            <p className="text-slate-600">Memuat data pasien...</p>
          </div>
        </div>
      ) : paginatedData.length === 0 ? (
        <div className="flex justify-center items-center py-12">
          <div className="text-center">
            <p className="text-slate-600 text-lg mb-2">Tidak ada data pasien</p>
            <p className="text-slate-500 text-sm">Tambahkan pasien baru untuk memulai</p>
          </div>
        </div>
      ) : (
        <>
          <PasienTable data={paginatedData} sortBy={sortBy} sortOrder={sortOrder} onSort={handleSort} />

          {/* Pagination */}
          <div className="mt-6 flex justify-between items-center">
            <p className="text-sm text-slate-600">
              Menampilkan {startIndex + 1} hingga {Math.min(startIndex + itemsPerPage, sortedData.length)} dari{" "}
              {sortedData.length} pasien
            </p>
            <div className="flex gap-2">
              <button
                onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
                disabled={currentPage === 1}
                className="px-4 py-2 border border-slate-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-50"
              >
                Sebelumnya
              </button>
              <div className="flex items-center gap-2">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`px-3 py-2 rounded-lg ${
                      currentPage === page ? "bg-blue-600 text-white" : "border border-slate-300 hover:bg-slate-50"
                    }`}
                  >
                    {page}
                  </button>
                ))}
              </div>
              <button
                onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
                disabled={currentPage === totalPages}
                className="px-4 py-2 border border-slate-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-50"
              >
                Selanjutnya
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
