export const initialNasabah = [
  {
    id: 1,
    kode: "NSB-001",
    nama: "Ayu Lestari",
    noHp: "081234567890",
    alamat: "Jl. Melati No. 12",
    saldo: 72500,
    status: "Aktif",
  },
  {
    id: 2,
    kode: "NSB-002",
    nama: "Budi Santoso",
    noHp: "081298765432",
    alamat: "Jl. Kenanga No. 4",
    saldo: 118000,
    status: "Aktif",
  },
  {
    id: 3,
    kode: "NSB-003",
    nama: "Citra Dewi",
    noHp: "081377712345",
    alamat: "Perum Hijau Blok C2",
    saldo: 35000,
    status: "Nonaktif",
  },
];

export const initialJenisSampah = [
  {
    id: 1,
    kode: "SMP-001",
    nama: "Botol Plastik",
    kategori: "Plastik",
    harga: 2500,
    satuan: "kg",
    status: "Aktif",
  },
  {
    id: 2,
    kode: "SMP-002",
    nama: "Kardus",
    kategori: "Kertas",
    harga: 1800,
    satuan: "kg",
    status: "Aktif",
  },
  {
    id: 3,
    kode: "SMP-003",
    nama: "Kaleng Aluminium",
    kategori: "Logam",
    harga: 8500,
    satuan: "kg",
    status: "Aktif",
  },
];

export const initialTransaksi = [
  {
    id: 1,
    tanggal: "2026-05-20",
    nasabah: "Ayu Lestari",
    jenis: "Botol Plastik",
    berat: 7,
    harga: 2500,
    total: 17500,
    status: "Selesai",
  },
  {
    id: 2,
    tanggal: "2026-05-22",
    nasabah: "Budi Santoso",
    jenis: "Kaleng Aluminium",
    berat: 4,
    harga: 8500,
    total: 34000,
    status: "Selesai",
  },
  {
    id: 3,
    tanggal: "2026-05-25",
    nasabah: "Ayu Lestari",
    jenis: "Kardus",
    berat: 12,
    harga: 1800,
    total: 21600,
    status: "Diproses",
  },
];

export const mapLocations = [
  {
    id: 1,
    name: "Bank Sampah Hijau Lestari",
    type: "Kantor Utama",
    address: "Jl. Lawu, Karanganyar, Jawa Tengah",
    hours: "08.00 - 16.00",
    phone: "081234567890",
    query: "Bank Sampah Karanganyar Jawa Tengah",
  },
  {
    id: 2,
    name: "Drop Point Alun-alun",
    type: "Titik Setor",
    address: "Alun-alun Karanganyar, Jawa Tengah",
    hours: "07.00 - 12.00",
    phone: "081298765432",
    query: "Alun-alun Karanganyar Jawa Tengah",
  },
  {
    id: 3,
    name: "Drop Point Pasar Jungke",
    type: "Titik Setor",
    address: "Pasar Jungke, Karanganyar, Jawa Tengah",
    hours: "07.00 - 13.00",
    phone: "081377712345",
    query: "Pasar Jungke Karanganyar Jawa Tengah",
  },
];

export function formatCurrency(value) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
}

export function nextId(items) {
  return items.length ? Math.max(...items.map((item) => item.id)) + 1 : 1;
}
