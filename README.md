# Sistem Kasir ATK Alam Jaya

Proyek UAS Project Based Learning — Mata Kuliah Dasar Pemrograman (Kelas TI). Aplikasi kasir berbasis Command Line Interface (CLI) yang dikembangkan menggunakan TypeScript.

## Identitas Kelompok
* **Nama Kelompok:** [Kelompok 3]
* **Anggota:**
  1. [Amelia Bela Ersanta] - [263140707111120]
  2. [Intan Purnamasari] - [263140707111131]
  3. [Shevania Rapmaulina Manurung] - [263140707111118]

## Profil Singkat Mitra
* **Nama Usaha:** Toko Sumber Alam Jaya
* **Bidang Usaha:** Penjualan Alat Tulis Kantor (ATK) dan perlengkapan sekolah.
* **Alamat:** [Jl. Raya Arjowinangun No. 10, Arjowinangun, Kec. Kedungkandang, Kota Malang, Jawa Timur 65132.]

## Permasalahan Mitra
Berdasarkan hasil survei dan wawancara langsung (*onsite visit*) di ATK Alam Jaya, ditemukan beberapa kendala operasional:
1. Pencatatan transaksi penjualan masih dilakukan secara manual sehingga terkadang terdapat transaksi yang tidak tercatat.
2. Pengecekan stok barang membutuhkan waktu karena pemilik harus memeriksa persediaan satu per satu secara langsung.
3. Sering terjadi ketidaksesuaian antara jumlah stok yang sebenarnya dengan catatan karena stok tidak langsung diperbarui setelah barang terjual.
4. Rekapitulasi total pendapatan harian harus dihitung ulang satu per satu dari tumpukan nota di akhir jam operasional.
5. Pemantauan persediaan barang kurang efektif, terutama ketika jumlah dan jenis barang yang dikelola semakin banyak.

## Solusi yang Dikembangkan
Sistem Kasir ATK Alam Jaya berbasis CLI menggunakan TypeScript dengan fitur utama:
* **Manajemen & Cek Stok Otomatis:** Menampilkan daftar produk, harga, serta sisa stok yang langsung berkurang setiap kali transaksi berhasil dan dapat ditambah kembali saat barang masuk.
* **Transaksi Kasir & Validasi Input:** Menghitung subtotal belanja secara otomatis, memvalidasi keberadaan kode barang, serta mencegah transaksi jika stok atau uang pembayaran tidak mencukupi.
* **Perhitungan Diskon Otomatis:** Memberikan potongan harga sebesar 5% secara otomatis untuk total belanja minimal Rp100.000.
* **Cetak Struk & Laporan Harian:** Menampilkan rincian struk pembayaran di terminal dan merekap total transaksi serta pendapatan harian secara *real-time*.

## Cara Menjalankan Program
1. Pastikan **Node.js** sudah terinstal di komputer.
2. Buka folder proyek ini menggunakan **Visual Studio Code (VS Code)**.
3. Buka Terminal di VS Code (`Ctrl + ~`), lalu instal dependensi yang dibutuhkan:
   ```bash
   npm install
