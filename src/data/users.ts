// Suppress ESLint warning untuk baris import type ini karena tipe digunakan dalam definisi USERS
// eslint-disable-next-line @typescript-eslint/no-unused-vars
import type { User, BillingDetail, Tagihan } from "../types";

// Type assertion untuk menghubungkan struktur data ke tipe User
export const USERS = [
  {
    name: "Mustakim",
    username: "mustakim",
    password: "pass123",
    customer: {
      id_pelanggan: "PL10012",
      nama: "Mustakim",
      alamat: "Jln. LA Sucipto no.43, Blimbing",
      nomor_kwh: "111 11101111",
    },
    billing: [
      {
        id_detail: "BYR5111",
        id_pelanggan: "PL10012",
        id_tagihan: "TGH4001",
        tanggal: "2025-01-09",
        biaya_admin: "2500",
        total: "152500",
      },
    ],
    tagihan: [
      {
        id_tagihan: "TGH4001",
        bulan: "Januari",
        tahun: "2025",
        jumlah_meter: "100",
        tarif_perkwh: "1500",
      },
    ],
  },
  {
    name: "Lestari",
    username: "lestari",
    password: "pass123",
    customer: {
      id_pelanggan: "PL10013",
      nama: "Lestari",
      alamat: "Jln. Simpang Teluk Grajakan blok 2",
      nomor_kwh: "111 11101112",
    },
    billing: [
      {
        id_detail: "BYR5113",
        id_pelanggan: "PL10013",
        id_tagihan: "TGH4005",
        tanggal: "2025-01-02",
        biaya_admin: "2500",
        total: "302500",
      },
    ],
    tagihan: [
      {
        id_tagihan: "TGH4005",
        bulan: "Januari",
        tahun: "2025",
        jumlah_meter: "200",
        tarif_perkwh: "1500",
      },
    ],
  },
  {
    name: "Susiani",
    username: "susiani",
    password: "pass123",
    customer: {
      id_pelanggan: "PL10014",
      nama: "Susiani",
      alamat: "Jln. Gg Taruna 3, Blimbing",
      nomor_kwh: "111 11101113",
    },
    billing: [
      {
        id_detail: "BYR5112",
        id_pelanggan: "PL10014",
        id_tagihan: "TGH4002",
        tanggal: "2025-01-05",
        biaya_admin: "2500",
        total: "122500",
      },
    ],
    tagihan: [
      {
        id_tagihan: "TGH4002",
        bulan: "Januari",
        tahun: "2025",
        jumlah_meter: "80",
        tarif_perkwh: "1500",
      },
    ],
  },
  {
    name: "Dewi Indriati",
    username: "dewi",
    password: "pass123",
    customer: {
      id_pelanggan: "PL10015",
      nama: "Dewi Indriati",
      alamat: "Perumahan Pondok Indah Malang",
      nomor_kwh: "111 11101114",
    },
    billing: [
      {
        id_detail: "BYR5114",
        id_pelanggan: "PL10015",
        id_tagihan: "TGH4003",
        tanggal: "2025-01-07",
        biaya_admin: "2500",
        total: "182500",
      },
    ],
    tagihan: [
      {
        id_tagihan: "TGH4003",
        bulan: "Januari",
        tahun: "2025",
        jumlah_meter: "120",
        tarif_perkwh: "1500",
      },
    ],
  },
  {
    name: "Samsul Arifin",
    username: "samsul",
    password: "pass123",
    customer: {
      id_pelanggan: "PL10016",
      nama: "Samsul Arifin",
      alamat: "Jln. Gilimanuk Gang 2, Malang",
      nomor_kwh: "111 11101115",
    },
    billing: [
      {
        id_detail: "BYR5115",
        id_pelanggan: "PL10016",
        id_tagihan: "TGH4004",
        tanggal: "2025-01-10",
        biaya_admin: "2500",
        total: "362500",
      },
    ],
    tagihan: [
      {
        id_tagihan: "TGH4004",
        bulan: "Januari",
        tahun: "2025",
        jumlah_meter: "240",
        tarif_perkwh: "1500",
      },
    ],
  },
] as User[]; // <-- Type assertion untuk menghubungkan ke tipe User