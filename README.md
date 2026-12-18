# AL-MAKTABAH AL-IDARIYAH

Direktori Tematik Hadis untuk Praktik Manajemen Modern — Klaster 1: Manajemen SDM & Kepemimpinan.

## Struktur proyek

```text
al-maktabah-al-idariyah/
├── index.html                 # Halaman 1: Cover dan visi direktori
├── peta-konsep.html           # Halaman 2: Peta konsep interaktif
├── panduan.html               # Halaman 3: Metode dan klasifikasi hadis
├── klaster-1.html             # Halaman 4: Daftar 5 hadis Klaster 1
├── daftar-pustaka.html        # Halaman 5: Daftar pustaka
├── refleksi.html              # Halaman 6: Refleksi manajerial
├── hadis/
│   ├── hadis-01.html          # Detail hadis amanah pemimpin
│   ├── hadis-02.html          # Detail hadis upah pekerja
│   ├── hadis-03.html          # Detail hadis ihsan/profesionalisme
│   ├── hadis-04.html          # Detail hadis kepemimpinan humanis
│   └── hadis-05.html          # Detail hadis la dharar
└── assets/
    ├── css/style.css
    └── js/
        ├── config.js
        ├── hadith-data.js
        └── app.js
```

Jumlah: **11 halaman HTML** (6 halaman utama + 5 halaman detail hadis).

## 1. Identitas mahasiswa

Identitas mahasiswa (nama, NIM, kelas, dan nomor presensi) tidak ditampilkan pada website. Cantumkan identitas tersebut pada PDF pengumpulan bersama tautan website yang sudah dipublikasikan.

Jika ingin mengubah judul, tagline, atau visi direktori, buka `assets/js/config.js`.

## 2. Edit materi hadis

Materi lima hadis disimpan dalam `assets/js/hadith-data.js`. Setiap objek hadis memuat:

1. Teks Arab dan terjemah.
2. Nama kitab, pengarang, dan nomor hadis.
3. Penjelasan jenis kitab berdasarkan sistematika.
4. Representasi enam jenis kitab di dalam direktori.
5. Status kuantitas dan alasan.
6. Status kualitas dan catatan ulama pentahqiq.
7. Analisis POAC.
8. Studi kasus perusahaan Indonesia dan tautan sumber.

## 3. Preview di komputer

Cara paling sederhana: buka `index.html` di browser.

Untuk preview yang lebih stabil, buka terminal pada folder proyek lalu jalankan:

```bash
python -m http.server 8000
```

Kemudian buka `http://localhost:8000`.

## 4. Upload dan publish melalui GitHub Pages

1. Buat repository baru di GitHub, misalnya `al-maktabah-al-idariyah`.
2. Upload seluruh isi folder proyek ini ke root repository (jangan hanya upload file ZIP).
3. Pastikan `index.html` berada langsung di root repository.
4. Buka **Settings → Pages**.
5. Pada bagian **Build and deployment**, pilih **Deploy from a branch**.
6. Pilih branch `main` dan folder `/ (root)`, lalu klik **Save**.
7. Tunggu proses deployment selesai. GitHub akan menampilkan alamat website.

## Catatan akademik sebelum dikumpulkan

- Nomor hadis dapat berbeda menurut edisi kitab. Nomor yang dicantumkan di direktori mengikuti rujukan yang disebutkan pada masing-masing entri.
- Hadis “Berikan upah pekerja sebelum kering keringatnya” dinilai sahih oleh Al-Albani dalam *Shahih Ibn Majah* No. 1995, tetapi terdapat ulama yang mengkritik sanad riwayat Ibn Majah No. 2443. Perbedaan penilaian ini sengaja dicantumkan.
- Hadis tentang “ihsan” dalam Shahih Muslim digunakan sebagai landasan etika mutu/profesionalisme. Penerapan pada pekerjaan adalah pengembangan nilai, bukan makna literal hadis tentang profesi.
- Riwayat “la dharar wa la dhirar” dalam Al-Muwaththa’ Malik memiliki jalur mursal. Entri utama menggunakan jalur Abu Sa’id dalam Al-Mustadrak al-Hakim; keduanya tidak boleh disamakan kualitas sanadnya.
- Kasus perusahaan merupakan contoh analisis berdasarkan pemberitaan yang ditautkan. Baca sumber asli dan jaga konteks serta status informasi (misalnya keterangan serikat pekerja, hasil pemeriksaan, atau pernyataan perusahaan).
- Lengkapi detail edisi, jilid, halaman, penerbit, dan tahun terbit dari kitab/buku yang benar-benar digunakan sebelum penyerahan final.

## Fitur website

- Navigasi antarhalaman.
- Peta konsep dengan tautan yang dapat diklik.
- Pencarian lima hadis pada halaman Klaster 1.
- Tampilan responsif untuk HP dan laptop.
- Mode gelap/terang.
- Daftar isi pada halaman detail hadis.
- Progres membaca.
- Cetak halaman detail hadis.
- Kolom refleksi yang tersimpan secara lokal pada browser.

Website dibuat dengan HTML, CSS, dan JavaScript murni tanpa database atau framework tambahan.
