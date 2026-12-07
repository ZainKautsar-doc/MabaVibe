# MabaVibe — Plan & Dokumentasi Proyek KKN 55 Karangresik

**MabaVibe** adalah web-app kuis interaktif bergaya permainan (*gamified quiz*) berbasis *mobile-first* untuk sosialisasi dan promosi **Universitas Siliwangi (Unsil)** ke siswa SMA. Aplikasi ini dirancang agar bisa langsung diakses lewat *browser* HP via QR Code tanpa perlu mengunduh aplikasi, ringan dibuka bersamaan di kondisi sinyal kurang stabil, dan seru dimainkan dalam sesi kelas 5–10 menit.

---

## 1. Identitas Program Kerja
- **Nama Aplikasi:** MabaVibe
- **Tema Permainan:** Kehidupan Sekolah & Pensi (*Misi Panitia Pensi Terbesar*)
- **Penyelenggara:** KKN 55 KARANGRESIK — Universitas Siliwangi
- **Lokasi & Periode:** Desa Karangresik, Kec. Jamanis, Kab. Tasikmalaya • Desember 2026
- **Media Sosial:** Instagram & TikTok `@kkn55karangresik`
- **Tagar Kampanye:** `#NextMabaUnsil` `#KKN55Karangresik`

---

## 2. Arsitektur Teknis & Optimasi Lapangan
- **Tech Stack:** React + Vite + Tailwind CSS (*client-side only*, tanpa *database* rumit).
- **Hosting:** Vercel (gratis, cepat, siap *deploy* langsung dari GitHub).
- **Audio Ringan (0 KB):** Efek suara klik & *fanfare* hasil dibuat langsung menggunakan **Web Audio API** (tanpa memuat file `.mp3`) lengkap dengan tombol **Mute/Unmute**.
- **Smart Asset Loading:** 14 ilustrasi maskot chibi (7 fakultas × versi Laki-laki & Perempuan) dimuat sesuai hasil akhir dan jenis kelamin yang dipilih siswa di awal. Disarankan mengonversi file `.png` ke `.webp` (lebar ~500px) sebelum *deploy* agar ukuran tiap gambar hanya ~30–50 KB.
- **Export Kartu IG Story (9:16):** Dilengkapi tombol unduh/bagikan kartu hasil berformat 9:16 lengkap dengan logo Unsil, identitas KKN 55 Karangresik, dan akun `@kkn55karangresik`.

---

## 3. Alur Permainan (*User Flow*)
Durasi total permainan dirancang sekitar **5–7 menit**:
1. **Landing Page:** Input **Nama Panggilan** + pilih **Jenis Kelamin** (Laki-laki / Perempuan) untuk menyesuaikan maskot hasil akhir.
2. **Babak 1 — Baru Bentuk Panitia! (Soal 1–5)**
3. **Mini-Game 1 — Rapat Kilat (*Swipe* Kiri / Kanan):** Memilih setuju/skip pada 7 kartu ide Pensi (`+1` poin per kartu yang disetujui).
4. **Babak 2 — H-1 & Hari-H Pensi (Soal 6–10)**
5. **Mini-Game 2 — Atur Budget Pensi (*Resource Allocator*):** Membagi 10 koin anggaran ke 7 pos divisi Pensi (`+1` poin per koin yang dialokasikan).
6. **Babak 3 — Setelah Pensi & Masa Depanmu (Soal 11–14)**
7. **Mini-Game 3 — Tangkap Gear Panitia (*Mini Arcade* 15 Detik):** Menggeser tas panitia di HTML5 Canvas untuk menangkap ikon barang panitia yang jatuh (`+1` poin per barang tertangkap).
8. **Animasi Loading:** Efek dramatis *"Menganalisis Peranmu..."* selama 2 detik.
9. **Kartu Hasil (*Result Card*):** Menampilkan 1 hasil utama (dengan logika *tie-breaker* anti-seri), maskot chibi sesuai gender, julukan profesi, prospek kerja, daftar lengkap seluruh prodi di fakultas rekomendasi, dan tombol **Download IG Story**.

---

## 4. Pemetaan 7 Fakultas Unsil, Profesi & Daftar Prodi

| Kode | Fakultas | Julukan Profesi | Prospek Kerja Utama | Daftar Semua Prodi di Unsil |
| :--- | :--- | :--- | :--- | :--- |
| **FT** | Fakultas Teknik | *The Future Engineer* | Software Engineer, Civil Engineer, Data & System Analyst, Electrical & IoT Engineer, IT Project Manager | Teknik Sipil (S1), Teknik Elektro (S1), Informatika (S1), Sistem Informasi (S1) |
| **FEB** | Fakultas Ekonomi & Bisnis | *The Strategic Business Leader* | Financial Analyst, Auditor/Akuntan, Marketing Strategist, Entrepreneur, Analis Ekonomi & Perbankan | Ekonomi Pembangunan (S1), Manajemen (S1), Akuntansi (S1), Perbankan dan Keuangan (D3) |
| **FKIP** | Fakultas Keguruan & Ilmu Pendidikan | *The Inspiring Educator* | Pendidik/Guru Profesional, EdTech Specialist, Corporate Trainer, Content Educator, Peneliti | Pendidikan Masyarakat (S1), Pend. Bahasa Indonesia (S1), Pend. Bahasa Inggris (S1), Pend. Matematika (S1), Pend. Biologi (S1), Pend. Fisika (S1), Pend. Geografi (S1), Pend. Sejarah (S1), Pend. Ekonomi (S1), Pend. Jasmani (S1) |
| **FIK** | Fakultas Ilmu Kesehatan | *The Health Guardian* | Ahli Gizi (Nutritionist), Praktisi Kesehatan Masyarakat, Spesialis K3, Konsultan Kesehatan, Peneliti | Kesehatan Masyarakat (S1), Gizi (S1) |
| **FP** | Fakultas Pertanian | *The Eco-Agri Innovator* | Agribusiness Manager, Agronomist, Quality Control Pangan, Konsultan Lingkungan, Agri-Tech Entrepreneur | Agroteknologi (S1), Agribisnis (S1) |
| **FISIP** | Fakultas Ilmu Sosial & Ilmu Politik | *The Social Diplomat* | Analis Kebijakan Publik, Public Relations (PR), Jurnalis/Media, Diplomat, Aktivis/NGO | Ilmu Politik (S1) |
| **FAI** | Fakultas Agama Islam | *The Ethical Economist* | Praktisi Perbankan Syariah, Analis Keuangan Islam, Konsultan Bisnis Halal, Pengelola ZISWAF | Ekonomi Syariah (S1), Manajemen Mutu Halal (S1) |

---

## 5. Daftar 14 Skenario Kuis (Tema: Panitia Pensi Terbesar)
*(Setiap jawaban bernilai `+2` poin. Ketujuh fakultas muncul tepat 8 kali secara seimbang).*

### Babak 1: Baru Bentuk Panitia!
1. **Divisi pertama yang langsung kamu daftar saat rapat Pensi:**
   - A. Divisi teknis (panggung, *sound*, lampu, tiket online) → `FT`
   - B. Divisi danus (uang kas, jualan *merch*, cari sponsor) → `FEB`
   - C. Divisi humas & acara (izin, lobi bintang tamu, medsos) → `FISIP`
   - D. Divisi medis & konsumsi (pos P3K, makanan higienis) → `FIK`
2. **Satu "Senjata Andalan" di tas sekolahmu untuk Pensi:**
   - A. *Mini whiteboard* / *slide* untuk jelasin konsep ke tim → `FKIP`
   - B. Buku ide dekorasi ramah lingkungan pakai tanaman → `FP`
   - C. Buku catatan aturan agar transaksi & acara tetap jujur → `FAI`
   - D. Kabel cadangan, obeng mini, dan *powerbank* gede → `FT`
3. **Uang kas Pensi kurang banyak, ide cepatmu:**
   - A. Bikin jualan kekinian & tawarkan paket sponsor ke kafe → `FEB`
   - B. Atur ulang porsi konsumsi agar tetap bergizi tapi hemat → `FIK`
   - C. Kerja sama petani/penjual buah lokal bikin stan jus segar → `FP`
   - D. Ajak alumni, OSIS sekolah lain, & komunitas lokal kolaborasi → `FISIP`
4. **Ada adik kelas baru pertama kali jadi panitia dan masih bingung:**
   - A. Ngajarin pelan-pelan pakai cara asyik sampai dia pede → `FKIP`
   - B. Ngajak ngobrol santai soal niat baik agar dia semangat → `FAI`
   - C. Nunjukin cara pakai alat/aplikasi kerja panitia secara urut → `FT`
   - D. Ngajarin cara bagi tugas rapi biar nggak keteteran → `FEB`
5. **Seminggu sebelum acara, teman panitia mulai capek dan stres:**
   - A. Ingatin istirahat, minum air cukup, dan *stretching* bareng → `FIK`
   - B. Ajak kumpul santai di taman sekolah yang banyak pohon → `FP`
   - C. Bikin sesi curhat bareng panitia buat cari jalan tengah → `FISIP`
   - D. Bikin *games* ringan atau *sharing* seru biar nggak tegang → `FKIP`

### Babak 2: H-1 & Hari-H Pensi (Drama Dimulai!)
6. **Sistem QRIS & tiket online di pintu masuk tiba-tiba *error*:**
   - A. Mastiin pencatatan uang tunai tetap jujur & transparan → `FAI`
   - B. Ngecek jaringan Wi-Fi dan benerin error di laptop *ticketing* → `FT`
   - C. Ngatur ulang alur loket & hitung cepat pemasukan biar nggak selisih → `FEB`
   - D. Cek kondisi penonton antre di panas matahari & siapin air minum → `FIK`
7. **Cuaca mendung, stan makanan lokal terancam sepi/kurang bahan:**
   - A. Atur pasokan bahan segar cadangan & pindahin stan ke tempat aman → `FP`
   - B. Koordinasi pihak sekolah & keamanan buat bikin pengumuman cepat → `FISIP`
   - C. Bikin info seru di panggung buat promosi jajan di stan lokal → `FKIP`
   - D. Ajak panitia berbagi makanan sisa layak makan ke warga sekitar → `FAI`
8. **Momen paling kamu nikmati saat acara puncak Pensi:**
   - A. Di belakang layar ngatur lampu, LED, dan *sound* → `FT`
   - B. Mantau tiket & bazar laris manis sampai untung gede → `FEB`
   - C. Jadi MC di atas panggung atau ngobrol bareng tamu & media → `FISIP`
   - D. Siaga di pos kesehatan mastiin seluruh penonton aman & sehat → `FIK`
9. **Alumni keren datang menawarkan obrolan rencana kuliah, kamu pilih:**
   - A. Alumni mentor & pembuat platform belajar seru → `FKIP`
   - B. Alumni pebisnis pertanian modern & produk pangan lokal → `FP`
   - C. Alumni ahli ekonomi syariah & bisnis halal berkah → `FAI`
   - D. Alumni *engineer* di perusahaan teknologi besar → `FT`
10. **Ukuran paling utama agar Pensi dibilang "Sukses":**
    - A. Acara untung, sponsor puas, uang kas OSIS aman → `FEB`
    - B. Nggak ada satupun penonton/panitia yang sakit atau celaka → `FIK`
    - C. Sampah terkelola baik & lingkungan sekolah tetap bersih asri → `FP`
    - D. Semua warga sekolah dilibatkan, senang, & berdampak positif → `FISIP`

### Babak 3: Setelah Pensi & Masa Depanmu
11. **Suasana kerja impianmu nanti:**
    - A. Ketemu banyak orang, berbagi ilmu, lihat orang lain jadi bisa → `FKIP`
    - B. Kerja di tempat jujur, tenang, & terasa berkahnya buat banyak orang → `FAI`
    - C. Mecahin masalah teknis seru pakai logika, *coding*, atau rancangan alat → `FT`
    - D. Baca tren pasar, susun strategi jualan, ambil keputusan bisnis gede → `FEB`
12. **Konten TikTok/YouTube yang paling sering bikin lupa waktu:**
    - A. Tips olahraga, info kesehatan ringan, *skincare* aman, makanan sehat → `FIK`
    - B. Video tanaman, jalan-jalan ke alam, kuliner lokal, bisnis hasil kebun → `FP`
    - C. *Podcast* berita viral, debat isu sosial, obrolan pemerintahan → `FISIP`
    - D. Video edukasi seru, trik belajar cepat, bahasa asing, cerita inspiratif → `FKIP`
13. **Jika dapat modal gede bangun proyek impian di daerahmu:**
    - A. Usaha & layanan keuangan syariah bantu pedagang kecil tanpa riba → `FAI`
    - B. Pusat teknologi buat bikin aplikasi, website, dan internet daerah → `FT`
    - C. *Brand* lokal keren yang laku keras sampai ekspor → `FEB`
    - D. Klinik modern & program hidup sehat yang gampang diakses → `FIK`
14. **Julukan paling bikin kamu bangga dari teman satu sekolah:**
    - A. "Si Pecinta Alam & Jagoan Pangan Masa Depan" → `FP`
    - B. "Si Suara Perubahan & Penggerak Masyarakat" → `FISIP`
    - C. "Si Cahaya Ilmu & Mentor Terbaik" → `FKIP`
    - D. "Si Pelopor Bisnis Berkah & Pemimpin Jujur" → `FAI`

---

## 6. Struktur Folder Aset dalam ZIP ini
Salin folder `assets/mascots/` ke dalam `public/mascots/` pada proyek React kamu:

```text
MabaVibe-KKN55-Plan-and-Assets/
├── PLAN.md
└── assets/
    └── mascots/
        ├── ft-l.png      (FT - Laki-laki)
        ├── ft-p.png      (FT - Perempuan)
        ├── feb-l.png     (FEB - Laki-laki)
        ├── feb-p.png     (FEB - Perempuan)
        ├── fkip-l.png    (FKIP - Laki-laki)
        ├── fkip-p.png    (FKIP - Perempuan)
        ├── fik-l.png     (FIK - Laki-laki)
        ├── fik-p.png     (FIK - Perempuan)
        ├── fp-l.png      (FP - Laki-laki)
        ├── fp-p.png      (FP - Perempuan)
        ├── fisip-l.png   (FISIP - Laki-laki)
        ├── fisip-p.png   (FISIP - Perempuan)
        ├── fai-l.png     (FAI - Laki-laki)
        └── fai-p.png     (FAI - Perempuan)
```

---

## 7. Panduan Eksekusi Sosialisasi di SMA (30 Menit)
1. **Pembukaan (5 Menit):** Perkenalan tim KKN 55 Karangresik & *ice breaking*.
2. **Sesi Main Bareng MabaVibe (5–10 Menit):** Tampilkan QR Code link Vercel di proyektor, minta siswa *scan* dan mainkan serentak di HP masing-masing.
3. **Diskusi & Promosi Unsil (15 Menit):** Minta perwakilan siswa menyebutkan hasil profesi & fakultasnya, lalu mahasiswa KKN lintas fakultas berbagi pengalaman kuliah di Unsil, jalur masuk, dan beasiswa. Ajak siswa *upload* kartu hasil ke IG Story dengan tag `@kkn55karangresik`.
