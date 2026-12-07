export const ROUNDS = {
  1: {
    id: 1,
    badge: 'Babak 1',
    title: 'Baru Bentuk Panitia!',
    subtitle: 'Misi Panitia Pensi Terbesar dimulai dari sini.',
  },
  2: {
    id: 2,
    badge: 'Babak 2',
    title: 'H-1 & Hari-H Pensi',
    subtitle: 'Drama dimulai! Saatnya ambil keputusan cepat.',
  },
  3: {
    id: 3,
    badge: 'Babak 3',
    title: 'Setelah Pensi & Masa Depanmu',
    subtitle: 'Saatnya lihat gambaran besar dirimu di masa depan.',
  },
};

export const QUESTIONS = [
  // Babak 1 (Soal 1-5)
  {
    id: 1,
    round: 1,
    prompt: 'Divisi pertama yang langsung kamu daftar saat rapat Pensi:',
    options: [
      { label: 'A', text: 'Divisi teknis (panggung, sound, lampu, tiket online)', faculty: 'FT' },
      { label: 'B', text: 'Divisi danus (uang kas, jualan merch, cari sponsor)', faculty: 'FEB' },
      { label: 'C', text: 'Divisi humas & acara (izin, lobi bintang tamu, medsos)', faculty: 'FISIP' },
      { label: 'D', text: 'Divisi medis & konsumsi (pos P3K, makanan higienis)', faculty: 'FIK' },
    ],
  },
  {
    id: 2,
    round: 1,
    prompt: 'Satu "Senjata Andalan" di tas sekolahmu untuk Pensi:',
    options: [
      { label: 'A', text: 'Mini whiteboard / slide untuk jelasin konsep ke tim', faculty: 'FKIP' },
      { label: 'B', text: 'Buku ide dekorasi ramah lingkungan pakai tanaman', faculty: 'FP' },
      { label: 'C', text: 'Buku catatan aturan agar transaksi & acara tetap jujur', faculty: 'FAI' },
      { label: 'D', text: 'Kabel cadangan, obeng mini, dan powerbank gede', faculty: 'FT' },
    ],
  },
  {
    id: 3,
    round: 1,
    prompt: 'Uang kas Pensi kurang banyak, ide cepatmu:',
    options: [
      { label: 'A', text: 'Bikin jualan kekinian & tawarkan paket sponsor ke kafe', faculty: 'FEB' },
      { label: 'B', text: 'Atur ulang porsi konsumsi agar tetap bergizi tapi hemat', faculty: 'FIK' },
      { label: 'C', text: 'Kerja sama petani/penjual buah lokal bikin stan jus segar', faculty: 'FP' },
      { label: 'D', text: 'Ajak alumni, OSIS sekolah lain, & komunitas lokal kolaborasi', faculty: 'FISIP' },
    ],
  },
  {
    id: 4,
    round: 1,
    prompt: 'Ada adik kelas baru pertama kali jadi panitia dan masih bingung:',
    options: [
      { label: 'A', text: 'Ngajarin pelan-pelan pakai cara asyik sampai dia pede', faculty: 'FKIP' },
      { label: 'B', text: 'Ngajak ngobrol santai soal niat baik agar dia semangat', faculty: 'FAI' },
      { label: 'C', text: 'Nunjukin cara pakai alat/aplikasi kerja panitia secara urut', faculty: 'FT' },
      { label: 'D', text: 'Ngajarin cara bagi tugas rapi biar nggak keteteran', faculty: 'FEB' },
    ],
  },
  {
    id: 5,
    round: 1,
    prompt: 'Seminggu sebelum acara, teman panitia mulai capek dan stres:',
    options: [
      { label: 'A', text: 'Ingatin istirahat, minum air cukup, dan stretching bareng', faculty: 'FIK' },
      { label: 'B', text: 'Ajak kumpul santai di taman sekolah yang banyak pohon', faculty: 'FP' },
      { label: 'C', text: 'Bikin sesi curhat bareng panitia buat cari jalan tengah', faculty: 'FISIP' },
      { label: 'D', text: 'Bikin games ringan atau sharing seru biar nggak tegang', faculty: 'FKIP' },
    ],
  },

  // Babak 2 (Soal 6-10)
  {
    id: 6,
    round: 2,
    prompt: 'Sistem QRIS & tiket online di pintu masuk tiba-tiba error:',
    options: [
      { label: 'A', text: 'Mastiin pencatatan uang tunai tetap jujur & transparan', faculty: 'FAI' },
      { label: 'B', text: 'Ngecek jaringan Wi-Fi dan benerin error di laptop ticketing', faculty: 'FT' },
      { label: 'C', text: 'Ngatur ulang alur loket & hitung cepat pemasukan biar nggak selisih', faculty: 'FEB' },
      { label: 'D', text: 'Cek kondisi penonton antre di panas matahari & siapin air minum', faculty: 'FIK' },
    ],
  },
  {
    id: 7,
    round: 2,
    prompt: 'Cuaca mendung, stan makanan lokal terancam sepi/kurang bahan:',
    options: [
      { label: 'A', text: 'Atur pasokan bahan segar cadangan & pindahin stan ke tempat aman', faculty: 'FP' },
      { label: 'B', text: 'Koordinasi pihak sekolah & keamanan buat bikin pengumuman cepat', faculty: 'FISIP' },
      { label: 'C', text: 'Bikin info seru di panggung buat promosi jajan di stan lokal', faculty: 'FKIP' },
      { label: 'D', text: 'Ajak panitia berbagi makanan sisa layak makan ke warga sekitar', faculty: 'FAI' },
    ],
  },
  {
    id: 8,
    round: 2,
    prompt: 'Momen paling kamu nikmati saat acara puncak Pensi:',
    options: [
      { label: 'A', text: 'Di belakang layar ngatur lampu, LED, dan sound', faculty: 'FT' },
      { label: 'B', text: 'Mantau tiket & bazar laris manis sampai untung gede', faculty: 'FEB' },
      { label: 'C', text: 'Jadi MC di atas panggung atau ngobrol bareng tamu & media', faculty: 'FISIP' },
      { label: 'D', text: 'Siaga di pos kesehatan mastiin seluruh penonton aman & sehat', faculty: 'FIK' },
    ],
  },
  {
    id: 9,
    round: 2,
    prompt: 'Alumni keren datang menawarkan obrolan rencana kuliah, kamu pilih:',
    options: [
      { label: 'A', text: 'Alumni mentor & pembuat platform belajar seru', faculty: 'FKIP' },
      { label: 'B', text: 'Alumni pebisnis pertanian modern & produk pangan lokal', faculty: 'FP' },
      { label: 'C', text: 'Alumni ahli ekonomi syariah & bisnis halal berkah', faculty: 'FAI' },
      { label: 'D', text: 'Alumni engineer di perusahaan teknologi besar', faculty: 'FT' },
    ],
  },
  {
    id: 10,
    round: 2,
    prompt: 'Ukuran paling utama agar Pensi dibilang "Sukses":',
    options: [
      { label: 'A', text: 'Acara untung, sponsor puas, uang kas OSIS aman', faculty: 'FEB' },
      { label: 'B', text: 'Nggak ada satupun penonton/panitia yang sakit atau celaka', faculty: 'FIK' },
      { label: 'C', text: 'Sampah terkelola baik & lingkungan sekolah tetap bersih asri', faculty: 'FP' },
      { label: 'D', text: 'Semua warga sekolah dilibatkan, senang, & berdampak positif', faculty: 'FISIP' },
    ],
  },

  // Babak 3 (Soal 11-14)
  {
    id: 11,
    round: 3,
    prompt: 'Suasana kerja impianmu nanti:',
    options: [
      { label: 'A', text: 'Ketemu banyak orang, berbagi ilmu, lihat orang lain jadi bisa', faculty: 'FKIP' },
      { label: 'B', text: 'Kerja di tempat jujur, tenang, & terasa berkahnya buat banyak orang', faculty: 'FAI' },
      { label: 'C', text: 'Mecahin masalah teknis seru pakai logika, coding, atau rancangan alat', faculty: 'FT' },
      { label: 'D', text: 'Baca tren pasar, susun strategi jualan, ambil keputusan bisnis gede', faculty: 'FEB' },
    ],
  },
  {
    id: 12,
    round: 3,
    prompt: 'Konten TikTok/YouTube yang paling sering bikin lupa waktu:',
    options: [
      { label: 'A', text: 'Tips olahraga, info kesehatan ringan, skincare aman, makanan sehat', faculty: 'FIK' },
      { label: 'B', text: 'Video tanaman, jalan-jalan ke alam, kuliner lokal, bisnis hasil kebun', faculty: 'FP' },
      { label: 'C', text: 'Podcast berita viral, debat isu sosial, obrolan pemerintahan', faculty: 'FISIP' },
      { label: 'D', text: 'Video edukasi seru, trik belajar cepat, bahasa asing, cerita inspiratif', faculty: 'FKIP' },
    ],
  },
  {
    id: 13,
    round: 3,
    prompt: 'Jika dapat modal gede bangun proyek impian di daerahmu:',
    options: [
      { label: 'A', text: 'Usaha & layanan keuangan syariah bantu pedagang kecil tanpa riba', faculty: 'FAI' },
      { label: 'B', text: 'Pusat teknologi buat bikin aplikasi, website, dan internet daerah', faculty: 'FT' },
      { label: 'C', text: 'Brand lokal keren yang laku keras sampai ekspor', faculty: 'FEB' },
      { label: 'D', text: 'Klinik modern & program hidup sehat yang gampang diakses', faculty: 'FIK' },
    ],
  },
  {
    id: 14,
    round: 3,
    prompt: 'Julukan paling bikin kamu bangga dari teman satu sekolah:',
    options: [
      { label: 'A', text: '"Si Pecinta Alam & Jagoan Pangan Masa Depan"', faculty: 'FP' },
      { label: 'B', text: '"Si Suara Perubahan & Penggerak Masyarakat"', faculty: 'FISIP' },
      { label: 'C', text: '"Si Cahaya Ilmu & Mentor Terbaik"', faculty: 'FKIP' },
      { label: 'D', text: '"Si Pelopor Bisnis Berkah & Pemimpin Jujur"', faculty: 'FAI' },
    ],
  },
];
