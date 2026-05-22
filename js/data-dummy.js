/* ==========================================================================
   FILE: js/data-dummy.js
   SUMBER: Template Data dari Dosen untuk Tugas Praktik 2
   ========================================================================== */

var upbjjList = ["Jakarta", "Surabaya", "Makassar", "Padang", "Denpasar", "Purwokerto"];

var kategoriList = ["MK Wajib", "MK Pilihan", "Praktikum", "Problem-Based"];

var pengirimanList = [
    { kode: "REG", nama: "JNE Reguler (3-5 hari)" },
    { kode: "EXP", nama: "JNE Ekspres (1-2 hari)" }
];

var paket = [
    { kode: "PAKET-UT-001",
        nama: "Paket IPS Dasar",
        isi: [
            { kode: "EKMA4116", nama: "Pengantar Manajemen", harga: 65000 },
            { kode: "EKMA4115", nama: "Pengantar Akuntansi", harga: 60000 }
        ], 
        harga: 125000 },

    { kode: "PAKET-UT-002",
        nama: "Paket IPA Dasar",
        isi: [
            { kode: "BIOL4201", nama: "Biologi Umum", harga: 80000},
            { kode: "PEBI4313", nama: "Fisiologi Tumbuhan", harga: 75000}
        ],
        harga: 155000 },

    { kode: "PAKET-UT-003",
        nama: "Paket S1 Sistem Informasi Semester 4",
        isi: [
            { kode: "MSIM4309", nama: "Pemrograman Berbasis Web", harga: 90000},
            { kode: "EKMA4158", nama: "Perilaku Organisasi", harga: 70000},
            { kode: "MSIM4302", nama: "Analisis dan Perancangan Sistem", harga: 85000},
            { kode: "MKWN4110", nama: "Pancasila", harga: 60000}
        ],
        harga: 305000 }

];

var stok = [
    {
        kode: "EKMA4116",
        judul: "Pengantar Manajemen",
        kategori: "MK Wajib",
        upbjj: "Padang",
        lokasiRak: "R1-A3",
        harga: 65000,
        qty: 28,
        safety: 20,
        catatanHTML: "<em>Edisi 2024, cetak ulang</em>",
        cover: "https://pustaka.ut.ac.id/lib/wp-content/uploads/2021/08/EKMA411603.jpg"
    },
    {
        kode: "EKMA4115",
        judul: "Pengantar Akuntansi",
        kategori: "MK Wajib",
        upbjj: "Jakarta",
        lokasiRak: "R1-A4",
        harga: 60000,
        qty: 7,
        safety: 15,
        catatanHTML: "<strong>Cover baru</strong>",
        cover: "https://pustaka.ut.ac.id/lib/wp-content/uploads/2025/09/EKMA411503.webp"
    },
    {
        kode: "BIOL4201",
        judul: "Biologi Umum (Praktikum)",
        kategori: "Praktikum",
        upbjj: "Surabaya",
        lokasiRak: "R3-B2",
        harga: 80000,
        qty: 12,
        safety: 10,
        catatanHTML: "Butuh <u>pendingin</u> untuk kit basah",
        cover: "https://pustaka.ut.ac.id/lib/wp-content/uploads/2025/09/biol411003-220x300.webp"
    },
    {
        kode: "PEBI4313",
        judul: "Fisiologi Tumbuhan",
        kategori: "MK Wajib",
        upbjj: "Makassar",
        lokasiRak: "R2-C1",
        harga: 55000,
        qty: 2,
        safety: 8,
        catatanHTML: "Stok <i>menipis</i>, prioritaskan reorder",
        cover: "https://pustaka.ut.ac.id/lib/wp-content/uploads/2025/10/PEBI4313.jpg"
    },
    {
        kode: "MSIM4309",
        judul: "Pemrograman Berbasis Web",
        kategori: "Praktikum",
        upbjj: "Purwokerto",
        lokasiRak: "R4-D4",
        harga: 90000,
        qty: 5,
        safety: 10,
        catatanHTML: "<em>Edisi 2025</em>",
        cover: "https://pustaka.ut.ac.id/lib/wp-content/uploads/2021/03/MSIM4309.jpg"
    },
    {
        kode: "EKMA4158",
        judul: "Perilaku Organisasi",
        kategori: "MK Pilihan",
        upbjj: "Denpasar",
        lokasiRak: "R2-D7",
        harga: 70000,
        qty: 0,
        safety: 10,
        catatanHTML: "<em>Edisi 3, 2025</em>",
        cover: "https://pustaka.ut.ac.id/lib/wp-content/uploads/2025/09/EKMA4158.jpg"
    },
    {
        kode: "MSIM4302",
        judul: "Analisis dan Perancangan Sistem",
        kategori: "Praktikum",
        upbjj: "Denpasar",
        lokasiRak: "R9-D7",
        harga: 85000,
        qty: 45,
        safety: 12,
        catatanHTML: "<em>Edisi 1, 2025</em>",
        cover: "https://pustaka.ut.ac.id/lib/wp-content/uploads/2021/08/MSIM4302.jpg"
    },
    {
        kode: "MKWN4110",
        judul: "Pancasila",
        kategori: "MK Wajib",
        upbjj: "Padang",
        lokasiRak: "R8-D2",
        harga: 60000,
        qty: 22,
        safety: 9,
        catatanHTML: "<em>Edisi 1, 2024</em>",
        cover: "https://pustaka.ut.ac.id/lib/wp-content/uploads/2024/07/MKWN4110-214x300.webp"
    }

];

// Simulasi status DO
var tracking = {
    "DO2026-001": {
        nim: "054875621",
        nama: "Rina Wulandari",
        status: "Dalam Perjalanan",
        ekspedisi: "JNE Regular (3-5 hari)",
        tanggalKirim: "2026-02-09",
        paket: "PAKET-UT-001",
        total: 125000,
        perjalanan: [
            { waktu: "2026-02-09 10:12:20", keterangan: "Penerimaan di Loket: TANGSEL" },
            { waktu: "2026-02-09 14:07:56", keterangan: "Tiba di Hub: JAKSEL" },
            { waktu: "2026-02-10 08:44:01", keterangan: "Diteruskan ke Kantor Tujuan" },
        ]
    },

    "DO2026-002": {
        nim: "054872313",
        nama: "Ria Anggita",
        status: "Terkirim",
        ekspedisi: "JNE Express (1-2 hari)",
        tanggalKirim: "2026-02-10",
        paket: "PAKET-UT-002",
        total: 155000,
        perjalanan: [
            { waktu: "2026-02-10 08:15:20", keterangan: "Penerimaan di Loket: TANGSEL" },
            { waktu: "2026-02-10 11:42:35", keterangan: "Tiba di Hub: JAKSEL" },
            { waktu: "2026-02-10 18:30:00", keterangan: "Diteruskan ke Kantor Tujuan: CILACAP (PRIORITY)" },
            { waktu: "2026-02-11 06:45:12", keterangan: "Tiba di Hub: CILACAP" },
            { waktu: "2026-02-11 08:10:05", keterangan: "Dalam Pengantaran ke Alamat" },
            { waktu: "2026-02-11 13:25:48", keterangan: "✅ SELESAI ANTAR - Diterima oleh: Ria Anggita" }
        ]
    },


    "DO2026-003": {
        nim: "054017562",
        nama: "Yumnaa Faadiyah Khairunnisa",
        status: "Terkirim",
        ekspedisi: "JNE Regular (3-5 hari)",
        tanggalKirim: "2026-02-11",
        paket: "PAKET-UT-001",
        total: 125000,
        perjalanan: [
            { waktu: "2026-02-11 09:20:15", keterangan: "Penerimaan di Loket: TANGSEL" },
            { waktu: "2026-02-11 14:35:42", keterangan: "Tiba di Hub: JAKSEL" },
            { waktu: "2026-02-11 20:15:00", keterangan: "Diteruskan ke Hub Regional: SEMARANG" },
            { waktu: "2026-02-12 08:30:22", keterangan: "Tiba di Hub Regional: SEMARANG" },
            { waktu: "2026-02-12 19:45:00", keterangan: "Diteruskan ke Kantor Tujuan: CILACAP" },
            { waktu: "2026-02-13 07:15:33", keterangan: "Tiba di Hub: CILACAP" },
            { waktu: "2026-02-13 09:00:00", keterangan: "Menunggu Pengantaran (Antrean)" },
            { waktu: "2026-02-14 08:20:15", keterangan: "Dalam Pengantaran ke Alamat" },
            { waktu: "2026-02-14 14:50:27", keterangan: "✅ SELESAI ANTAR - Diterima oleh: Yumnaa Faadiyah Khairunnisa" }
        ]
    }
};

