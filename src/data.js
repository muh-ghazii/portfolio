// Semua isi portfolio ada di sini. Ubah file ini untuk memperbarui konten.
// Gambar disimpan di public/images/.

const img = (name) => `${import.meta.env.BASE_URL}images/${name}`
const doc = (name) => `${import.meta.env.BASE_URL}docs/${name}`

export const profile = {
  name: 'Muhammad Ghazi Rakhmadi',
  first: 'Muhammad Ghazi',
  last: 'Rakhmadi',
  photo: img('profile-almamater.jpg'),
  headline: 'Mahasiswa Teknologi Informasi yang suka bikin aplikasi dan mengulik data.',
  location: 'Banjarbaru, Kalimantan Selatan',
  linkedin: 'https://www.linkedin.com/in/muhghazii/',
  email: '', // isi email Anda untuk memunculkan tombol Email
}

export const navLinks = [
  { id: 'tentang', label: 'Tentang' },
  { id: 'proyek', label: 'Proyek' },
  { id: 'data', label: 'Data' },
  { id: 'riset', label: 'Riset' },
  { id: 'prestasi', label: 'Prestasi' },
  { id: 'pengalaman', label: 'Pengalaman' },
  { id: 'sertifikat', label: 'Sertifikat' },
  { id: 'kontak', label: 'Kontak' },
]

export const roles = ['Software Engineer', 'Data Enthusiast', 'Android Developer', 'Demisioner Ketua HMTI']

export const heroBadges = [
  'Penerima Beasiswa Bank Indonesia',
  'Google Student Ambassador 2026',
  'Samsung Innovation Campus Batch 8',
]

export const stats = [
  { value: 5, suffix: '', label: 'Proyek kuliah' },
  { value: 10, suffix: '', label: 'Sertifikat' },
  { value: 5, suffix: '', label: 'Penghargaan' },
  { value: 445, suffix: '+', label: 'Koneksi LinkedIn' },
]

export const marquee = [
  'Kotlin', 'Jetpack Compose', 'Laravel', 'PHP', 'Figma', 'JavaScript', 'Python',
  'Java', 'SQL', 'HTML & CSS', 'QGIS', 'ArcGIS', 'C', 'Power BI', 'Public Speaking', 'Kepemimpinan',
]

export const about = {
  title: 'Suka ngoding, makin betah sama data.',
  paragraphs: [
    'Saya Ghazi, mahasiswa Teknologi Informasi di Universitas Lambung Mangkurat. Sekarang saya lagi fokus di dua hal: software engineering dan data.',
    'Di software engineering, saya biasa bikin aplikasi Android pakai Kotlin dan web pakai Laravel. Di data, saya suka semuanya, dari bikin dashboard sampai melatih model machine learning. Saya juga lagi menyusun proposal riset deep learning untuk mendeteksi penyakit daun padi.',
    'Selain itu, saya pernah jadi Ketua HMTI 2026 dan Google Student Ambassador. Dari sana saya banyak belajar bicara di depan orang dan kerja bareng tim.',
  ],
  focus: [
    { t: 'Android', d: 'Kotlin · Jetpack Compose' },
    { t: 'Web', d: 'Laravel · PHP · JavaScript' },
    { t: 'Data', d: 'Python · SQL · Power BI · Tableau' },
    { t: 'ML & DL', d: 'XGBoost · K-Means · YOLO26' },
  ],
  languages: [
    { name: 'Bahasa Indonesia', level: 'Profesional mahir', pct: 100 },
    { name: 'Bahasa Inggris', level: 'Profesional', pct: 75 },
  ],
}

export const projects = [
  {
    id: 'pasarbanua',
    title: 'Pasar Banua',
    subtitle: 'Marketplace terkurasi UMKM Kalimantan Selatan',
    course: 'Manajemen Proyek TI · Kelompok 1 · Backend Developer',
    date: 'Okt – Des 2026',
    desc: 'Marketplace kuliner dan kerajinan khas Kalsel dengan tiga peran: pembeli, UMKM, dan admin. Fiturnya mencakup katalog dengan pencarian dan filter, keranjang tersimpan, checkout yang menghitung ulang harga dan stok di server dalam transaksi, alur status pesanan, dasbor penjualan UMKM, verifikasi UMKM dan kurasi produk oleh admin, serta materi pelatihan. Otorisasi memakai Gate dan Policy, dan diuji dengan 82 tes fitur.',
    tags: ['Laravel 13', 'React 19', 'TypeScript', 'Inertia.js', 'Tailwind CSS', 'MySQL', 'PHPUnit'],
    status: 'Proyek tim',
    images: [img('pb-app-1.jpg'), img('pb-app-2.jpg'), img('pb-app-3.jpg'), img('pb-app-4.jpg'), img('proj-pasarbanua-2.jpg')],
    links: [{ label: 'Lihat presentasi (PDF)', href: doc('ppt-pasar-banua.pdf') }, { label: 'Kode di GitHub', href: 'https://github.com/muh-ghazii/Pasar-Banua' }],
  },
  {
    id: 'scent',
    title: 'Scent',
    subtitle: 'Aplikasi marketplace parfum',
    course: 'UAS Pemrograman Mobile',
    date: 'Apr – Jun 2026',
    desc: 'Aplikasi marketplace parfum dengan rekomendasi personal. Saya menyusun Product Requirements Document, merancang UI/UX di Figma, lalu membangun frontend dan arsitektur mobile dengan Kotlin dan Jetpack Compose untuk pengalaman Android native.',
    tags: ['Kotlin', 'Jetpack Compose', 'Figma', 'PRD'],
    status: 'Sedang dikembangkan',
    images: [img('proj-scent-1.jpg'), img('proj-scent-2.jpg'), img('proj-scent-3.jpg')],
    portrait: true,
  },
  {
    id: 'sikantin',
    title: 'SiKantin',
    subtitle: 'Sistem manajemen kantin digital',
    course: 'UAS Pemrograman Web II',
    date: 'Apr – Jun 2026',
    desc: 'Sistem pemesanan dan pengelolaan kantin berbasis web. Pelanggan memesan lewat menu digital dan keranjang. Admin memantau penjualan di dasbor real-time, mengelola status pesanan, dan CRUD kategori serta menu. Dibangun dengan arsitektur MVC.',
    tags: ['Laravel', 'PHP', 'MVC'],
    status: 'Web App',
    images: [img('proj-sikantin-1.jpg')],
  },
  {
    id: 'java',
    title: 'Sistem Manajemen OOP',
    subtitle: 'Aplikasi desktop Java',
    course: 'UAS Pemrograman II Java',
    date: 'Sep – Des 2025',
    desc: 'Aplikasi manajemen desktop dengan prinsip OOP yang ketat, GUI interaktif, grafik visualisasi data, dan dasbor administrasi.',
    tags: ['Java', 'OOP', 'GUI'],
    status: 'Desktop App',
    images: [img('proj-java-1.jpg')],
  },
  {
    id: 'web1',
    title: 'Web Frontend Interaktif',
    subtitle: 'Situs pemesanan tiket',
    course: 'UAS Pemrograman Web 1',
    date: 'Jun 2025',
    desc: 'Aplikasi web responsif dan interaktif yang menerapkan dasar frontend: tata letak, gaya visual, dan interaksi dinamis.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    status: 'Frontend',
    images: [img('proj-web1-1.jpg')],
  },
  {
    id: 'satutahu',
    title: 'SatuTahu',
    subtitle: 'Platform belajar teknologi berbahasa Indonesia',
    course: 'Proyek pribadi',
    date: 'Nov 2026',
    desc: 'Platform edukasi teknologi gratis dengan 19 jalur belajar dan 100 modul interaktif, dari web, data, dan AI sampai cyber security dan IoT. Setiap modul punya visualisasi, latihan, dan kuis. Ada juga game coding, playground, pencarian cepat, serta pelacak progres yang bisa disinkronkan antarperangkat lewat akun.',
    tags: ['Next.js 16', 'React', 'TypeScript', 'Tailwind CSS', 'Supabase'],
    status: 'Web App',
    images: [img('proj-satutahu-1.jpg'), img('proj-satutahu-2.jpg'), img('proj-satutahu-3.jpg'), img('proj-satutahu-4.jpg')],
    links: [{ label: 'Buka situs', href: 'https://satutahu.netlify.app' }, { label: 'Kode di GitHub', href: 'https://github.com/muh-ghazii/SatuTahu' }],
  },
  {
    id: 'lajurai',
    title: 'Lajur AI',
    subtitle: 'Aplikasi belajar Full-Stack AI Engineering',
    course: 'Proyek pribadi',
    date: 'Des 2026',
    desc: 'Aplikasi belajar pribadi dengan roadmap 48 minggu menuju Full-Stack AI Engineer dan 8 jalur tambahan berisi 58 unit, mulai dari software engineering, big data, dan kecerdasan bisnis sampai mobile. Setiap minggu memuat materi, latihan, proyek, dan asesmen, dilengkapi jadwal, catatan, kartu review, dan analitik progres. Berjalan lokal di laptop dan diuji dengan tes logika serta skenario browser.',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Cloudflare D1', 'PWA'],
    status: 'Repo privat',
    images: [img('proj-lajurai-1.jpg'), img('proj-lajurai-2.jpg'), img('proj-lajurai-3.jpg'), img('proj-lajurai-4.jpg')],
  },
]

export const awards = [
  {
    rank: '2',
    rankLabel: 'Juara Harapan',
    title: 'Juara Harapan 2 Health Innovation and Digital Solution (HIDS)',
    issuer: 'M-PEARL 2026 · Fakultas Kedokteran dan Ilmu Kesehatan ULM',
    date: 'Nov 2026',
    level: 'Nasional',
    desc: 'Cabang lomba inovasi kesehatan dan solusi digital di 1st M-PEARL, dengan tema "Cultivating Excellence, Healing Humanity".',
    image: img('award-mpearl.jpg'),
  },
  {
    rank: '1',
    rankLabel: 'Juara',
    title: 'Juara 1 Lomba Essay Nasional',
    issuer: 'Himpunan Mahasiswa Jurusan Keperawatan FKIK ULM',
    date: 'Jul 2026',
    level: 'Nasional',
    image: img('award-essay.jpg'),
  },
  {
    rank: 'XVIII',
    rankLabel: 'Peserta',
    title: 'Peserta GEMASTIK XVIII',
    issuer: 'Kemdiktisaintek RI & Telkom University',
    date: 'Okt 2025',
    level: 'Nasional',
    desc: 'Terpilih berkompetisi di Pagelaran Mahasiswa Nasional bidang TIK ke-18 bersama mahasiswa IT terbaik se-Indonesia.',
    image: img('award-gemastik.jpg'),
  },
  {
    rank: '2',
    rankLabel: 'Juara',
    title: 'Juara 2 OSN IPS Tingkat Kabupaten/Kota',
    issuer: 'Kemendikbudristek',
    date: 'Okt 2020',
    level: 'Kabupaten',
    desc: 'Peringkat kedua Olimpiade Sains Nasional bidang IPS tingkat kabupaten/kota.',
    image: img('award-osn-kab.jpg'),
  },
  {
    rank: '9',
    rankLabel: 'Peringkat',
    title: 'Peringkat 9 OSN IPS Provinsi Kalimantan Selatan',
    issuer: 'Kemendikbudristek',
    date: 'Okt 2020',
    level: 'Provinsi',
    desc: 'Bersaing dengan siswa terbaik se-provinsi di Olimpiade Sains Nasional bidang IPS.',
    image: img('award-osn-prov.jpg'),
  },
]

export const experience = [
  {
    date: 'Jan – Des 2026',
    title: 'Ketua Himpunan Mahasiswa Teknologi Informasi',
    org: 'HMTI FT ULM',
    place: 'Banjarmasin',
    points: [
      'Memimpin seluruh program kerja dan arah strategis HMTI untuk pengembangan akademik dan soft skill mahasiswa TI.',
      'Menjadi perwakilan utama mahasiswa dalam komunikasi dan kolaborasi dengan pimpinan fakultas.',
      'Memantau kinerja seluruh departemen agar sejalan dengan visi dan misi organisasi.',
    ],
  },
  {
    date: 'Agt 2026 – Sekarang',
    title: 'Peserta Samsung Innovation Campus Batch 8',
    org: 'Samsung Innovation Campus',
    place: 'Jarak jauh',
    current: true,
  },
  {
    date: 'Mei – Des 2026',
    title: 'Anggota Divisi Kesehatan & Lingkungan',
    org: 'GenBI Komisariat ULM',
    place: 'Banjarmasin',
    points: [
      'Merancang dan menjalankan program kesehatan mahasiswa dan pelestarian lingkungan.',
      'Berkolaborasi dengan sesama awardee Beasiswa Bank Indonesia untuk dampak langsung di kampus dan masyarakat.',
    ],
  },
  {
    date: 'Apr – Agt 2026',
    title: 'Google Student Ambassador 2026',
    org: 'Google',
    place: 'Indonesia',
  },
  {
    date: 'Jan – Des 2025',
    title: 'Anggota Departemen Pengembangan Sumber Daya Mahasiswa',
    org: 'HMTI FT ULM',
    place: 'Banjarmasin',
    points: [
      'Wakil Ketua acara pengenalan mahasiswa baru dan Koordinator acara orientasi.',
      'MC acara pengembangan organisasi dan Koordinator Humas festival teknologi.',
      'Mengelola kesekretariatan musyawarah kerja dan upgrading organisasi.',
    ],
  },
  {
    date: 'Jun – Nov 2025',
    title: 'Legislator Muda',
    org: 'DPM FT ULM',
    place: 'Banjarbaru',
  },
]

export const volunteer = [
  {
    date: 'Okt 2025',
    title: 'Volunteer MTQMN XVIII 2025',
    org: 'Kemdiktisaintek RI · Universitas Lambung Mangkurat',
    desc: 'Relawan operasional Musabaqah Tilawatil Quran Mahasiswa Nasional ke-18 yang digelar di ULM. Mendampingi peserta dan delegasi dari berbagai universitas se-Indonesia dan memberi dukungan lapangan agar acara berjalan lancar.',
    image: img('vol-mtqmn.jpg'),
  },
]

export const education = [
  {
    school: 'Universitas Lambung Mangkurat',
    major: 'S1 Teknologi Informasi',
    date: 'Agt 2024 – Sekarang',
    current: true,
    desc: 'Mempelajari dasar ilmu komputer dan rekayasa perangkat lunak dengan fokus pada sistem yang skalabel dan berpusat pada pengguna.',
    points: [
      ['Software & Web', 'OOP dengan Java, C++, Python, dan C. Antarmuka web responsif dengan HTML, CSS, JavaScript.'],
      ['Basis Data & Sistem', 'DDL & DML dengan SQL, pemodelan ERD, dan penyusunan PRD untuk analisis dan perancangan sistem.'],
      ['Jaringan & GIS', 'Topologi jaringan, konfigurasi server Ubuntu (OSI, DHCP), dan pemetaan digital dengan QGIS & ArcGIS.'],
    ],
  },
  {
    school: 'SMA Negeri 2 Kotabaru',
    major: 'General Studies',
    date: '2021 – Mei 2024',
    score: '87,33',
    desc: 'Wakil Ketua MPK, Ketua Klub E-Sports, Ketua PIK-R, dan Koordinator OSIS Bidang Kewarganegaraan, Lingkungan & Sosial.',
  },
  {
    school: 'SMP Negeri 1 Kotabaru',
    major: 'Peminatan Ilmu Pengetahuan Sosial',
    date: 'Jul 2018 – Mei 2021',
    score: '84,50',
  },
]

export const certificates = [
  { title: 'Introduction to Cybersecurity', issuer: 'Cisco', date: 'Mar 2026', image: img('cert-cybersecurity.jpg') },
  { title: 'Memulai Pemrograman dengan Python', issuer: 'Dicoding', date: 'Mar 2025', image: img('cert-python.jpg') },
  { title: 'Belajar Dasar SQL', issuer: 'Dicoding', date: 'Mar 2025', image: img('cert-sql.jpg') },
  { title: 'Belajar Dasar Visualisasi Data', issuer: 'Dicoding', date: 'Mar 2025', image: img('cert-visdata.jpg') },
  { title: 'Belajar Data Sains', issuer: 'Dicoding', date: 'Mar 2025', image: img('cert-datasains.jpg') },
  { title: 'Front-End Web untuk Pemula', issuer: 'Dicoding', date: 'Feb 2025', image: img('cert-frontend.jpg') },
  { title: 'Memulai Pemrograman dengan C', issuer: 'Dicoding', date: 'Des 2024', image: img('cert-c.jpg') },
  { title: 'Belajar Dasar Pemrograman JavaScript', issuer: 'Dicoding', date: 'Des 2024', image: img('cert-javascript.jpg') },
  { title: 'Belajar Dasar AI', issuer: 'Dicoding', date: 'Des 2024', image: img('cert-ai.jpg') },
  { title: 'Microsoft Office', issuer: 'Digital Skills Area', date: 'Jun 2024', image: img('cert-msoffice.jpg') },
]

export const research = [
  {
    kind: 'Proposal Karya Inovasi',
    event: 'Juara Harapan 2 HIDS · M-PEARL 2026 · FKIK ULM',
    title: 'NapasCek: Aplikasi Penghitung Napas Balita Berbasis Deep Learning dan Conformal Prediction dari Video Ponsel',
    role: 'Ketua tim · bersama Muhammad Nafis Putra & Muhammad Ibnu Sina',
    desc: 'Rancangan aplikasi Android yang menghitung napas balita dari video ponsel untuk membantu petugas puskesmas mengenali napas cepat, salah satu tanda pneumonia. Kalau sinyalnya buruk atau hasilnya terlalu dekat ambang, aplikasi meminta petugas menghitung manual. Mesin analisisnya diuji pada 99 video bayi dari dataset publik AIR-125, dan antarmukanya berupa prototipe Figma. NapasCek belum divalidasi secara klinis dan bukan alat diagnosis.',
    highlights: [['2,48 → 1,87', 'galat rata-rata (napas/menit)'], ['91,3%', 'cakupan zona ragu, target 90%'], ['99', 'video uji']],
    tags: ['Deep Learning', 'YOLOv8-pose', 'Conformal Prediction', 'OpenCV', 'AI Kesehatan'],
    cover: img('doc-napascek-1.jpg'),
    pdf: doc('napascek-hids-mpearl-2026.pdf'),
    pages: 26,
  },
  {
    kind: 'Lomba Karya Tulis Ilmiah',
    event: 'LKTI ACTION 2026 · Universitas Sebelas Maret',
    title: 'Tipologi Kesiapan Inklusi Keuangan Digital 38 Provinsi Berbasis Pembelajaran Mesin sebagai Dasar Penganggaran Berbasis Kinerja Mendukung Asta Cita',
    role: 'Ketua tim · bersama Muhammad Nafis Putra & Muhammad Ibnu Sina',
    desc: 'Mengklasterkan 38 provinsi dengan K-Means memakai lima indikator resmi BPS, diuji dengan tiga algoritma pembanding, stabilitas Jaccard bootstrap, dan delapan skenario kepekaan, lalu divalidasi terhadap SNLIK 2026. Hasilnya empat tipe provinsi yang berbeda nyata dalam literasi dan inklusi keuangan, diturunkan menjadi kerangka penganggaran berbasis kinerja.',
    highlights: [['4', 'tipe provinsi'], ['81%', 'variasi literasi terjelaskan'], ['38', 'provinsi dianalisis']],
    tags: ['K-Means', 'Machine Learning', 'Kruskal–Wallis', 'Kebijakan Publik'],
    cover: img('doc-lkti-1.jpg'),
    pdf: doc('lkti-inklusi-keuangan-digital.pdf'),
    pages: 43,
  },
  {
    kind: 'Lomba Policy Brief',
    event: 'Publician Fair 2026 · Himanera FIA UI',
    title: 'Dari Izin Edar ke Titik Layanan: Menutup Celah Tata Kelola AI Skrining Tuberkulosis di Indonesia',
    role: 'Ketua tim · bersama Muhammad Nafis Putra & Muhammad Ibnu Sina',
    desc: 'Regulasi AI skrining TBC baru berhenti di izin edar produk, padahal akurasi di lapangan ditentukan oleh ambang skor rujukan. Policy brief ini mengusulkan KALIBRA-TB: kalibrasi ambang lokal, audit kinerja yang menautkan skor AI dengan hasil Tes Cepat Molekuler, dan pengaman bagi kelompok di luar cakupan bukti.',
    highlights: [['62% → 90%', 'deteksi kasus dengan ambang lokal'], ['KALIBRA-TB', 'rekomendasi kebijakan']],
    tags: ['AI Kesehatan', 'Tata Kelola AI', 'Policy Brief'],
    cover: img('doc-kalibra-1.jpg'),
    pdf: doc('policy-brief-kalibra-tb.pdf'),
    pages: 9,
  },
  {
    kind: 'Proposal Penelitian',
    event: 'Mata kuliah Metodologi Penelitian',
    title: 'Deteksi Penyakit Daun Padi Berbasis Deep Learning',
    desc: 'Proposal dengan LMD-Net sebagai makalah dasar dan YOLO26 sebagai model dasar. Langkah lanjutnya mengembangkan model turunan YOLO26 dengan kebaruan yang jelas.',
    tags: ['YOLO26', 'LMD-Net', 'Computer Vision'],
  },
]

export const dataWorks = [
  {
    title: 'Dashboard Penjualan Coffee Shop Marcapada',
    tool: 'Python · Plotly',
    desc: 'Studi kasus penjualan coffee shop dengan tiga cabang: Banjarmasin, Banjarbaru, dan Kotabaru. Isinya 149.116 transaksi selama Januari–Juni 2023 dengan total pendapatan sekitar Rp6,99 miliar. Nama cabang dan nilai rupiahnya disesuaikan untuk studi kasus. Dashboard memetakan tren harian beserta rata-rata bergerak 7 hari, pendapatan per bulan, cabang, kategori, dan tipe produk, serta heatmap hari × jam yang menunjukkan puncak penjualan pukul 08.00–10.59.',
    highlights: [['149 rb', 'transaksi'], ['Rp6,99 M', 'pendapatan'], ['+104%', 'Jan → Jun']],
    tags: ['Python', 'Pandas', 'Plotly', 'Analisis Penjualan'],
    images: [img('data-coffee-full.jpg'), img('data-coffee-trend.jpg'), img('data-coffee-heatmap.jpg')],
    links: [{ label: 'Buka dashboard interaktif', href: doc('dashboard-coffee-shop.html') }],
  },
  {
    title: 'Telco Customer Churn',
    tool: 'Tableau · Proyek kelompok 6',
    desc: 'Visualisasi faktor yang berkaitan dengan pelanggan berhenti berlangganan. Pelanggan kontrak bulanan punya churn rate 42,7%, jauh di atas kontrak satu tahun (11,3%) dan dua tahun (2,8%). Dashboard juga membandingkan biaya bulanan per metode pembayaran dan hubungan lama berlangganan dengan total biaya.',
    highlights: [['42,7%', 'churn kontrak bulanan'], ['2,8%', 'churn kontrak 2 tahun']],
    tags: ['Tableau', 'Customer Churn', 'Visualisasi Data'],
    images: [img('data-churn.jpg')],
    links: [{ label: 'Lihat PDF', href: doc('telco-customer-churn.pdf') }],
  },
  {
    title: 'Dashboard Performa Siswa Portugal',
    tool: 'Tableau',
    desc: 'Dashboard interaktif berbasis data student-por yang menelusuri faktor yang memengaruhi nilai akhir (G3): waktu belajar, pendidikan orang tua, konsumsi alkohol, dan tempat tinggal. Lima lembar kerja saling terhubung lewat filter dan highlight action.',
    sheets: ['Distribusi Nilai G3', 'Waktu Belajar vs Nilai G3', 'Pendidikan Orang Tua vs Nilai G3', 'Pengaruh Alkohol vs Nilai G3', 'Distribusi Tempat Tinggal'],
    highlights: [['649', 'siswa'], ['5', 'lembar kerja terhubung']],
    tags: ['Tableau', 'Dashboard Action', 'Data Pendidikan'],
    images: [img('data-portugal.jpg')],
    links: [{ label: 'Unduh workbook (.twbx)', href: doc('performa-siswa-portugal.twbx'), download: true }],
  },
  {
    title: 'Prakiraan Permintaan Coffee Shop Marcapada',
    tool: 'Big Data · UAS Kecerdasan Bisnis',
    desc: 'Studi kasus platform big data untuk tiga cabang coffee shop: data lake, pipeline ETL harian dengan Airflow, data warehouse PostgreSQL, model prakiraan permintaan per jam, dan dashboard Streamlit. Model XGBoost terpilih menurunkan galat (WAPE) data uji per jam dari 51,8% pada baseline menjadi 24,3%, lalu hasilnya dipakai untuk rekomendasi jumlah barista.',
    highlights: [['149 rb', 'baris data'], ['21', 'task Airflow'], ['24,3%', 'WAPE per jam']],
    tags: ['Airflow', 'PostgreSQL', 'MinIO', 'Docker', 'XGBoost', 'Streamlit'],
    images: [img('data-marcapada-1.jpg'), img('data-marcapada-2.jpg'), img('data-marcapada-3.jpg')],
    links: [{ label: 'Kode di GitHub', href: 'https://github.com/muh-ghazii/Coffee-shop-BI' }],
  },
  {
    title: 'Dashboard Penjualan Seragam BKMT Kotabaru',
    tool: 'Power BI · UAS Visualisasi Data',
    desc: 'Dashboard dengan 10 visualisasi, 5 kartu KPI, dan 3 filter untuk membaca tren bulanan, produk, kecamatan, saluran penjualan, dan metode pembayaran. Dibuat di Power BI, lalu dibangun juga dalam versi Streamlit dan web. Pola pada data diperiksa dengan uji permutasi, chi-kuadrat, dan Kruskal–Wallis.',
    highlights: [['1.089', 'baris transaksi'], ['10', 'visualisasi'], ['63,9%', 'penjualan dari setelan']],
    tags: ['Power BI', 'Python', 'Streamlit', 'GeoPandas', 'Uji Statistik'],
    images: [img('data-bkmt-1.jpg'), img('data-bkmt-2.jpg'), img('data-bkmt-3.jpg')],
    links: [{ label: 'Buka dashboard', href: 'https://penjualan-bkmt-kab-kotabaru.streamlit.app/' }, { label: 'Kode di GitHub', href: 'https://github.com/muh-ghazii/Penjualan-BKMT-Kab-Kotabaru' }],
  },
]
