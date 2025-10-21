"use client"

import type React from "react"

import { useState } from "react"
import { validateForm, type FormErrors, type PasienFormData } from "@/lib/validation"

interface FormPasienMasukProps {
  onSubmitSuccess: () => void
}

export default function FormPasienMasuk({ onSubmitSuccess }: FormPasienMasukProps) {
  const [formData, setFormData] = useState<PasienFormData>({
    nama: "",
    nik: "",
    diagnosaMasuk: "",
    tanggalMasuk: "",
    dokterPenanggungJawab: "",
    ruangan: "",
  })

  const [errors, setErrors] = useState<FormErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [successMessage, setSuccessMessage] = useState("")

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
    // Clear error for this field when user starts typing
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({
        ...prev,
        [name]: undefined,
      }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSuccessMessage("")

    const validationErrors = validateForm(formData)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    setIsSubmitting(true)
    try {
      // Simulate API call with delay
      await new Promise((resolve) => setTimeout(resolve, 500))

      // Store in localStorage for demo purposes
      const existingData = localStorage.getItem("pasienData")
      const pasienList = existingData ? JSON.parse(existingData) : []
      const newPasien = {
        id: Date.now(),
        ...formData,
        tanggalMasuk: new Date(formData.tanggalMasuk).toLocaleDateString("id-ID"),
      }
      pasienList.push(newPasien)
      localStorage.setItem("pasienData", JSON.stringify(pasienList))

      setSuccessMessage("Pasien berhasil ditambahkan!")
      setFormData({
        nama: "",
        nik: "",
        diagnosaMasuk: "",
        tanggalMasuk: "",
        dokterPenanggungJawab: "",
        ruangan: "",
      })

      setTimeout(() => {
        onSubmitSuccess()
      }, 1500)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-8 max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold text-slate-900 mb-6">Form Pasien Masuk</h2>

      {successMessage && (
        <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
          <p className="text-green-800 font-medium">{successMessage}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Nama */}
        <div>
          <label htmlFor="nama" className="block text-sm font-medium text-slate-700 mb-2">
            Nama Pasien <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="nama"
            name="nama"
            value={formData.nama}
            onChange={handleChange}
            placeholder="Masukkan nama pasien"
            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.nama ? "border-red-500" : "border-slate-300"
            }`}
          />
          {errors.nama && <p className="text-red-500 text-sm mt-1">{errors.nama}</p>}
        </div>

        {/* NIK */}
        <div>
          <label htmlFor="nik" className="block text-sm font-medium text-slate-700 mb-2">
            NIK <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="nik"
            name="nik"
            value={formData.nik}
            onChange={handleChange}
            placeholder="Masukkan NIK (16 digit)"
            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.nik ? "border-red-500" : "border-slate-300"
            }`}
          />
          {errors.nik && <p className="text-red-500 text-sm mt-1">{errors.nik}</p>}
        </div>

        {/* Diagnosa Masuk */}
        <div>
          <label htmlFor="diagnosaMasuk" className="block text-sm font-medium text-slate-700 mb-2">
            Diagnosa Masuk <span className="text-red-500">*</span>
          </label>
          <textarea
            id="diagnosaMasuk"
            name="diagnosaMasuk"
            value={formData.diagnosaMasuk}
            onChange={handleChange}
            placeholder="Masukkan diagnosa masuk"
            rows={3}
            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.diagnosaMasuk ? "border-red-500" : "border-slate-300"
            }`}
          />
          {errors.diagnosaMasuk && <p className="text-red-500 text-sm mt-1">{errors.diagnosaMasuk}</p>}
        </div>

        {/* Tanggal Masuk */}
        <div>
          <label htmlFor="tanggalMasuk" className="block text-sm font-medium text-slate-700 mb-2">
            Tanggal Masuk <span className="text-red-500">*</span>
          </label>
          <input
            type="date"
            id="tanggalMasuk"
            name="tanggalMasuk"
            value={formData.tanggalMasuk}
            onChange={handleChange}
            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.tanggalMasuk ? "border-red-500" : "border-slate-300"
            }`}
          />
          {errors.tanggalMasuk && <p className="text-red-500 text-sm mt-1">{errors.tanggalMasuk}</p>}
        </div>

        {/* Dokter Penanggung Jawab */}
        <div>
          <label htmlFor="dokterPenanggungJawab" className="block text-sm font-medium text-slate-700 mb-2">
            Dokter Penanggung Jawab <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="dokterPenanggungJawab"
            name="dokterPenanggungJawab"
            value={formData.dokterPenanggungJawab}
            onChange={handleChange}
            placeholder="Masukkan nama dokter"
            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.dokterPenanggungJawab ? "border-red-500" : "border-slate-300"
            }`}
          />
          {errors.dokterPenanggungJawab && <p className="text-red-500 text-sm mt-1">{errors.dokterPenanggungJawab}</p>}
        </div>

        {/* Ruangan */}
        <div>
          <label htmlFor="ruangan" className="block text-sm font-medium text-slate-700 mb-2">
            Ruangan <span className="text-red-500">*</span>
          </label>
          <select
            id="ruangan"
            name="ruangan"
            value={formData.ruangan}
            onChange={handleChange}
            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.ruangan ? "border-red-500" : "border-slate-300"
            }`}
          >
            <option value="">Pilih Ruangan</option>
            <option value="Ruang A">Ruang A</option>
            <option value="Ruang B">Ruang B</option>
            <option value="Ruang C">Ruang C</option>
            <option value="Ruang D">Ruang D</option>
            <option value="ICU">ICU</option>
          </select>
          {errors.ruangan && <p className="text-red-500 text-sm mt-1">{errors.ruangan}</p>}
        </div>

        {/* Submit Button */}
        <div className="flex gap-4 pt-4">
          <button
            type="submit"
            disabled={isSubmitting}
            className="flex-1 bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 disabled:bg-slate-400 transition-colors"
          >
            {isSubmitting ? "Menyimpan..." : "Simpan Pasien"}
          </button>
        </div>
      </form>
    </div>
  )
}
