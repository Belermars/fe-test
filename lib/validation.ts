import type { PasienFormData } from "./types"

export interface FormErrors {
  nama?: string
  nik?: string
  diagnosaMasuk?: string
  tanggalMasuk?: string
  dokterPenanggungJawab?: string
  ruangan?: string
}

export type { PasienFormData }

export function validateForm(data: PasienFormData): FormErrors {
  const errors: FormErrors = {}

  // Validasi Nama
  if (!data.nama.trim()) {
    errors.nama = "Nama pasien harus diisi"
  } else if (data.nama.trim().length < 3) {
    errors.nama = "Nama pasien minimal 3 karakter"
  }

  // Validasi NIK
  if (!data.nik.trim()) {
    errors.nik = "NIK harus diisi"
  } else if (!/^\d+$/.test(data.nik)) {
    errors.nik = "NIK hanya boleh berisi angka"
  } else if (data.nik.length !== 16) {
    errors.nik = "NIK harus 16 digit"
  }

  // Validasi Diagnosa
  if (!data.diagnosaMasuk.trim()) {
    errors.diagnosaMasuk = "Diagnosa masuk harus diisi"
  } else if (data.diagnosaMasuk.trim().length < 5) {
    errors.diagnosaMasuk = "Diagnosa minimal 5 karakter"
  }

  // Validasi Tanggal Masuk
  if (!data.tanggalMasuk) {
    errors.tanggalMasuk = "Tanggal masuk harus diisi"
  }

  // Validasi Dokter
  if (!data.dokterPenanggungJawab.trim()) {
    errors.dokterPenanggungJawab = "Dokter penanggung jawab harus diisi"
  } else if (data.dokterPenanggungJawab.trim().length < 3) {
    errors.dokterPenanggungJawab = "Nama dokter minimal 3 karakter"
  }

  // Validasi Ruangan
  if (!data.ruangan) {
    errors.ruangan = "Ruangan harus dipilih"
  }

  return errors
}
