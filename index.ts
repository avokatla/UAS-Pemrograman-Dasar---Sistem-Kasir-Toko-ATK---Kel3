import * as readlineSync from 'readline-sync';

// 1. DEFINISI TIPE DATA (INTERFACE)
interface Barang {
    id: string;
    nama: string;
    harga: number;
    stok: number;
}

interface ItemKeranjang {
    barang: Barang;
    jumlah: number;
    subtotal: number;
}

interface Transaksi {
    idTransaksi: string;
    items: ItemKeranjang[];
    totalBelanja: number;
    diskon: number;
    totalBayar: number;
}

// 2. DATA AWAL (ARRAY OF OBJECT)
let daftarBarang: Barang[] = [
    { id: "ATK01", nama: "Buku Tulis Sinar Dunia 38 Lbr", harga: 4500, stok: 50 },
    { id: "ATK02", nama: "Pulpen Standard AE7 Hitam", harga: 2500, stok: 100 },
    { id: "ATK03", nama: "Pensil 2B Faber-Castell", harga: 4000, stok: 40 },
    { id: "ATK04", nama: "Penghapus Karet Putih", harga: 1500, stok: 60 },
    { id: "ATK05", nama: "Kertas HVS A4 70gr (1 Rim)", harga: 48000, stok: 15 }
];

let riwayatTransaksi: Transaksi[] = [];

// 3. KUMPULAN FUNCTION (MODULAR & MEMILIKI PARAMETER/RETURN)

// Function 1: Menampilkan daftar barang yang tersedia
function tampilkanDaftarBarang(data: Barang[]): void {
    console.log("\n=== DAFTAR STOK BARANG ATK ALAM JAYA ===");
    console.log("ID\t| Nama Barang\t\t\t| Harga\t\t| Stok");
    console.log("----------------------------------------------------------------");
    for (let i = 0; i < data.length; i++) {
        const b = data[i];
        console.log(`${b.id}\t| ${b.nama.padEnd(28, ' ')}\t| Rp${b.harga}\t| ${b.stok}`);
    }
    console.log("----------------------------------------------------------------\n");
}

// Function 2: Mencari barang berdasarkan ID (Menggunakan Parameter & Return)
function cariBarangById(id: string): Barang | undefined {
    for (let i = 0; i < daftarBarang.length; i++) {
        if (daftarBarang[i].id.toUpperCase() === id.toUpperCase()) {
            return daftarBarang[i];
        }
    }
    return undefined;
}

// Function 3: Menghitung diskon otomatis (Diskon 5% jika belanja >= Rp100.000)
function hitungDiskon(totalKotor: number): number {
    if (totalKotor >= 100000) {
        return totalKotor * 0.05;
    }
    return 0;
}

// Function 4: Memproses transaksi kasir
function prosesTransaksi(): void {
    let keranjang: ItemKeranjang[] = [];
    let lanjutBeli: string = "y";

    console.log("\n=== TRANSAKSI BARU ===");
    tampilkanDaftarBarang(daftarBarang);

    while (lanjutBeli.toLowerCase() === "y") {
        const inputId = readlineSync.question("Masukkan ID Barang: ");
        const barangDitemukan = cariBarangById(inputId);

        // Validasi keberadaan barang
        if (!barangDitemukan) {
            console.log("[!] Barang dengan ID tersebut tidak ditemukan.");
            continue;
        }

        const jumlahBeli = Number(readlineSync.question(`Jumlah beli (${barangDitemukan.nama}): `));

        // Validasi input angka dan ketersediaan stok
        if (isNaN(jumlahBeli) || jumlahBeli <= 0) {
            console.log("[!] Jumlah beli tidak valid.");
            continue;
        }

        if (jumlahBeli > barangDitemukan.stok) {
            console.log(`[!] Stok tidak mencukupi. Sisa stok: ${barangDitemukan.stok}`);
            continue;
        }

        // Masukkan ke keranjang & kurangi stok sementara
        const subtotal = barangDitemukan.harga * jumlahBeli;
        keranjang.push({
            barang: barangDitemukan,
            jumlah: jumlahBeli,
            subtotal: subtotal
        });
        barangDitemukan.stok -= jumlahBeli;

        lanjutBeli = readlineSync.question("Tambah barang lain? (y/n): ");
    }

    if (keranjang.length === 0) {
        console.log("Transaksi dibatalkan karena keranjang kosong.\n");
        return;
    }

    // Hitung total belanja & diskon
    let totalKotor = 0;
    for (const item of keranjang) {
        totalKotor += item.subtotal;
    }
    const diskon = hitungDiskon(totalKotor);
    const totalAkhir = totalKotor - diskon;

    console.log(`\nTotal Belanja : Rp${totalKotor}`);
    console.log(`Diskon (5%)   : Rp${diskon}`);
    console.log(`Total Tagihan : Rp${totalAkhir}`);

    // Proses pembayaran
    let uangBayar = 0;
    while (uangBayar < totalAkhir) {
        uangBayar = Number(readlineSync.question("Masukkan Uang Tunai: Rp"));
        if (isNaN(uangBayar) || uangBayar < totalAkhir) {
            console.log("[!] Uang pembayaran kurang atau tidak valid!");
        }
    }

    const kembalian = uangBayar - totalAkhir;
    const idTrx = `TRX-${riwayatTransaksi.length + 1}`;

    // Simpan ke riwayat transaksi
    riwayatTransaksi.push({
        idTransaksi: idTrx,
        items: keranjang,
        totalBelanja: totalKotor,
        diskon: diskon,
        totalBayar: totalAkhir
    });

    // Cetak Struk
    console.log("\n========================================");
    console.log("         STRUK ATK ALAM JAYA            ");
    console.log(`No. Transaksi : ${idTrx}`);
    console.log("----------------------------------------");
    for (const item of keranjang) {
        console.log(`${item.barang.nama} x${item.jumlah} = Rp${item.subtotal}`);
    }
    console.log("----------------------------------------");
    console.log(`Total Kotor   : Rp${totalKotor}`);
    console.log(`Diskon        : Rp${diskon}`);
    console.log(`Total Bayar   : Rp${totalAkhir}`);
    console.log(`Tunai         : Rp${uangBayar}`);
    console.log(`Kembalian     : Rp${kembalian}`);
    console.log("========================================\n");
}

// Function 5: Menambah stok barang yang sudah ada
function tambahStokBarang(): void {
    tampilkanDaftarBarang(daftarBarang);
    const id = readlineSync.question("Masukkan ID Barang yang akan ditambah stoknya: ");
    const barang = cariBarangById(id);

    if (!barang) {
        console.log("[!] ID Barang tidak ditemukan.\n");
        return;
    }

    const tambahan = Number(readlineSync.question(`Jumlah stok masuk untuk ${barang.nama}: `));
    if (isNaN(tambahan) || tambahan <= 0) {
        console.log("[!] Jumlah tambahan harus angka lebih dari 0.\n");
        return;
    }

    barang.stok += tambahan;
    console.log(`[v] Stok ${barang.nama} berhasil diperbarui menjadi ${barang.stok}.\n`);
}

// Function 6: Menampilkan laporan pendapatan harian
function tampilkanLaporan(): void {
    console.log("\n=== LAPORAN PENJUALAN HARIAN ===");
    if (riwayatTransaksi.length === 0) {
        console.log("Belum ada transaksi hari ini.\n");
        return;
    }

    let totalPendapatan = 0;
    for (const trx of riwayatTransaksi) {
        console.log(`${trx.idTransaksi} | Item: ${trx.items.length} jenis | Total: Rp${trx.totalBayar}`);
        totalPendapatan += trx.totalBayar;
    }
    console.log("----------------------------------------");
    console.log(`Total Transaksi  : ${riwayatTransaksi.length}`);
    console.log(`Total Pendapatan : Rp${totalPendapatan}\n`);
}

// 4. PROGRAM UTAMA (MAIN LOOP)
function main(): void {
    let berjalan = true;

    while (berjalan) {
        console.log("=== SISTEM KASIR ATK ALAM JAYA ===");
        console.log("1. Lihat Daftar Barang & Stok");
        console.log("2. Transaksi Kasir");
        console.log("3. Tambah Stok Barang");
        console.log("4. Laporan Penjualan Harian");
        console.log("0. Keluar");

        const pilihan = readlineSync.question("Pilih menu (0-4): ");

        switch (pilihan) {
            case "1":
                tampilkanDaftarBarang(daftarBarang);
                break;
            case "2":
                prosesTransaksi();
                break;
            case "3":
                tambahStokBarang();
                break;
            case "4":
                tampilkanLaporan();
                break;
            case "0":
                console.log("Terima kasih telah menggunakan Sistem Kasir ATK Alam Jaya.");
                berjalan = false;
                break;
            default:
                console.log("[!] Pilihan menu tidak valid.\n");
        }
    }
}

main();