export const FACULTY_IDS = ['FT', 'FEB', 'FKIP', 'FIK', 'FP', 'FISIP', 'FAI'];

export const FACULTIES = {
  FT: {
    id: 'FT',
    slug: 'ft',
    name: 'Fakultas Teknik',
    shortName: 'FT Unsil',
    title: 'The Future Engineer',
    pensiRole: 'Komandan Teknis & Panggung',
    emoji: '⚙️',
    tagline: 'Problem solver logis yang bikin ide mustahil jadi sistem nyata!',
    vibeDescription:
      'Kamu tipe orang yang langsung nyari akar masalah saat sesuatu error. Panggung megah, sound jernih, sampai sistem tiket digital—semua aman di tanganmu karena kamu suka membangun dan merancang solusi.',
    prospects: [
      {
        title: 'Software Engineer',
        description:
          'Merancang, menulis kode, dan mengembangkan aplikasi HP, website, hingga sistem digital.',
      },
      {
        title: 'Civil Engineer',
        description:
          'Merencanakan dan mengawasi pembangunan gedung, jalan raya, jembatan, dan infrastruktur kota.',
      },
      {
        title: 'Data & System Analyst',
        description:
          'Mengolah data dan merancang sistem informasi agar operasional perusahaan makin cepat dan tepat.',
      },
      {
        title: 'Electrical & IoT Engineer',
        description:
          'Mengembangkan sistem kelistrikan, otomasi, dan perangkat pintar (smart device) yang terhubung internet.',
      },
      {
        title: 'IT Project Manager',
        description:
          'Memimpin tim teknologi, mengatur jadwal, dan memastikan proyek aplikasi atau sistem selesai tepat waktu.',
      },
    ],
    prodis: [
      'Teknik Sipil (S1)',
      'Teknik Elektro (S1)',
      'Informatika (S1)',
      'Sistem Informasi (S1)',
    ],
    theme: {
      primary: '#2563EB',
      secondary: '#06B6D4',
      softBg: '#EFF6FF',
      badgeBg: 'rgba(37, 99, 235, 0.2)',
      border: '#3B82F6',
      gradientFrom: '#1D4ED8',
      gradientVia: '#0284C7',
      gradientTo: '#0F172A',
      accentText: '#60A5FA',
    },
  },
  FEB: {
    id: 'FEB',
    slug: 'feb',
    name: 'Fakultas Ekonomi & Bisnis',
    shortName: 'FEB Unsil',
    title: 'The Strategic Business Leader',
    pensiRole: 'Otak Cuan, Danus & Sponsor',
    emoji: '💼',
    tagline: 'Jago baca peluang, atur strategi, dan bikin acara selalu profit!',
    vibeDescription:
      'Kamu punya insting bisnis tajam dan rapi dalam mengatur angka. Buat kamu, acara keren itu nggak cukup cuma ramai—harus terukur, sponsor puas, dan uang kas aman terkendali!',
    prospects: [
      {
        title: 'Financial Analyst',
        description:
          'Menganalisis laporan keuangan, arus kas, dan peluang investasi untuk membantu keputusan bisnis.',
      },
      {
        title: 'Auditor/Akuntan',
        description:
          'Mencatat, memeriksa, dan memastikan laporan keuangan perusahaan akurat serta sesuai aturan.',
      },
      {
        title: 'Marketing Strategist',
        description:
          'Merancang strategi promosi, branding, dan kampanye agar produk dikenal luas dan laris di pasaran.',
      },
      {
        title: 'Entrepreneur',
        description:
          'Membangun dan mengelola usaha sendiri dari nol, membaca peluang pasar, dan menciptakan lapangan kerja.',
      },
      {
        title: 'Analis Ekonomi & Perbankan',
        description:
          'Mempelajari tren ekonomi, kredit, dan produk keuangan di bank atau lembaga keuangan.',
      },
    ],
    prodis: [
      'Ekonomi Pembangunan (S1)',
      'Manajemen (S1)',
      'Akuntansi (S1)',
      'Perbankan dan Keuangan (D3)',
    ],
    theme: {
      primary: '#D97706',
      secondary: '#F59E0B',
      softBg: '#FFFBEB',
      badgeBg: 'rgba(245, 158, 11, 0.2)',
      border: '#F59E0B',
      gradientFrom: '#B45309',
      gradientVia: '#D97706',
      gradientTo: '#1E1B18',
      accentText: '#FBBF24',
    },
  },
  FKIP: {
    id: 'FKIP',
    slug: 'fkip',
    name: 'Fakultas Keguruan & Ilmu Pendidikan',
    shortName: 'FKIP Unsil',
    title: 'The Inspiring Educator',
    pensiRole: 'Mentor Tim & Pembawa Energi Positif',
    emoji: '🎓',
    tagline: 'Jago bikin hal rumit jadi seru dan selalu bikin orang lain berkembang!',
    vibeDescription:
      'Kamu punya aura komunikatif, sabar, dan inspiratif. Saat orang lain bingung, kamu hadir menjelaskan dengan cara asyik sampai semuanya paham dan kembali bersemangat.',
    prospects: [
      {
        title: 'Pendidik/Guru Profesional',
        description:
          'Mengajar, membimbing, dan mengembangkan karakter serta potensi siswa di sekolah maupun lembaga belajar.',
      },
      {
        title: 'EdTech Specialist',
        description:
          'Merancang aplikasi belajar, media interaktif, atau platform pendidikan berbasis teknologi digital.',
      },
      {
        title: 'Corporate Trainer',
        description:
          'Melatih dan mengembangkan keterampilan karyawan di perusahaan agar kinerjanya makin profesional.',
      },
      {
        title: 'Content Educator',
        description:
          'Membuat konten edukasi kreatif di media sosial, YouTube, atau buku agar belajar jadi seru dan mudah dipahami.',
      },
      {
        title: 'Peneliti',
        description:
          'Mengkaji metode belajar, kurikulum, dan inovasi pendidikan untuk meningkatkan kualitas pembelajaran.',
      },
    ],
    prodis: [
      'Pendidikan Masyarakat (S1)',
      'Pend. Bahasa Indonesia (S1)',
      'Pend. Bahasa Inggris (S1)',
      'Pend. Matematika (S1)',
      'Pend. Biologi (S1)',
      'Pend. Fisika (S1)',
      'Pend. Geografi (S1)',
      'Pend. Sejarah (S1)',
      'Pend. Ekonomi (S1)',
      'Pend. Jasmani (S1)',
    ],
    theme: {
      primary: '#7C3AED',
      secondary: '#A855F7',
      softBg: '#F5F3FF',
      badgeBg: 'rgba(139, 92, 246, 0.2)',
      border: '#8B5CF6',
      gradientFrom: '#6D28D9',
      gradientVia: '#7C3AED',
      gradientTo: '#1E1038',
      accentText: '#C084FC',
    },
  },
  FIK: {
    id: 'FIK',
    slug: 'fik',
    name: 'Fakultas Ilmu Kesehatan',
    shortName: 'FIK Unsil',
    title: 'The Health Guardian',
    pensiRole: 'Garda Medis & Penjaga Kesejahteraan',
    emoji: '🩺',
    tagline: 'Peka, sigap, dan selalu memastikan semua orang aman serta sehat!',
    vibeDescription:
      'Kepedulianmu tinggi banget pada kondisi fisik dan mental orang di sekitarmu. Kamu teliti soal kebersihan, nutrisi, dan keselamatan—karena bagimu kesehatan adalah kunci segalanya.',
    prospects: [
      {
        title: 'Ahli Gizi (Nutritionist)',
        description:
          'Menyusun pola makan sehat, menghitung kebutuhan nutrisi, dan menangani masalah gizi di rumah sakit atau masyarakat.',
      },
      {
        title: 'Praktisi Kesehatan Masyarakat',
        description:
          'Merancang program pencegahan penyakit, promosi hidup sehat, dan penanganan isu kesehatan masyarakat.',
      },
      {
        title: 'Spesialis K3',
        description:
          'Menjaga Keselamatan dan Kesehatan Kerja (K3) di pabrik, proyek, atau kantor agar pekerja aman dari kecelakaan.',
      },
      {
        title: 'Konsultan Kesehatan',
        description:
          'Memberikan pendampingan dan saran kesehatan bagi individu, komunitas, maupun instansi.',
      },
      {
        title: 'Peneliti',
        description:
          'Meneliti pola penyakit, nutrisi, dan faktor lingkungan untuk menemukan solusi peningkatan kesehatan masyarakat.',
      },
    ],
    prodis: ['Kesehatan Masyarakat (S1)', 'Gizi (S1)'],
    theme: {
      primary: '#E11D48',
      secondary: '#FB7185',
      softBg: '#FFF1F2',
      badgeBg: 'rgba(244, 63, 94, 0.2)',
      border: '#F43F5E',
      gradientFrom: '#BE123C',
      gradientVia: '#E11D48',
      gradientTo: '#240B14',
      accentText: '#FDA4AF',
    },
  },
  FP: {
    id: 'FP',
    slug: 'fp',
    name: 'Fakultas Pertanian',
    shortName: 'FP Unsil',
    title: 'The Eco-Agri Innovator',
    pensiRole: 'Inovator Hijau & Kuliner Lokal',
    emoji: '🌿',
    tagline: 'Cinta alam, kreatif mengolah pangan, dan peduli keberlanjutan bumi!',
    vibeDescription:
      'Kamu punya koneksi kuat dengan alam dan melihat potensi besar dari hasil bumi lokal. Mulai dari konsep acara ramah lingkungan sampai bisnis pangan modern, kamu tahu cara bikin bumi tetap lestari sekaligus bernilai tinggi.',
    prospects: [
      {
        title: 'Agribusiness Manager',
        description:
          'Mengelola bisnis hasil pertanian dari hulu ke hilir, mulai dari produksi, pemasaran, hingga distribusi.',
      },
      {
        title: 'Agronomist',
        description:
          'Ahli budidaya tanaman yang meneliti tanah, pupuk, dan teknik tanam agar hasil panen melimpah dan berkualitas.',
      },
      {
        title: 'Quality Control Pangan',
        description:
          'Memeriksa mutu, keamanan, dan kelayakan produk makanan serta hasil pertanian sebelum sampai ke konsumen.',
      },
      {
        title: 'Konsultan Lingkungan',
        description:
          'Memberi solusi pengelolaan lahan dan pertanian ramah lingkungan agar alam tetap lestari.',
      },
      {
        title: 'Agri-Tech Entrepreneur',
        description:
          'Membangun bisnis pertanian modern dengan teknologi seperti hidroponik, smart farming, atau pemasaran digital.',
      },
    ],
    prodis: ['Agroteknologi (S1)', 'Agribisnis (S1)'],
    theme: {
      primary: '#059669',
      secondary: '#10B981',
      softBg: '#ECFDF5',
      badgeBg: 'rgba(16, 185, 129, 0.2)',
      border: '#10B981',
      gradientFrom: '#047857',
      gradientVia: '#059669',
      gradientTo: '#062019',
      accentText: '#34D399',
    },
  },
  FISIP: {
    id: 'FISIP',
    slug: 'fisip',
    name: 'Fakultas Ilmu Sosial & Ilmu Politik',
    shortName: 'FISIP Unsil',
    title: 'The Social Diplomat',
    pensiRole: 'Humas, Negosiator & Penggerak Massa',
    emoji: '🎤',
    tagline: 'Jago komunikasi, kritis terhadap isu sosial, dan pandai merangkul semua pihak!',
    vibeDescription:
      'Kamu punya karisma alami untuk menjembatani berbagai kepentingan. Dari lobi bintang tamu, bikin pengumuman publik, sampai menggerakkan kolaborasi komunitas—suaramu bikin perubahan nyata.',
    prospects: [
      {
        title: 'Analis Kebijakan Publik',
        description:
          'Mengkaji isu sosial dan merancang rekomendasi kebijakan pemerintah agar tepat sasaran bagi masyarakat.',
      },
      {
        title: 'Public Relations (PR)',
        description:
          'Membangun citra positif, menjalin relasi media, dan mengelola komunikasi resmi suatu instansi atau brand.',
      },
      {
        title: 'Jurnalis/Media',
        description:
          'Meliput peristiwa, mewawancarai narasumber, dan menyajikan berita akurat di media cetak, TV, atau digital.',
      },
      {
        title: 'Diplomat',
        description:
          'Mewakili negara atau lembaga dalam negosiasi, kerja sama internasional, dan menjaga hubungan baik antarbangsa.',
      },
      {
        title: 'Aktivis/NGO',
        description:
          'Menggerakkan program sosial, advokasi, dan pemberdayaan masyarakat melalui lembaga non-pemerintah.',
      },
    ],
    prodis: ['Ilmu Politik (S1)'],
    theme: {
      primary: '#EA580C',
      secondary: '#F97316',
      softBg: '#FFF7ED',
      badgeBg: 'rgba(249, 115, 22, 0.2)',
      border: '#F97316',
      gradientFrom: '#C2410C',
      gradientVia: '#EA580C',
      gradientTo: '#241106',
      accentText: '#FB923C',
    },
  },
  FAI: {
    id: 'FAI',
    slug: 'fai',
    name: 'Fakultas Agama Islam',
    shortName: 'FAI Unsil',
    title: 'The Ethical Economist',
    pensiRole: 'Penjaga Integritas & Bisnis Berkah',
    emoji: '⚖️',
    tagline: 'Memegang teguh kejujuran, nilai kebaikan, dan keberkahan dalam berkarya!',
    vibeDescription:
      'Prinsipmu kuat: sukses itu harus berjalan seiring dengan amanah, transparansi, dan manfaat bagi sesama. Kamu cocok banget jadi pemimpin muda di bidang ekonomi syariah dan industri halal masa depan.',
    prospects: [
      {
        title: 'Praktisi Perbankan Syariah',
        description:
          'Mengelola layanan pembiayaan, tabungan, dan transaksi di bank atau lembaga keuangan berbasis prinsip syariah.',
      },
      {
        title: 'Analis Keuangan Islam',
        description:
          'Menganalisis investasi, pasar modal, dan produk keuangan agar menguntungkan sekaligus sesuai aturan syariah.',
      },
      {
        title: 'Konsultan Bisnis Halal',
        description:
          'Mendampingi UMKM dan perusahaan dalam sertifikasi halal, standar mutu, dan strategi bisnis halal.',
      },
      {
        title: 'Pengelola ZISWAF',
        description:
          'Mengelola dan menyalurkan dana Zakat, Infak, Sedekah, dan Wakaf secara profesional dan transparan untuk umat.',
      },
    ],
    prodis: ['Ekonomi Syariah (S1)', 'Manajemen Mutu Halal (S1)'],
    theme: {
      primary: '#0D9488',
      secondary: '#14B8A6',
      softBg: '#F0FDFA',
      badgeBg: 'rgba(20, 184, 166, 0.2)',
      border: '#14B8A6',
      gradientFrom: '#0F766E',
      gradientVia: '#0D9488',
      gradientTo: '#06201E',
      accentText: '#2DD4BF',
    },
  },
};

export function getMascotPath(facultyId, gender) {
  const fac = FACULTIES[facultyId];
  if (!fac) return '/mascots/ft-l.png';
  const g = gender === 'p' ? 'p' : 'l';
  return `/mascots/${fac.slug}-${g}.png`;
}
