# Sistem Pakar — Diagnosa Penurunan FPS PC Gaming

Proyek ini dibuat untuk memenuhi **Tugas Mata Kuliah Kecerdasan Buatan (Artificial Intelligence)**. Aplikasi ini merupakan sistem pakar berbasis web yang dibangun dengan **React JS** dan **Vite** untuk mendiagnosis penyebab penurunan FPS (*frame rate drop*) pada PC Gaming secara terstruktur.

## Data Diri Mahasiswa

| Keterangan | Detail |
| --- | --- |
| **Nama** | Ihsan Ramdani |
| **NIM** | 241011401091 |
| **Kelas** | 05TPLP028 |
| **Program Studi** | Teknik Informatika |
| **Mata Kuliah** | Kecerdasan Buatan |

## Metode & Konsep Kecerdasan Buatan

Sistem pakar ini menggabungkan dua metode utama:

1. **Forward Chaining**
   Mesin inferensi melakukan penelusuran maju dari fakta gejala yang dipilih oleh pengguna (`G01`–`G20`) untuk mencocokkan aturan (*rule*) `IF [Gejala] THEN [Penyebab]` hingga menghasilkan kesimpulan penyebab (`P01`–`P08`).

2. **Certainty Factor (CF)**
   Digunakan untuk menangani ketidakpastian berdasarkan tingkat keyakinan pakar ($CF_{pakar}$) dan tingkat keyakinan pengguna ($CF_{user}$ pada rentang `0.0`–`1.0`):
   - Nilai CF tiap gejala pada aturan:
     $$CF(H, E) = CF_{pakar} \times CF_{user}$$
   - Penggabungan beberapa gejala pada satu hipotesis penyebab:
     $$CF_{combine}(CF_1, CF_2) = CF_1 + CF_2 \times (1 - CF_1)$$

## Ringkasan Basis Pengetahuan

- **20 Gejala (`G01`–`G20`)** dalam 5 kategori: *Suhu & Pendinginan*, *Beban CPU, GPU & Daya*, *RAM, VRAM & Penyimpanan*, *Driver, OS & Latar Belakang*, serta *Pengaturan Game & Visual*.
- **8 Penyebab Utama (`P01`–`P08`)**:
  - `P01`: Thermal Throttling (Overheating CPU/GPU)
  - `P02`: Hardware Bottleneck (Ketidakseimbangan CPU & GPU)
  - `P03`: Kekurangan Kapasitas RAM / Memory Leak
  - `P04`: Driver GPU Bermasalah, Usang, atau Korup
  - `P05`: Storage Lambat atau SSD Hampir Penuh
  - `P06`: Limitasi Daya (Power Plan / PSU Tidak Memadai)
  - `P07`: Beban Aplikasi Latar Belakang & Bloatware/Malware
  - `P08`: Pengaturan Grafis Terlalu Berat / Over-Allocation VRAM
- **30 Aturan Inferensi (`R01`–`R30`)** lengkap dengan bobot $CF_{pakar}$.

## Fitur Aplikasi

- **Konsultasi Diagnosa Interaktif**: Filter kategori gejala, pencarian, dan pemilihan tingkat keyakinan pengguna.
- **Simulasi Kasus Cepat**: Uji langsung skenario umum (*Overheating*, *RAM Penuh*, *Konflik Driver GPU*).
- **Transparansi Perhitungan CF**: Menampilkan tabel aturan yang terpicu dan tahapan perhitungan $CF_{combine}$ pada halaman hasil.
- **Checklist Solusi & Cetak Laporan**: Langkah perbaikan interaktif beserta dukungan cetak laporan (`window.print()`).
- **Eksplorasi Basis Pengetahuan**: Daftar lengkap gejala, penyebab, solusi, dan matriks aturan `IF-THEN`.

## Struktur Proyek

```text
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── App.jsx                   # Root aplikasi & navigasi antar tampilan
    ├── index.css                 # Styling & aturan cetak laporan
    ├── data/
    │   └── knowledgeBase.js      # Data gejala, penyebab, solusi, dan aturan (CF pakar)
    ├── engine/
    │   └── inference.js          # Mesin inferensi Forward Chaining & Certainty Factor
    └── components/
        ├── Navbar.jsx            # Navigasi utama
        ├── HomeView.jsx          # Beranda & simulasi kasus
        ├── DiagnosisView.jsx     # Form konsultasi gejala
        ├── ResultView.jsx        # Hasil diagnosa & trace perhitungan CF
        └── KnowledgeBaseView.jsx # Penampil basis pengetahuan
```

## Prasyarat & Cara Menjalankan di Komputer Lokal

Pastikan perangkat sudah terinstal [Node.js](https://nodejs.org/) (disarankan versi 18 LTS atau lebih baru) dan `npm`.

1. **Clone repository** (atau download dan ekstrak):

2. **Instal dependensi**:
   ```bash
   npm install
   ```

3. **Jalankan server pengembangan**:
   ```bash
   npm run dev
   ```
   Buka URL lokal yang tampil di terminal (umumnya `http://localhost:5173`).

4. **Build produksi (opsional)**:
   ```bash
   npm run build
   npm run preview
   ```

> **Catatan untuk Windows PowerShell:** Jika muncul error *running scripts is disabled on this system* saat menjalankan `npm`, gunakan `npm.cmd install` dan `npm.cmd run dev`, atau jalankan melalui Command Prompt (`cmd`).
