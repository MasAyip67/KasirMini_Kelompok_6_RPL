# KasirMini POS — Aplikasi Kasir Sederhana

Aplikasi kasir berbasis web (*Point of Sale*) sederhana untuk mengelola katalog produk, stok barang, keranjang belanja, diskon transaksi, riwayat penjualan, dan cetak struk pembayaran. Proyek ini dikembangkan dengan menerapkan siklus **DevOps**, **Manajemen Risiko**, **CI/CD GitHub Actions**, serta **Analisis & Perbaikan Bug**.

---

## Struktur Proyek

    kasirmini-UAS/
    ├── .github/
    │   └── workflows/
    │       └── ci-cd.yml        # Workflow otomatisasi testing (CI) & deploy GitHub Pages (CD)
    ├── index.html               # Antarmuka utama aplikasi KasirMini POS
    ├── kasir-utils.js           # Modul logika validasi & perhitungan transaksi
    ├── kasir-utils.test.js      # Pengujian unit otomatis (node --test)
    ├── package.json             # Konfigurasi project dan skrip pengujian
    └── README.md                # Dokumentasi DevOps, Manajemen Risiko, & Bug Analysis

---

## 1. Implementasi Siklus DevOps

Pengembangan aplikasi dilakukan secara berkelanjutan melalui tahapan berikut:

| Tahapan DevOps | Implementasi pada Proyek KasirMini |
| :--- | :--- |
| **Plan & Risk** | Perancangan fitur kasir (katalog, keranjang, pembayaran, riwayat) dan identifikasi risiko pengembangan. |
| **Code & Branch** | Pengembangan kode secara bertahap menggunakan Git dan pemisahan branch fitur (`feature/ci-cd-testing`) sebelum digabung ke `main`. |
| **Test (CI)** | Pengujian otomatis menggunakan `node --test` (`npm test`) yang dijalankan oleh GitHub Actions pada setiap *Push* dan *Pull Request*. |
| **Deploy (CD)** | Publikasi otomatis aplikasi web ke **GitHub Pages** apabila seluruh tahapan pengujian lulus. |

---

## 2. Manajemen Risiko

| Kode | Identifikasi Risiko | Tingkat | Strategi Mitigasi |
| :--- | :--- | :--- | :--- |
| **R-01** | Kehilangan atau kerusakan kode sumber di perangkat lokal | Tinggi | Menggunakan *version control* Git dan menyimpan cadangan kode secara rutin ke repository GitHub. |
| **R-02** | Bug perhitungan harga, diskon, atau stok lolos ke versi rilis | Tinggi | Menerapkan pengujian unit otomatis (`npm test`) di GitHub Actions sebelum *Pull Request* dapat di-merge. |
| **R-03** | Konflik kode saat penambahan fitur atau pengujian baru | Sedang | Mengisolasi pengembangan pada branch terpisah (`feature/*`) sebelum digabungkan ke branch `main`. |
| **R-04** | Kegagalan deployment aplikasi ke server publik | Sedang | Mengatur job `deploy` di GitHub Actions agar hanya berjalan jika job `test` berstatus sukses (`needs: test`). |

---

## 3. Analisis dan Perbaikan Bug (Bug Analysis)

| ID Bug | Deskripsi Masalah (Sebelum) | Penyebab | Solusi Perbaikan (Sesudah) |
| :--- | :--- | :--- | :--- |
| **BUG-001** | Nama produk berupa spasi kosong, simbol (`^[*`), atau angka semua (`12345`) dapat tersimpan | Tidak ada sanitasi `.trim()` dan pengecekan pola karakter pada input nama | Menambahkan `validasiNamaProduk()` untuk menolak spasi kosong, simbol khusus, dan string full angka. |
| **BUG-002** | Harga satuan bernilai negatif (`-5000`) atau di bawah Rp 100 lolos masuk katalog | Input harga langsung dikonversi tanpa batas nilai minimum | Menambahkan `validasiHarga()` agar hanya menerima bilangan bulat minimal `Rp 100`. |
| **BUG-003** | Stok barang dapat diisi angka desimal atau melebihi kapasitas maksimal (`> 100`) | Tidak ada validasi tipe bilangan bulat dan batas rentang stok | Menambahkan `validasiStok()` untuk membatasi stok pada bilangan bulat `1 - 100`. |
| **BUG-004** | Diskon transaksi dapat diisi lebih dari `100%` sehingga total tagihan menjadi minus | Perhitungan potongan langsung mengalikan persen diskon tanpa batas atas | Menambahkan `validasiDiskon()` agar diskon hanya valid pada rentang `0% - 100%`. |
| **BUG-005** | Transaksi tetap diproses lunas meskipun uang tunai kurang dari total belanja | Tidak ada pengecekan kecukupan dana sebelum mencetak struk | Menambahkan `validasiPembayaran()` untuk memblokir transaksi jika `uangBayar < totalTagihan`. |

---

## 4. Cara Menjalankan & Menguji Aplikasi

1. **Menjalankan Aplikasi Web:**
   Buka file `index.html` langsung di browser atau akses melalui URL **GitHub Pages** yang ter-deploy otomatis.
2. **Menjalankan Unit Test Otomatis:**

       npm test