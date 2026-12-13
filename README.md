# Rumah Makan Serasa — Website Menu

Website profil dan daftar menu Warung Serasa (React + Vite + Tailwind).

## Persyaratan

- **Node.js 20.19 atau lebih baru** (atau 22.12+). Vite 8 tidak bisa berjalan di Node versi lebih lama dan akan menampilkan error saat `npm run dev` atau `npm run build`.
- Cek versi Anda dengan `node -v`.

## Menjalankan di komputer

1. Pasang dependensi: `npm install`
2. Jalankan mode pengembangan: `npm run dev` (buka http://localhost:3000)
3. Build produksi: `npm run build`, lalu cek hasilnya dengan `npm run preview`

File `.env` tidak diperlukan untuk menjalankan website ini.

## Mengubah isi

Nomor WhatsApp, alamat, daftar menu, dan harga ada di `src/data/restaurantData.ts`.
