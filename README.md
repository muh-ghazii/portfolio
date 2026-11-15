# Portfolio — Muhammad Ghazi Rakhmadi

React 18 + Vite. Dua tema: gelap (kaca ala Cirrel) dan terang (abu-abu ala PS2), bisa diganti lewat tombol di navigasi.

## Langsung dibuka
Buka `dist/index.html` di browser. Folder `dist/images` harus ikut di sebelahnya.

## Mengedit
1. Pasang Node.js (https://nodejs.org), lalu di folder ini jalankan `npm install` (sekali saja).
2. `npm run dev` lalu buka http://localhost:5173
3. Ubah isi di `src/data.js`. Gambar ada di `public/images/`.
4. `npm run build` untuk membuat ulang folder `dist/`.

## Struktur
- `src/data.js`    semua konten: profil, proyek, prestasi, pengalaman, volunteer, pendidikan, sertifikat, bahasa
- `src/App.jsx`    bagian-bagian halaman
- `src/fx.jsx`     efek interaktif: kursor, bola mengilap, tombol magnetis, kartu tilt, lightbox, animasi
- `src/styles.css` tema dan tampilan
- `public/images/` foto profil, proyek, penghargaan, sertifikat (diambil dari LinkedIn)
