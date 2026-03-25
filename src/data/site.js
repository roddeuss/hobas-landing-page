const wisudaVisuals = {
  soloClassic:
    "https://images.pexels.com/photos/2259997/pexels-photo-2259997.jpeg?auto=compress&cs=tinysrgb&w=1400",
  soloEditorial:
    "https://images.pexels.com/photos/1699419/pexels-photo-1699419.jpeg?auto=compress&cs=tinysrgb&w=1400",
  soloBlue:
    "https://images.pexels.com/photos/6399969/pexels-photo-6399969.jpeg?auto=compress&cs=tinysrgb&w=1400",
  diplomaPortrait:
    "https://images.pexels.com/photos/2495239/pexels-photo-2495239.jpeg?auto=compress&cs=tinysrgb&w=1400",
  familyOutdoor:
    "https://images.pexels.com/photos/30658032/pexels-photo-30658032.jpeg?auto=compress&cs=tinysrgb&w=1400",
  familyGathering:
    "https://images.pexels.com/photos/25547369/pexels-photo-25547369.jpeg?auto=compress&cs=tinysrgb&w=1400",
  coupleUrban:
    "https://images.pexels.com/photos/8093014/pexels-photo-8093014.jpeg?auto=compress&cs=tinysrgb&w=1400",
  familyMoment:
    "https://images.pexels.com/photos/25643178/pexels-photo-25643178.jpeg?auto=compress&cs=tinysrgb&w=1400",
  joyfulGraduate:
    "https://images.pexels.com/photos/32197531/pexels-photo-32197531.jpeg?auto=compress&cs=tinysrgb&w=1400",
  groupCelebration:
    "https://images.pexels.com/photos/7713175/pexels-photo-7713175.jpeg?auto=compress&cs=tinysrgb&w=1400"
};

export const siteMeta = {
  brandName: "HOBAS PHOTOGRAPY",
  brandPrimary: "HOBAS",
  brandSecondary: "PHOTOGRAPY",
  photographerName: "HOBAS PHOTOGRAPY",
  tagline: "Foto dan video yang hangat, rapi, dan punya rasa.",
  intro:
    "HOBAS PHOTOGRAPY menghadirkan foto dan video untuk wedding, prewedding, event, dan wisuda dengan pendekatan yang elegan, natural, dan tetap terasa personal.",
  heroImage:
    "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1400&q=80",
  heroSecondary:
    "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=80",
  socials: [
    {
      label: "WhatsApp",
      value: "+62 813-7092-5582",
      href: "https://wa.me/6281370925582"
    },
    {
      label: "Alamat",
      value: "Buka di Google Maps",
      href: "https://maps.app.goo.gl/ewhV7gw4fVYGiEb69"
    }
  ],
  stats: [
    { label: "Project selesai", value: "120+" },
    { label: "Kategori layanan", value: "4" },
    { label: "Respon WhatsApp", value: "<24 jam" }
  ]
};

export const categories = [
  {
    slug: "wedding",
    title: "Wedding",
    shortTitle: "Wedding",
    description:
      "Dokumentasi pernikahan yang hangat dan menyeluruh, dari detail kecil sampai momen paling emosional.",
    coverImage:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80",
    accent: "warm"
  },
  {
    slug: "prewedding",
    title: "Prewedding",
    shortTitle: "Prewedding",
    description:
      "Sesi prewedding dengan arahan yang nyaman, hasil yang elegan, dan suasana yang tetap terasa natural.",
    coverImage:
      "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1200&q=80",
    accent: "rose"
  },
  {
    slug: "event-brand",
    title: "Event",
    shortTitle: "Event",
    description:
      "Liputan acara personal maupun corporate dengan visual yang rapi, profesional, dan siap dipakai untuk promosi.",
    coverImage:
      "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80",
    accent: "olive"
  },
  {
    slug: "wisuda",
    title: "Wisuda",
    shortTitle: "Wisuda",
    description:
      "Foto dan video wisuda yang ceria, bersih, dan tetap terlihat premium untuk momen kelulusan yang spesial.",
    coverImage: wisudaVisuals.soloBlue,
    accent: "warm"
  }
];

export const services = [
  {
    slug: "wedding",
    name: "Paket Wedding",
    badge: "Paling diminati",
    startingPrice: 18500000,
    summary:
      "Cocok untuk pasangan yang ingin dokumentasi hari pernikahan yang lengkap, emosional, dan tetap terlihat mewah.",
    idealFor: "Akad, pemberkatan, resepsi, intimate wedding, hingga full day wedding.",
    highlight:
      "Bukan sekadar dokumentasi acara, tapi rangkaian visual yang bisa membuat kamu mengingat kembali rasa di hari itu.",
    features: [
      "Liputan hingga 10 jam",
      "2 fotografer saat acara",
      "450+ foto edit resolusi tinggi",
      "Video highlight sinematik"
    ],
    addons: ["Drone", "Album cetak premium", "Same day edit"],
    ctaLabel: "Tanyakan paket wedding"
  },
  {
    slug: "prewedding",
    name: "Paket Prewedding",
    badge: "Untuk sesi couple",
    startingPrice: 7500000,
    summary:
      "Untuk pasangan yang ingin sesi prewedding yang romantis, nyaman dijalani, dan hasilnya terlihat rapi tanpa terasa kaku.",
    idealFor: "Indoor session, outdoor session, editorial look, hingga konsep casual yang tetap elegan.",
    highlight:
      "Kami bantu dari arah mood, pose, sampai ritme sesi agar hasil akhirnya terlihat natural sekaligus lebih matang secara visual.",
    features: [
      "Durasi sesi hingga 4 jam",
      "Bantuan konsep dan moodboard",
      "80+ foto edit resolusi tinggi",
      "Teaser vertikal untuk media sosial"
    ],
    addons: ["Lokasi tambahan", "Konsultasi styling", "Editing prioritas"],
    ctaLabel: "Tanyakan paket prewedding"
  },
  {
    slug: "event-brand",
    name: "Paket Event",
    badge: "Flexible coverage",
    startingPrice: 6000000,
    summary:
      "Untuk event personal, corporate, launching, gathering, atau kebutuhan konten brand yang butuh hasil cepat dan rapi.",
    idealFor: "Corporate event, private event, launching, seminar, gathering, dan aktivasi brand.",
    highlight:
      "Visualnya dibuat tidak hanya bagus untuk dokumentasi, tapi juga cukup kuat untuk dipakai ulang di media sosial dan materi promosi.",
    features: [
      "Liputan hingga 5 jam",
      "Galeri hasil edit",
      "Pilihan foto cepat untuk sosial media",
      "Penyesuaian shot list sesuai kebutuhan"
    ],
    addons: ["Tambahan jam", "Edit konten on-site", "Tim multi-kamera"],
    ctaLabel: "Tanyakan paket event"
  },
  {
    slug: "wisuda",
    name: "Paket Wisuda",
    badge: "Simple dan memorable",
    startingPrice: 2500000,
    summary:
      "Untuk momen wisuda yang ingin tetap terasa spesial, santai, dan punya hasil akhir yang bersih untuk disimpan lama.",
    idealFor: "Solo graduation, sesi bersama keluarga, sahabat, atau couple setelah acara wisuda.",
    highlight:
      "Arahan dibuat ringan supaya ekspresi tetap natural, tapi hasil akhirnya tetap terasa rapi dan menyenangkan untuk dibagikan.",
    features: [
      "Durasi sesi hingga 2 jam",
      "50+ foto edit resolusi tinggi",
      "Arahan pose ringan saat sesi",
      "Highlight video pendek opsional"
    ],
    addons: ["Tambahan orang", "Tambahan lokasi", "Express edit"],
    ctaLabel: "Tanyakan paket wisuda"
  }
];

export const projects = [
  {
    slug: "velvet-vows-manor",
    category: "wedding",
    title: "Velvet Vows at The Manor",
    location: "Jakarta",
    year: "2025",
    excerpt:
      "Wedding intimate dengan cahaya hangat, detail yang manis, dan momen kecil yang justru terasa paling berharga.",
    story:
      "Project ini dibangun dengan nuansa yang tenang, intimate, dan mewah secara halus. Fokusnya bukan hanya pada momen utama, tetapi juga pada tatapan, detail, dan suasana yang sering lewat begitu saja ketika hari berjalan terlalu cepat.",
    coverImage:
      "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1400&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1525258946800-98cfd641d0de?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1200&q=80"
    ],
    videoUrl: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
    videoPoster:
      "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1400&q=80",
    videoLabel: "Highlight Wedding",
    videoDescription:
      "Cuplikan video dengan suasana hangat dan ritme yang pelan, cocok untuk menangkap rasa di hari pernikahan.",
    deliverables: ["Liputan 10 jam", "2 fotografer", "Video highlight", "480 foto edit"]
  },
  {
    slug: "garden-morning-poise",
    category: "prewedding",
    title: "Garden Morning Poise",
    location: "Bandung",
    year: "2025",
    excerpt:
      "Sesi prewedding dengan cahaya pagi, gerakan natural, dan hasil akhir yang terasa lembut sekaligus elegan.",
    story:
      "Arah visual untuk sesi ini dibuat agar terasa romantis, ringan, dan tidak berlebihan. Pendekatannya fokus pada kenyamanan pasangan, jadi foto-fotonya tetap terlihat natural sambil tetap punya karakter yang kuat.",
    coverImage:
      "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1400&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1509967419530-da38b4704bc6?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1200&q=80"
    ],
    videoUrl: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
    videoPoster:
      "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1400&q=80",
    videoLabel: "Teaser Prewedding",
    videoDescription:
      "Video singkat yang menonjolkan chemistry, gerak, dan suasana sesi agar hasilnya terasa lebih hidup.",
    deliverables: ["Sesi 4 jam", "Moodboard planning", "Teaser vertikal", "90 foto edit"]
  },
  {
    slug: "elevate-summit-archive",
    category: "event-brand",
    title: "Elevate Summit Archive",
    location: "Bali",
    year: "2025",
    excerpt:
      "Dokumentasi event yang rapi dan siap dipakai untuk kebutuhan recap, sosial media, dan komunikasi brand.",
    story:
      "Project ini menuntut keseimbangan antara dokumentasi yang informatif dan visual yang tetap terasa premium. Karena itu, pengambilan gambar difokuskan pada suasana ruangan, detail brand, interaksi peserta, dan momentum acara yang paling penting.",
    coverImage:
      "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1400&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1515169067868-5387ec356754?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=80"
    ],
    videoUrl: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
    videoPoster:
      "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1400&q=80",
    videoLabel: "Aftermovie Event",
    videoDescription:
      "Cuplikan event yang cocok untuk recap acara, kebutuhan promosi, maupun dokumentasi internal brand.",
    deliverables: ["Liputan 5 jam", "Pilihan foto cepat", "Shot list brand", "220 foto edit"]
  },
  {
    slug: "wisuda-senja-kampus",
    category: "wisuda",
    title: "Wisuda Senja Kampus",
    location: "Yogyakarta",
    year: "2025",
    excerpt:
      "Sesi wisuda dengan nuansa hangat, ringan, dan tetap elegan untuk dinikmati bersama keluarga.",
    story:
      "Sesi ini dibuat agar suasananya santai, tidak terburu-buru, dan tetap fokus pada momen kelulusan yang membanggakan. Kami menggabungkan portrait personal, interaksi keluarga, dan suasana kampus agar hasilnya terasa lebih lengkap.",
    coverImage: wisudaVisuals.soloBlue,
    gallery: [
      wisudaVisuals.soloClassic,
      wisudaVisuals.soloEditorial,
      wisudaVisuals.diplomaPortrait,
      wisudaVisuals.familyOutdoor,
      wisudaVisuals.familyGathering
    ],
    videoUrl: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4",
    videoPoster: wisudaVisuals.soloBlue,
    videoLabel: "Highlight Wisuda",
    videoDescription:
      "Video singkat untuk menangkap rasa bangga, momen keluarga, dan suasana wisuda yang sulit terulang dua kali.",
    deliverables: ["Sesi 2 jam", "50 foto edit", "Video highlight pendek", "Foto bersama keluarga"]
  },
  {
    slug: "midnight-reception-bloom",
    category: "wedding",
    title: "Midnight Reception Bloom",
    location: "Yogyakarta",
    year: "2024",
    excerpt:
      "Resepsi malam dengan nuansa dramatis, florals yang kuat, dan portrait yang tetap lembut.",
    story:
      "Konsep visual resepsi ini bermain pada detail dekor, lampu ambient, dan interaksi pasangan. Hasilnya terasa lebih kaya secara suasana tanpa kehilangan sisi hangat yang tetap ingin dipertahankan.",
    coverImage:
      "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1400&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1516589091380-5d8e87df6999?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=80"
    ],
    deliverables: ["Liputan 8 jam", "Portrait pasangan", "Video highlight", "420 foto edit"]
  },
  {
    slug: "chapel-light-letters",
    category: "prewedding",
    title: "Chapel Light Letters",
    location: "Surabaya",
    year: "2024",
    excerpt:
      "Sesi prewedding indoor dengan cahaya lembut, styling clean, dan framing yang terasa modern.",
    story:
      "Sesi ini dibuat agar terasa lebih intim dan personal. Dengan memanfaatkan bentuk ruang dan cahaya yang lembut, hasil visualnya tetap sinematik namun tidak berlebihan.",
    coverImage:
      "https://images.unsplash.com/photo-1509967419530-da38b4704bc6?auto=format&fit=crop&w=1400&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=80"
    ],
    deliverables: ["Sesi 3 jam", "Panduan styling", "Moodboard support", "70 foto edit"]
  },
  {
    slug: "lumen-brand-soiree",
    category: "event-brand",
    title: "Lumen Brand Soiree",
    location: "Jakarta",
    year: "2024",
    excerpt:
      "Liputan launching brand dengan fokus pada ambience, touchpoint brand, dan momen interaksi penting.",
    story:
      "Project ini membutuhkan hasil yang premium namun tetap praktis dipakai ulang. Dokumentasi diarahkan untuk menangkap energi acara, detail display, dan visual yang tetap aman untuk kebutuhan brand communication.",
    coverImage:
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1400&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1515169067868-5387ec356754?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80"
    ],
    deliverables: ["Liputan 4 jam", "Pilihan foto cepat", "Portrait eksekutif", "180 foto edit"]
  },
  {
    slug: "graduation-city-light",
    category: "wisuda",
    title: "Graduation City Light",
    location: "Jakarta",
    year: "2024",
    excerpt:
      "Sesi wisuda yang clean, modern, dan tetap punya sentuhan emosional untuk momen yang tidak ingin cepat dilupakan.",
    story:
      "Pendekatan sesi ini fokus pada ekspresi yang natural dan interaksi yang hangat. Hasilnya dibuat agar tetap cocok untuk disimpan jangka panjang, tapi juga tetap enak dipakai untuk konten personal di media sosial.",
    coverImage: wisudaVisuals.coupleUrban,
    gallery: [
      wisudaVisuals.coupleUrban,
      wisudaVisuals.familyMoment,
      wisudaVisuals.joyfulGraduate,
      wisudaVisuals.groupCelebration,
      wisudaVisuals.familyGathering
    ],
    deliverables: ["Sesi 90 menit", "45 foto edit", "Foto solo dan keluarga", "File siap unggah"]
  }
];

export const testimonials = [
  {
    name: "Nadia & Reza",
    role: "Klien Wedding",
    quote:
      "Hasilnya bukan cuma bagus, tapi juga terasa hidup. Foto-fotonya membuat kami benar-benar seperti kembali ke hari pernikahan kami."
  },
  {
    name: "Melissa Tan",
    role: "Klien Prewedding",
    quote:
      "Cara mengarahkannya enak, tidak bikin kaku, dan hasil akhirnya justru terlihat sangat rapi. Itu yang paling kami suka."
  },
  {
    name: "Aurelia House",
    role: "Klien Event",
    quote:
      "Dokumentasi cepat, komunikasinya jelas, dan hasilnya langsung bisa kami gunakan untuk kebutuhan brand."
  }
];

export const faqs = [
  {
    question: "Sebaiknya booking berapa lama sebelum acara?",
    answer:
      "Untuk wedding, idealnya 3 sampai 6 bulan sebelumnya. Untuk prewedding, event, dan wisuda, biasanya 2 sampai 4 minggu sebelumnya masih memungkinkan tergantung jadwal."
  },
  {
    question: "Apakah bisa foto atau video di luar kota?",
    answer:
      "Bisa. HOBAS PHOTOGRAPY tersedia untuk perjalanan ke berbagai kota di Indonesia, dengan biaya transportasi dan akomodasi menyesuaikan kebutuhan project."
  },
  {
    question: "Apakah paket bisa disesuaikan dengan kebutuhan kami?",
    answer:
      "Tentu bisa. Harga yang ditampilkan adalah harga mulai dari, jadi masih sangat mungkin disesuaikan berdasarkan durasi, lokasi, jumlah tim, dan deliverables."
  },
  {
    question: "Apakah bisa sekalian foto dan video?",
    answer:
      "Bisa. Untuk wedding, prewedding, event, dan wisuda, kebutuhan foto maupun kombinasi foto plus video bisa dibicarakan dari awal agar penawarannya lebih pas."
  }
];

export const processSteps = [
  {
    title: "Diskusi Awal",
    description:
      "Kita mulai dari cerita, timeline, referensi, dan hasil seperti apa yang paling ingin kamu dapatkan."
  },
  {
    title: "Persiapan",
    description:
      "Mood, kebutuhan teknis, dan detail penting dirapikan supaya hari pengambilan terasa lebih tenang dan terarah."
  },
  {
    title: "Pengambilan",
    description:
      "Prosesnya dibuat nyaman, tidak kaku, dan tetap fokus pada momen yang benar-benar penting untuk direkam."
  },
  {
    title: "Hasil Akhir",
    description:
      "Foto dan video dipilih lalu diedit dengan tone yang rapi agar tetap enak dilihat hari ini maupun beberapa tahun ke depan."
  }
];
