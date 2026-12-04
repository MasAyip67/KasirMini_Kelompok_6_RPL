function cekBilanganBulat(raw) {
  if (raw === "") {
    return { val: null, err: "Error: Input tidak boleh kosong!" };
  }

  const temp = raw.startsWith("-") ? raw.slice(1) : raw;

  if (/^\d+\.\d+$/.test(temp)) {
    return { val: null, err: "Error: Input tidak boleh desimal (harus bilangan bulat)!" };
  }

  if (temp === "" || /[^a-zA-Z0-9]/.test(temp)) {
    return { val: null, err: "Error: Input tidak boleh mengandung karakter simbol khusus (contoh: ^, [, \\, *)!" };
  }

  if (/[a-zA-Z]/.test(temp)) {
    return { val: null, err: "Error: Input tidak boleh mengandung huruf!" };
  }

  return { val: parseInt(raw, 10), err: null };
}

// 1. Validasi Nama Produk (Non-spasi, non-simbol, tidak full angka, 3-30 karakter)
export function validasiNamaProduk(inp) {
  const nama = String(inp ?? "").trim();
  if (nama === "") {
    return { valid: false, value: null, msg: "Error: Nama produk tidak boleh kosong atau spasi saja!" };
  }
  if (/[^a-zA-Z0-9 ]/.test(nama)) {
    return { valid: false, value: null, msg: "Error: Nama produk tidak boleh mengandung simbol khusus (contoh: ^, [, \\, *)!" };
  }
  if (/^\d+$/.test(nama.replace(/\s+/g, ""))) {
    return { valid: false, value: null, msg: "Error: Nama produk tidak boleh berisi angka semua!" };
  }
  if (nama.length < 3 || nama.length > 30) {
    return { valid: false, value: null, msg: "Error: Panjang nama produk harus 3 - 30 karakter!" };
  }
  return { valid: true, value: nama, msg: "OK" };
}

// 2. Validasi Harga Satuan Barang (Bilangan bulat minimal Rp 100)
export function validasiHarga(inp) {
  const raw = String(inp ?? "").trim();
  const cek = cekBilanganBulat(raw);
  if (cek.err) return { valid: false, value: null, msg: cek.err };
  if (cek.val < 100) {
    return { valid: false, value: null, msg: "Error: Harga barang minimal Rp 100!" };
  }
  return { valid: true, value: cek.val, msg: "OK" };
}

// 3. Validasi Input Stok Barang (Bilangan bulat 1 - 100)
export function validasiStok(inp) {
  const raw = String(inp ?? "").trim();
  const cek = cekBilanganBulat(raw);
  if (cek.err) return { valid: false, value: null, msg: cek.err };
  if (cek.val < 1 || cek.val > 100) {
    return { valid: false, value: null, msg: "Error: Stok barang harus bilangan bulat antara 1 - 100!" };
  }
  return { valid: true, value: cek.val, msg: "OK" };
}

// 4. Validasi Diskon Transaksi (Bilangan bulat 0% - 100%)
export function validasiDiskon(inp) {
  const raw = String(inp ?? "").trim();
  const cek = cekBilanganBulat(raw);
  if (cek.err) return { valid: false, value: null, msg: cek.err };
  if (cek.val < 0 || cek.val > 100) {
    return { valid: false, value: null, msg: "Error: Diskon harus di antara 0% - 100%!" };
  }
  return { valid: true, value: cek.val, msg: "OK" };
}

// 5. Validasi Pembayaran Kasir (Bilangan bulat >= totalTagihan)
export function validasiPembayaran(inp, totalTagihan) {
  const raw = String(inp ?? "").trim();
  const cek = cekBilanganBulat(raw);
  if (cek.err) return { valid: false, value: null, msg: cek.err };
  if (cek.val < totalTagihan) {
    return { valid: false, value: null, msg: `Error: Uang pembayaran kurang dari total tagihan (Rp ${totalTagihan.toLocaleString("id-ID")})!` };
  }
  return {
    valid: true,
    value: cek.val,
    kembalian: cek.val - totalTagihan,
    msg: "Transaksi Lunas"
  };
}

// 6. Kalkulasi Total Transaksi Kasir
export function hitungTotalBelanja(subtotal, persenDiskon) {
  const potongan = Math.floor((subtotal * persenDiskon) / 100);
  const totalAkhir = subtotal - potongan;
  return { subtotal, potongan, totalAkhir };
}