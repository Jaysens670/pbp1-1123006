# Menu Restoran - Kuis 1 PBP

Aplikasi manajemen menu restoran dengan React + TypeScript (Vite), integrasi CRUD ke API Kuis 1 PBP.

## Menjalankan

```bash
npm install
npm run dev
```

Buka http://localhost:5173

## Build

```bash
npm run build
npm run preview
```

## Fitur

- **List Menu** – menampilkan daftar menu dari API
- **Tambah Menu** – form tambah menu (nama dengan awalan NIM, size/label/kategori sesuai ketentuan)
- **Update Menu** – edit menu by ID, penanganan jika data tidak ditemukan
- **Hapus Menu** – konfirmasi lalu hapus dari API

## Struktur

- `src/types/menu.ts` – tipe data menu (Nama, Deskripsi, Harga, Size, Label, Kategori)
- `src/api/menuApi.ts` – pemanggilan endpoint API
- `src/components/` – Navbar, MenuCard, MenuForm
- `src/pages/` – ListMenu, TambahMenu, UpdateMenu

NIM default di form: **1123006**. Ubah konstanta `NIM_PREFIX` di `src/components/MenuForm.tsx` jika perlu.
