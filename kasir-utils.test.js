import test from "node:test";
import assert from "node:assert/strict";
import {
  validasiNamaProduk,
  validasiHarga,
  validasiStok,
  validasiDiskon,
  validasiPembayaran,
  hitungTotalBelanja
} from "./kasir-utils.js";

test("1. Pengujian Validasi Nama Produk", () => {
  assert.equal(validasiNamaProduk("Kopi Susu 2").valid, true);
  assert.equal(validasiNamaProduk("   ").valid, false);
  assert.equal(validasiNamaProduk("12345").valid, false);
  assert.equal(validasiNamaProduk("Kopi^[*").valid, false);
});

test("2. Pengujian Validasi Harga Satuan Barang", () => {
  assert.equal(validasiHarga("15000").valid, true);
  assert.equal(validasiHarga("-5000").valid, false);
  assert.equal(validasiHarga("50*0").valid, false);
  assert.equal(validasiHarga("15.5").valid, false);
});

test("3. Pengujian Validasi Stok Barang", () => {
  assert.equal(validasiStok("25").valid, true);
  assert.equal(validasiStok("0").valid, false);
  assert.equal(validasiStok("150").valid, false);
  assert.equal(validasiStok("^[*").valid, false);
});

test("4. Pengujian Validasi Diskon Transaksi (%)", () => {
  assert.equal(validasiDiskon("10").valid, true);
  assert.equal(validasiDiskon("-5").valid, false);
  assert.equal(validasiDiskon("150").valid, false);
});

test("5. Pengujian Validasi Pembayaran & Kalkulasi Total", () => {
  const kalkulasi = hitungTotalBelanja(50000, 10);
  assert.equal(kalkulasi.totalAkhir, 45000);

  const bayarKurang = validasiPembayaran("30000", kalkulasi.totalAkhir);
  assert.equal(bayarKurang.valid, false);

  const bayarCukup = validasiPembayaran("50000", kalkulasi.totalAkhir);
  assert.equal(bayarCukup.valid, true);
  assert.equal(bayarCukup.kembalian, 5000);
});