# MabaVibe v2 — Rencana Pengembangan Mode Kelas Realtime (Room & Admin Dashboard)

Dokumen ini merinci rencana pengembangan **MabaVibe** dari aplikasi kuis mandiri (*standalone*) menjadi sistem **Classroom Realtime Room** berbasis QR Code. Pengembangan ini dirancang khusus untuk sesi sosialisasi Universitas Siliwangi oleh **KKN 55 Karangresik** di kelas SMA, di mana **1 Admin (Desktop/Laptop + Proyektor)** memandu satu kelas secara serentak dan memantau progres serta hasil seluruh siswa secara *real-time*.

---

## 1. Tujuan & Ringkasan Perubahan

| Aspek | Versi 1 (Saat Ini) | Versi 2 (Pengembangan) |
| :--- | :--- | :--- |
| **Cara Masuk Siswa** | Buka link langsung & main sendiri | **Scan QR Code** dari layar proyektor → otomatis masuk ke Room kelas |
| **Kontrol Sesi** | Mandiri tanpa sinkronisasi | **Lobby + Start Serentak** (siswa kumpul dulu, Admin klik *Mulai*, lalu siswa lanjut mandiri) |
| **Pemantauan** | Tidak ada tampilan admin | **Dashboard Admin Desktop-First** untuk pantau progres live & hasil akhir seluruh siswa |
| **Infrastruktur** | Client-side only | **Ringan tanpa database permanen** (*stateful in-memory realtime room*) |
| **Ketahanan Sinyal** | Lokal di browser | **Auto-Reconnect + Local Backup (`localStorage`)** agar tetap jalan saat sinyal HP drop |

---

## 2. Arsitektur Teknis (Ringan Tanpa Database Permanen)

Karena fokus utamanya adalah sesi live di kelas (30 menit per kelas) tanpa kebutuhan manajemen database jangka panjang, arsitektur yang paling ideal, gratis, dan responsif adalah:

### Rekomendasi Stack Utama
- **Frontend (Tetap):** React + Vite + Tailwind CSS + `react-router-dom` (deploy di **Vercel**).
- **Realtime Engine (Tanpa DB Permanen):** **PartyKit** (berjalan di Cloudflare Edge, gratis untuk trafik KKN, mendukung WebSocket *stateful in-memory* per Room).
  - *Mengapa PartyKit?* Setiap kode Room (mis. `XI-IPA1` atau `MV-4829`) otomatis memiliki 1 instance memori kecil yang menyimpan daftar peserta, status lobby/bermain, progres, dan hasil akhir selama sesi berlangsung—tanpa perlu setup PostgreSQL/Firestore.
  - *Alternatif:* **Pusher Channels** atau **Ably** (namun perlu mekanisme penyimpanan state di sisi client Admin jika Admin tidak sengaja *refresh*).
- **QR Code Generator:** `qrcode.react` (render SVG tajam langsung di layar proyektor, 0 request eksternal).
- **Export Rekap (Opsional di akhir sesi):** Konversi state memori di browser Admin langsung menjadi file `.csv` untuk dokumentasi laporan proker KKN (tanpa perlu database).

### Diagram Alur Komunikasi
```text
[Laptop Admin / Proyektor] <──── WebSocket (Host) ────> [PartyKit Room Server]
                                                            ▲   ▲   ▲
                                                            │   │   │  WebSocket (Student)
                                                      [HP 1] [HP 2] ... [HP 40]
                                                   (Backup lokal di localStorage)
```

---

## 3. Struktur Routing & Pembagian Tampilan

Aplikasi akan dibagi menjadi dua pengalaman berbeda sesuai perangkat:

1. **Tampilan Mobile-First (Siswa)**
   - `/` — Halaman masuk manual (input Kode Room jika gagal scan QR, atau tombol *Mode Latihan/Solo* sebagai cadangan).
   - `/join/:roomCode` — Tujuan langsung dari **QR Code**. Siswa langsung melihat nama kelas/room, mengisi **Nama Panggilan** + pilih **Gender (L/P)**, lalu masuk ke **Ruang Tunggu (Lobby)**.
2. **Tampilan Desktop-First (Admin / Proyektor)**
   - `/admin` — Halaman akses Admin dilindungi **PIN / Passcode Panitia KKN** (cepat dibuka di kelas tanpa login email/password). Setelah masuk, Admin bisa membuat Room baru (isi nama sekolah/kelas, mis. *SMAN 1 Jamanis — XI IPA 2*).
   - `/admin/room/:roomCode` — **Dashboard Utama Room** (dioptimalkan untuk layar laptop 1280px+ & proyektor 16:9).

---

## 4. Alur Permainan Baru (*User Flow v2*)

### A. Tahap 1 — Persiapan & Lobby (2–3 Menit)
1. Admin membuka `/admin`, memasukkan **PIN Panitia KKN**, lalu klik **"Buat Room Baru"** (opsional: ketik nama kelas, misal `XII IPS 1`).
2. Sistem menghasilkan **Kode Room 4–6 karakter** (misal `UNSIL7` atau `4829`) beserta **QR Code ukuran besar** yang mengarah ke `https://mabavibe.vercel.app/join/4829`.
3. Siswa di kelas melakukan *scan* QR Code dengan kamera HP → mengisi Nama Panggilan & Gender → klik **"Gabung Room"**.
4. Di layar proyektor/laptop Admin, nama siswa muncul secara *real-time* di daftar Lobby lengkap dengan jumlah peserta bergabung (`34 Siswa Bergabung`).
5. Admin dapat menghapus peserta duplikat (jika ada siswa salah ketik nama/double tab) sebelum mulai.

### B. Tahap 2 — Start Serentak & Live Progress (5–7 Menit)
1. Setelah semua siswa siap, Admin menekan tombol **"Mulai Permainan Serentak!"**.
2. Seluruh HP siswa di Lobby otomatis berpindah dari layar tunggu ke **Babak 1 — Soal 1** secara bersamaan.
3. Siswa mengerjakan 14 soal + 3 mini-game sesuai kecepatan masing-masing (*self-paced*).
4. Setiap siswa menyelesaikan 1 soal atau 1 mini-game, HP siswa mengirim *payload* ringan (~100 byte) berisi progres (`step: 1..17`, `stageLabel`) ke server.
5. Di layar laptop Admin, **Live Progress Board** terus bergerak *real-time* menampilkan siapa yang sedang di Babak 1, Mini-Game Swipe, Budget, Arcade, hingga yang sudah **Selesai**.

### C. Tahap 3 — Hasil Akhir & Diskusi Kelas (10–15 Menit)
1. Begitu siswa selesai, HP siswa menampilkan **Kartu Hasil + Maskot Chibi + tombol Download IG Story (9:16)** seperti di v1, sekaligus mengirimkan hasil final (`winnerFaculty`, `professionTitle`, `matchPercent`, `top3`) ke Room.
2. Di layar Desktop Admin, hasil tersebut langsung masuk ke:
   - **Grafik Distribusi 7 Fakultas Unsil** (jumlah & persentase siswa per fakultas di kelas tersebut).
   - **Tabel Hasil Lengkap Siswa** (Nama, Gender, Fakultas Rekomendasi, Julukan Profesi, Peran Pensi).
3. Admin dapat mengklik nama salah satu siswa untuk mengaktifkan **Mode Spotlight Proyektor** (menampilkan kartu hasil siswa tersebut dalam ukuran besar di proyektor untuk bahan diskusi bersama mahasiswa KKN lintas fakultas).
4. Sebelum menutup tab, Admin dapat mengklik **"Unduh Rekap Kelas (.CSV)"** sebagai data dokumentasi sosialisasi KKN 55 Karangresik.

---

## 5. Spesifikasi Fitur Dashboard Admin (Desktop-First) — Terkonfirmasi (8/8 Fitur)

Dashboard `/admin/room/:roomCode` dirancang dengan tata letak lebar (*widescreen*) dan 3 mode tampilan (*tab/state*) yang bisa diganti dengan 1 klik, mencakup seluruh 8 fitur berikut:

### 1. Mode Proyektor Lobby (QR Code Besar & Peserta Masuk)
- **Panel Kiri:** QR Code besar resolusi tinggi + URL singkat + Kode Room besar (mudah di-scan dari bangku belakang kelas).
- **Panel Kanan:** Daftar kartu/chip siswa yang sudah bergabung secara *real-time* beserta total peserta (`N Siswa Bergabung`), dan tombol utama **"Mulai Sesi Serentak"**.

### 2. Tabel / Grid Live Progress per Siswa
- **Header Ringkasan:** Total peserta, jumlah *Sedang Mengerjakan*, jumlah *Selesai*, dan timer durasi sesi berjalan.
- **Monitoring Real-Time per Siswa:**
  - Nama & badge Gender (`L`/`P`)
  - Status koneksi (dot hijau = Online, kuning = Reconnecting)
  - Progress bar visual (`0% – 100%`) + label tahap saat ini (mis. `Babak 2 • Soal 8/14` atau `Mini-Game 3 • Tangkap Gear`)
  - Badge hasil fakultas & julukan profesi otomatis muncul begitu siswa selesai.

### 3. Grafik Live Distribusi 7 Fakultas Unsil & Julukan Profesi
- Bar/Card statistik real-time untuk `FT`, `FEB`, `FKIP`, `FIK`, `FP`, `FISIP`, dan `FAI` dengan warna identitas masing-masing fakultas, menampilkan jumlah serta persentase siswa yang cocok di tiap fakultas dan ringkasan julukan profesinya.

### 4. Mode Spotlight Proyektor
- Admin dapat mengklik 1 siswa yang sudah selesai untuk membuka tampilan *fullscreen modal* yang ramah proyektor—menampilkan **Maskot Chibi, Nama Siswa, Fakultas Rekomendasi, Julukan Profesi, Prospek Kerja, dan Daftar Prodi Unsil** untuk sesi diskusi kelas 15 menit.

### 5. Filter & Pencarian Siswa per Fakultas
- Kolom pencarian nama siswa + tombol filter per kode fakultas (`Semua`, `FT`, `FEB`, `FKIP`, `FIK`, `FP`, `FISIP`, `FAI`) agar panitia KKN lintas fakultas mudah memanggil perwakilan siswa sesuai hasil fakultasnya.

### 6. Kontrol Moderasi Room
- **Kick Peserta Duplikat:** Hapus peserta salah ketik/double tab langsung dari Lobby maupun saat sesi berjalan.
- **Kunci / Buka Room (`Lock Room`):** Mencegah siswa baru/orang luar masuk ke room setelah kuota kelas lengkap atau sesi sudah berjalan.
- **Akhiri Sesi (`End Room`):** Mengunci seluruh pengiriman jawaban baru di akhir sesi.

### 7. Export Rekap Kelas ke CSV / Excel
- Tombol **"Unduh Rekap Kelas (.CSV)"** yang mengonversi seluruh data hasil siswa langsung dari memori browser Admin (tanpa perlu database) dengan kolom: `No, Nama, Gender, Fakultas, Julukan Profesi, Peran Pensi, Match %, Status, Waktu Selesai` — kompatibel langsung dibuka di Microsoft Excel / Google Sheets untuk laporan proker KKN 55 Karangresik.

### 8. Toggle Privasi Proyektor
- Tombol cepat (*hotkey/button*) di header Dashboard untuk menyembunyikan atau menyamarkan nama siswa sementara saat laptop masih terhubung ke proyektor agar tampilan kelas tetap rapi dan privasi terjaga.

---

## 6. Mekanisme Ketahanan Sinyal Lemah (*Auto-Reconnect & Local Backup*)

Mengingat kondisi sinyal di kelas SMA sering tidak stabil saat 30–40 siswa mengakses bersamaan:

1. **Identitas Peserta Persisten (`participantId`):**
   - Saat siswa gabung room, browser membuat `participantId` unik (UUID) dan menyimpannya di `localStorage` beserta `roomCode`, `playerName`, `gender`, dan seluruh jawaban sementara.
2. **Offline-First Quiz Execution:**
   - Proses menjawab 14 soal dan memainkan 3 mini-game tetap berjalan **100% lokal di HP siswa** tanpa menunggu respon server (zero lag saat klik jawaban atau main Canvas arcade).
   - Pengiriman progres ke WebSocket bersifat *fire-and-forget* di latar belakang.
3. **Auto-Reconnect & State Resync:**
   - Jika WebSocket terputus, indikator kecil *"Menyambung ulang..."* muncul tanpa mengganggu kuis.
   - Begitu sinyal kembali (atau siswa tidak sengaja me-*refresh* browser), HP siswa otomatis *reconnect* membawa `participantId` yang sama dan langsung mengirim status progres/hasil terakhir ke Admin—tanpa menduplikasi nama di layar Admin.

---

## 7. Keamanan & Akses Admin Sederhana

- **PIN Panitia KKN:** Disimpan sebagai environment variable (`ADMIN_PIN` di server PartyKit). Saat Admin membuka `/admin`, form meminta PIN (mis. 6 digit) dan memvalidasinya ke server untuk mendapatkan `hostToken` sementara.
- **Otorisasi Event Room:** Event sensitif (`START_GAME`, `KICK_PARTICIPANT`, `END_ROOM`) hanya diproses oleh server jika menyertakan `hostToken` yang valid, sehingga siswa tidak bisa memicu start/kick lewat Inspect Element.

---

## 8. Struktur Data Room & Protokol Event WebSocket

### State In-Memory per Room (di PartyKit Server)
```json
{
  "roomCode": "4829",
  "className": "SMAN 1 Jamanis - XI IPA 2",
  "status": "LOBBY",
  "isLocked": false,
  "createdAt": 1796660000000,
  "startedAt": null,
  "participants": {
    "p_9f82a": {
      "id": "p_9f82a",
      "name": "Raka",
      "gender": "l",
      "connected": true,
      "step": 6,
      "totalSteps": 17,
      "stageLabel": "Mini-Game 1 • Rapat Kilat",
      "finished": false,
      "result": null
    }
  }
}
```

### Daftar Event Realtime
- **Siswa → Server:**
  - `JOIN_ROOM` `{ participantId, name, gender }`
  - `PROGRESS_UPDATE` `{ participantId, step, stageLabel }`
  - `SUBMIT_RESULT` `{ participantId, winnerId, facultyName, title, matchPercent, top3 }`
- **Admin → Server:**
  - `ADMIN_AUTH` `{ hostToken }`
  - `START_GAME` `{}`
  - `TOGGLE_LOCK` `{ isLocked }`
  - `KICK_PARTICIPANT` `{ participantId }`
  - `END_ROOM` `{}`
- **Server → Client:**
  - `ROOM_STATE` (snapshot lengkap khusus untuk Admin setiap ada perubahan, ter-throttle ~250ms agar hemat bandwidth)
  - `GAME_STARTED` (broadcast ke semua siswa di Lobby agar serentak mulai)
  - `KICKED` (khusus ke peserta yang dihapus Admin)

---

## 9. Rencana Struktur File & Modul Baru

```text
MabaVibe/
├── party/
│   └── room.ts                        # PartyKit WebSocket server (state room & event handler)
├── partykit.json                      # Konfigurasi deploy PartyKit
├── src/
│   ├── main.jsx                       # Tambah BrowserRouter (react-router-dom)
│   ├── hooks/
│   │   ├── useStudentRoom.js          # Koneksi WebSocket siswa + localStorage backup & auto-reconnect
│   │   └── useAdminRoom.js            # Koneksi WebSocket admin + kontrol room & export CSV
│   ├── pages/
│   │   ├── HomeJoinPage.jsx           # Input kode room manual / fallback mode solo
│   │   ├── StudentRoomPage.jsx        # Alur siswa: Join -> Lobby -> Game (komponen v1) -> Result
│   │   ├── AdminAuthPage.jsx          # Halaman /admin (PIN Panitia + Form Buat Room)
│   │   └── AdminDashboardPage.jsx     # Dashboard Desktop Admin (Lobby QR, Live Progress, Rekap)
│   └── components/
│       ├── student/
│       │   └── StudentLobby.jsx       # Layar tunggu siswa sebelum Admin klik Mulai
│       └── admin/
│           ├── LobbyQRPanel.jsx       # Panel QR Code besar + daftar peserta masuk
│           ├── LiveProgressTable.jsx  # Tabel/grid pemantauan progres 1 kelas secara live
│           ├── FacultyStatsChart.jsx  # Grafik distribusi 7 fakultas Unsil
│           └── SpotlightModal.jsx     # Tampilan proyektor untuk bahas hasil 1 siswa
```

*Catatan: Seluruh komponen game inti dari v1 (`QuizScreen`, `MiniGameSwipe`, `MiniGameBudget`, `MiniGameArcade`, `LoadingScreen`, `ResultScreen`, `StoryExportCard`, `scoring.js`, `sound.js`) **tetap dipakai ulang tanpa perlu ditulis dari nol**.*

---

## 10. Roadmap Implementasi Bertahap

### Fase 1 — Setup Routing & Realtime Server (PartyKit)
- Tambah `react-router-dom` dan `qrcode.react` di frontend.
- Buat server PartyKit (`party/room.ts`) untuk manajemen Room in-memory, validasi PIN Admin, dan broadcast event.
- Verifikasi komunikasi lokal (`npx partykit dev` + `npm run dev`).

### Fase 2 — Alur Siswa (QR Join, Lobby, & Auto-Reconnect)
- Bangun `/join/:roomCode` dan `StudentLobby.jsx`.
- Integrasikan `useStudentRoom.js` dengan `localStorage` backup untuk jawaban kuis, mini-game, dan `participantId`.
- Hubungkan pengiriman `PROGRESS_UPDATE` dan `SUBMIT_RESULT` dari alur kuis v1.

### Fase 3 — Dashboard Admin Desktop-First
- Bangun `/admin` dengan proteksi PIN Panitia KKN & form pembuatan Room.
- Bangun `/admin/room/:roomCode` dengan 3 tampilan: **Lobby QR Proyektor**, **Live Progress Monitoring**, dan **Rekap Hasil 7 Fakultas + Spotlight + Export CSV**.

### Fase 4 — Pengujian Lapangan & Deploy
- Simulasi beban 30–40 tab/perangkat bergabung bersamaan dalam 1 room.
- Uji skenario *airplane mode* / putus sinyal di tengah kuis lalu aktifkan kembali untuk memastikan *auto-reconnect* tidak menggandakan peserta.
- Deploy server PartyKit (`npx partykit deploy`) dan hubungkan URL WebSocket (`VITE_PARTYKIT_HOST`) di environment variable **Vercel**.
