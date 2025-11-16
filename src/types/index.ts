export type View = "login" | "signup" | "home" | "admin-home";

export type SubView = "dashboard" | "profile" | "settings";

export type AdminSubView = "customers" | "billing" | "tagihan";

export type BillingDetail = {
  id_detail: string;
  id_pelanggan: string;
  id_tagihan: string;
  tanggal: string;
  biaya_admin: string;
  total: string;
};

export type Customer = {
  id_pelanggan: string;
  nama: string;
  alamat: string;
  nomor_kwh: string;
};

export type User = {
  name: string;
  username: string;
  password: string;
  customer: Customer;
  billing: BillingDetail[];
  tagihan: Tagihan[]; // Pastikan ini ada
};

export type Tagihan = {
  id_tagihan: string;
  bulan: string;
  tahun: string;
  jumlah_meter: string;
  tarif_perkwh: string;
};

// Type untuk aksi CRUD
export type CrudAction = "create" | "update" | "delete";