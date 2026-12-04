# Portal Digital Gerakan Pramuka Kwarran Cisaga

Aplikasi React + Vite untuk Portal Digital Gerakan Pramuka Kwartir Ranting Cisaga Masa Bakti 2026–2029.

## Menjalankan di komputer

Pastikan Node.js versi LTS sudah terpasang.

```bash
npm install
npm run dev
```

Buka alamat lokal yang ditampilkan Vite (biasanya http://localhost:5173).

## Membuat versi produksi

```bash
npm run build
npm run preview
```

Hasil build berada di folder `dist/`.

## Upload ke GitHub

1. Ekstrak ZIP ini.
2. Buat repository baru di GitHub, misalnya `portal-kwarran-cisaga`.
3. Upload seluruh isi folder proyek (folder `src`, `index.html`, `package.json`, dan file konfigurasi) ke repository. Jangan upload `node_modules`.
4. Buka **Settings → Pages**.
5. Pada **Build and deployment**, pilih **GitHub Actions**.
6. Buat file `.github/workflows/deploy.yml` seperti berikut (atau gunakan file workflow yang sudah disertakan).
7. Setelah workflow selesai, alamat situs tampil di bagian GitHub Pages.

## Catatan penting sebelum dipublikasikan

- Data awal pada aplikasi masih berupa contoh/placeholder dan perlu diperiksa serta diganti dengan data resmi.
- Aplikasi pada sumber awal menyimpan data di state React (belum tersambung ke Firestore/backend). Data yang diedit melalui dashboard tidak otomatis tersimpan permanen dan dapat hilang saat halaman dimuat ulang.
- Login administrator pada kode sumber awal **belum merupakan autentikasi aman**. Jangan gunakan untuk melindungi data atau membuka akses pengelolaan sungguhan di internet. Sebelum digunakan resmi, sambungkan Firebase Authentication dan Firestore, lalu terapkan Firestore Security Rules di Firebase Console.
- Jangan memasukkan kata sandi, kunci privat, atau kredensial rahasia ke dalam kode yang diunggah ke repository publik.

## Teknologi

- React
- Vite
- Tailwind CSS
- Lucide React
