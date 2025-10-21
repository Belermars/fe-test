export interface Pasien {
  id: number
  nama: string
  nik: string
  diagnosaMasuk: string
  tanggalMasuk: string
  dokterPenanggungJawab: string
  ruangan: string
}

export interface PasienFormData {
  nama: string
  nik: string
  diagnosaMasuk: string
  tanggalMasuk: string
  dokterPenanggungJawab: string
  ruangan: string
}
