"use client"

import { useState } from "react"
import FormPasienMasuk from "@/components/form-pasien-masuk"
import DaftarPasienAktif from "@/components/daftar-pasien-aktif"

type PageView = "form" | "list"

export default function Home() {
  const [currentView, setCurrentView] = useState<PageView>("list")
  const [refreshTrigger, setRefreshTrigger] = useState(0)

  const handleFormSubmit = () => {
    setRefreshTrigger((prev) => prev + 1)
    setCurrentView("list")
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900 mb-2">Modul Rawat Inap</h1>
          <p className="text-slate-600">Sistem Manajemen Pasien Masuk</p>
        </div>

        <div className="flex gap-4 mb-8">
          <button
            onClick={() => setCurrentView("form")}
            className={`px-6 py-2 rounded-lg font-medium transition-all ${
              currentView === "form"
                ? "bg-blue-600 text-white shadow-lg"
                : "bg-white text-slate-700 border border-slate-200 hover:border-blue-300"
            }`}
          >
            Tambah Pasien
          </button>
          <button
            onClick={() => setCurrentView("list")}
            className={`px-6 py-2 rounded-lg font-medium transition-all ${
              currentView === "list"
                ? "bg-blue-600 text-white shadow-lg"
                : "bg-white text-slate-700 border border-slate-200 hover:border-blue-300"
            }`}
          >
            Daftar Pasien
          </button>
        </div>

        {currentView === "form" && <FormPasienMasuk onSubmitSuccess={handleFormSubmit} />}
        {currentView === "list" && <DaftarPasienAktif refreshTrigger={refreshTrigger} />}
      </div>
    </main>
  )
}
