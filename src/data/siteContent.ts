import type { LocalizedText } from '../context/LanguageContext';

export const HERO_LOGO_CONFIG = {
  svgSrc: '/media/logo/LogoFor3D-vector.svg',
  fallbackLogoSrc: '/media/logo/LogoFor3D-fallback.webp',
  navbarLogoSrc: '/media/logo/LogoKiriAtas-clean.webp',
  houseGorgaDarkSrc: '/media/logo/LogoHouseGorga.svg',
  houseGorgaLightSrc: '/media/logo/LogoHouseGorga-light.svg',
};

export const AKSARA_BATAK_SVGS = [
  '01_A.svg',
  '02_Ha.svg',
  '03_Na.svg',
  '04_Ra.svg',
  '05_Ta.svg',
  '06_Ba.svg',
  '07_Wa.svg',
  '08_I.svg',
  '09_Ma.svg',
  '10_Nga.svg',
  '11_La.svg',
  '12_Pa.svg',
  '13_Sa.svg',
  '14_Da.svg',
  '15_Ga.svg',
  '16_Ja.svg',
  '17_Nya.svg',
  '18_U.svg',
  '19_Ya.svg',
].map((file) => encodeURI(`/media/Gorga/Aksara Batak/SVG_Per_Huruf/${file}`));

export const UI_LABELS = {
  nav: {
    home: { id: 'Beranda', en: 'Home' },
    activities: { id: 'Kegiatan', en: 'Activities' },
    members: { id: 'Anggota', en: 'Members' },
    about: { id: 'Tentang', en: 'About' },
    contact: { id: 'Kontak', en: 'Contact' },
  },
  hero: {
    scrollHint: {
      id: 'Gulir untuk mengenal Saurdot',
      en: 'Scroll to explore Saurdot',
    },
    dragHint: {
      id: 'Geser untuk memutar logo 3D',
      en: 'Drag to rotate 3D logo',
    },
  },
  home: {
    sloganBadge: {
      id: 'FALSAFAH LUHUR BATAK',
      en: 'NOBLE BATAK PHILOSOPHY',
    },
    sloganTitle: {
      id: 'Saurdot Satahi Saoloan',
      en: 'Saurdot Satahi Saoloan',
    },
    sloganBody: {
      id: 'Prinsip yang mengakar kuat dalam kehidupan masyarakat Batak. Saurdot bermakna satu irama atau selaras, Satahi mencerminkan kedekatan emosional untuk saling merasakan, dan Saoloan berarti satu keinginan yang menyatukan pilihan langkah. Secara utuh, falsafah ini berarti hidup bersama secara selaras, sehati dan sepakat melangkah di jalan yang sama demi mencapai tujuan bersama.',
      en: 'A principle deeply rooted in Batak communal life. Saurdot signifies moving in one rhythm or harmony, Satahi reflects deep emotional closeness to feel with one another, and Saoloan embodies a shared will that unites our chosen path. As a whole, this philosophy means living together in harmony, of one heart and united in walking the same path toward a common purpose.',
    },
    sloganPillars: [
      {
        word: 'Saurdot',
        meaning: { id: 'Satu Irama & Selaras', en: 'One Rhythm & Harmony' },
      },
      {
        word: 'Satahi',
        meaning: { id: 'Sehati & Saling Merasakan', en: 'Shared Heart & Empathy' },
      },
      {
        word: 'Saoloan',
        meaning: { id: 'Satu Keinginan & Langkah', en: 'United Will & Path' },
      },
    ],
    sloganCta: {
      id: 'Kenali Kami Lebih Dekat',
      en: 'Get To Know More About Us',
    },
    logoBadge: {
      id: 'FILOSOFI LAMBANG & ARSITEKTUR ADAT',
      en: 'EMBLEM & HERITAGE ARCHITECTURE',
    },
    logoHeading: {
      id: 'Filosofi Jabu Bolon',
      en: 'Jabu Bolon Philosophy',
    },
    logoSymbolBody: {
      id: 'Lambang Saurdot memadukan atap megah Rumah Bolon dengan ukiran Gorga Batak di jantungnya. Lengkungan atap yang menjulang melambangkan keteguhan hati dan cita-cita luhur generasi muda, sementara sulur Gorga yang saling bertaut merepresentasikan keharmonisan, kearifan budaya, serta ikatan persaudaraan yang tak terputus.',
      en: 'The Saurdot emblem unites the soaring roofline of the traditional Rumah Bolon with intricate Batak Gorga carvings at its heart. Its curved gable symbolizes steadfast spirit and high aspirations among youth, while the interlocking Gorga scrolls represent harmony, cultural wisdom, and an unbroken bond of kinship.',
    },
    logoHoverHint: {
      id: 'Arahkan kursor ke lambang',
      en: 'Hover over the emblem',
    },
    logoCloudTitle: {
      id: 'Makna Lambang Saurdot',
      en: 'Meaning of the Saurdot Emblem',
    },
    identityBadge: {
      id: 'Komunitas Sosial & Pendidikan • Est. 2025',
      en: 'Social & Educational Community • Est. 2025',
    },
    mottoTitle: {
      id: 'Saurdot, Satahi, Saoloan',
      en: 'Saurdot, Satahi, Saoloan',
    },
    mottoSubtitle: {
      id: 'Sehati, sekata, dan saling menopang dalam aksi nyata bagi generasi muda dan masyarakat.',
      en: 'United in voice, heart, and mutual support through meaningful action for youth and society.',
    },
    rumahBolonTitle: {
      id: 'Filosofi Rumah Bolon',
      en: 'House Bolon Philosophy',
    },
    rumahBolonBody: {
      id: 'Terinspirasi dari kepala Rumah Bolon yang mengangkat makna kekuatan, perlindungan, dan kebersamaan. Dalam budaya Batak, bagian kepala rumah adat dipercaya sebagai penjaga dan simbol kebanggaan keluarga. Semangat itulah yang kami bawa dalam diri kami menjadi tempat untuk saling menguatkan, berbagi, sekaligus wadah untuk tumbuh bersama seperti Rumah Bolon yang menaungi seluruh keluarga.',
      en: 'Inspired by the crown of the traditional Batak House Bolon, symbolizing strength, shelter, and togetherness. In Batak heritage, the upper structure stands as a guardian and emblem of family pride. We carry that same spirit—becoming a space to uplift one another, share kindness, and grow together under one protective roof.',
    },
    visionLabel: { id: 'VISI', en: 'VISION' },
    visionText: {
      id: "Terwujudnya lingkungan yang beriman, berkarakter, peduli, dan berdaya guna melalui semangat 'Saurdot Satahi Saoloan' dalam berbagai kegiatan yang bermanfaat.",
      en: "Realizing a faithful, character-driven, caring, and empowered community through the spirit of 'Saurdot Satahi Saoloan' in impactful activities.",
    },
    missionLabel: { id: 'MISI', en: 'MISSION' },
    missions: [
      {
        id: 'Menumbuhkan kepedulian di berbagai kalangan melalui kegiatan nyata yang berkesinambungan.',
        en: 'Cultivating compassion across communities through continuous, tangible action.',
      },
      {
        id: 'Menyelenggarakan kegiatan yang relevan dengan kebutuhan dan tantangan bersama.',
        en: 'Organizing initiatives that respond directly to shared community needs and challenges.',
      },
      {
        id: 'Memberikan dampak kepada berbagai kalangan masyarakat melalui pengembangan potensi, kreativitas, dan inovasi dalam masyarakat.',
        en: 'Creating meaningful impact by nurturing potential, creativity, and innovation within society.',
      },
      {
        id: 'Menguatkan semangat kebersamaan, solidaritas, dan gotong royong dalam setiap kegiatan.',
        en: 'Strengthening togetherness, solidarity, and mutual cooperation in every endeavor.',
      },
      {
        id: 'Menjadi ruang kolaborasi antar kalangan dalam mewujudkan perubahan yang positif.',
        en: 'Serving as an open collaborative space across backgrounds to spark positive change.',
      },
    ] as LocalizedText[],
    goalsLabel: { id: 'TUJUAN & HARAPAN KAMI', en: 'OUR GOALS & HOPE' },
    goalsHeading: {
      id: 'Ilmu dan Budaya Berjalan Beriringan',
      en: 'Knowledge and Culture Walk Hand in Hand',
    },
    goalsBody: {
      id: 'Kami berharap dapat menebarkan hal-hal baik bagi masyarakat, mulai dari yang termuda hingga yang tertua. Melalui langkah kecil yang kami lakukan, Saurdot hadir untuk menghadirkan ruang belajar, berbagi kenyamanan, dan menumbuhkan semangat kebersamaan. Dengan membawa masyarakat lebih dekat pada pengetahuan sekaligus akar budaya Batak, kami percaya setiap langkah kecil mampu meninggalkan jejak kebaikan bagi sesama.',
      en: 'We hope to spread goodness across every generation, from the youngest learners to our elders. Through small, consistent steps, Saurdot builds welcoming learning spaces, shares warmth, and nurtures solidarity. By bringing communities closer to both education and Batak cultural roots, every step leaves a lasting mark of kindness.',
    },
    viewActivitiesCta: {
      id: 'Jelajahi Katalog Kegiatan',
      en: 'Explore Activities Catalog',
    },
    meetTeamCta: {
      id: 'Kenali Anggota Saurdot',
      en: 'Meet the Saurdot Team',
    },
  },
  activities: {
    pageTag: { id: 'KATALOG KEGIATAN', en: 'ACTIVITIES CATALOG' },
    pageTitle: {
      id: 'Jejak Aksi & Dokumentasi Saurdot',
      en: 'Footprints of Action & Community Stories',
    },
    pageDesc: {
      id: 'Kumpulan kegiatan sosial dan edukatif yang telah kami jalankan—lengkap dengan dokumentasi foto dan cerita singkat di balik setiap momen.',
      en: 'A curated archive of the social and educational initiatives we have carried out—complete with full photo collections and concise context behind each moment.',
    },
    allFilter: { id: 'Semua', en: 'All' },
    photosCount: { id: 'Foto', en: 'Photos' },
    openGallery: { id: 'Lihat Galeri & Cerita', en: 'Open Gallery & Story' },
    close: { id: 'Tutup', en: 'Close' },
  },
  members: {
    pageTag: { id: 'KELUARGA BESAR SAURDOT', en: 'THE PEOPLE BEHIND SAURDOT' },
    pageTitle: {
      id: 'Anggota & Penggerak Komunitas',
      en: 'Members & Community Movers',
    },
    pageDesc: {
      id: 'Pemuda-pemudi lintas generasi yang melangkah bersama dalam semangat Satahi Saoloan—membawa energi, empati, dan dedikasi di setiap kegiatan.',
      en: 'Youth across generations moving together in the spirit of Satahi Saoloan—bringing energy, empathy, and dedication to every activity.',
    },
    genAll: { id: 'Semua Generasi', en: 'All Generations' },
    gen1Title: { id: 'Saurdot 1.0 (Generasi Pertama)', en: 'Saurdot 1.0 (First Generation)' },
    gen2Title: { id: 'Saurdot 2.0 (Generasi Kedua)', en: 'Saurdot 2.0 (Second Generation)' },
    gen2Soon: {
      id: 'Foto menyusul • folder siap di public/media/members/Saurdot 2.0/',
      en: 'Photo coming soon • folder ready in public/media/members/Saurdot 2.0/',
    },
  },
  about: {
    pageTag: { id: 'KISAH KAMI', en: 'OUR STORY' },
    pageTitle: {
      id: 'Dari Ruang Kelas Menuju Tengah Masyarakat',
      en: 'From Classroom Roots to Community Impact',
    },
    lead: {
      id: 'Saurdot lahir dari keyakinan sederhana bahwa anak muda tidak perlu menunggu nanti untuk memberi arti bagi lingkungan sekitarnya.',
      en: 'Saurdot began with a simple belief: young people do not need to wait until tomorrow to make a meaningful difference around them.',
    },
    originTitle: {
      id: 'Akar yang Bertumbuh di Tanah Batak',
      en: 'Roots Growing in Batak Heritage',
    },
    originBody: {
      id: 'Berawal dari semangat pelajar SMAN 2 Lintongnihuta pada tahun 2025, Saurdot dibentuk sebagai wadah aksi sosial dan edukasi. Kata “Saurdot, Satahi, Saoloan” kami pilih sebagai kompas nilai, mengajak setiap anggota berjalan seiring, bersepakat dalam niat baik, dan saling menguatkan dalam tindakan nyata.',
      en: 'Starting from students at SMAN 2 Lintongnihuta in 2025, Saurdot was formed as a youth-led social and educational project. “Saurdot, Satahi, Saoloan” serves as our moral compass—inviting every member to walk in harmony, share noble intent, and uplift one another in real action.',
    },
    pillarsTitle: {
      id: 'Tiga Pilar Penggerak Saurdot',
      en: 'Three Driving Pillars of Saurdot',
    },
    pillars: [
      {
        title: { id: 'Pemberdayaan Pemuda', en: 'Youth Empowerment' },
        desc: {
          id: 'Melatih keberanian, kepemimpinan, dan kolaborasi anak muda untuk merancang program sosial secara mandiri.',
          en: 'Cultivating courage, leadership, and collaboration so youth can design and lead impactful social initiatives.',
        },
      },
      {
        title: { id: 'Kepedulian & Keterlibatan', en: 'Care & Engagement' },
        desc: {
          id: 'Membuka ruang bagi para siswa untuk hadir di tengah masyarakat, menumbuhkan empati, serta saling belajar melalui interaksi yang tulus dan berdampak.',
          en: 'Opening space for students to be present in the community, nurturing empathy, and learning together through sincere and impactful interaction.',
        },
      },
      {
        title: { id: 'Jati Diri Budaya Batak', en: 'Batak Cultural Pride' },
        desc: {
          id: 'Merawat filosofi Rumah Bolon, nilai Ulos, dan semangat gotong royong agar tetap hidup dan relevan bagi generasi masa kini.',
          en: 'Keeping Rumah Bolon wisdom, Ulos symbolism, and mutual solidarity alive and relevant for modern generations.',
        },
      },
    ],
  },
  contact: {
    pageTag: { id: 'TERHUBUNG DENGAN KAMI', en: 'GET IN TOUCH' },
    pageTitle: {
      id: 'Kirim Pesan Langsung ke Saurdot',
      en: 'Send a Direct Message to Saurdot',
    },
    pageDesc: {
      id: 'Ingin berkolaborasi, mengundang Saurdot ke sekolah atau komunitas Anda, atau sekadar menyapa? Kirim pesan langsung melalui formulir di bawah ini.',
      en: 'Looking to collaborate, invite Saurdot to your school or community, or simply say hello? Send your message directly using the form below.',
    },
    form: {
      name: { id: 'Nama Lengkap', en: 'Full Name' },
      namePlaceholder: { id: 'Masukkan nama Anda', en: 'Enter your name' },
      email: { id: 'Alamat Email', en: 'Email Address' },
      emailPlaceholder: { id: 'nama@contoh.com', en: 'you@example.com' },
      subject: { id: 'Subjek / Keperluan', en: 'Subject' },
      subjectPlaceholder: {
        id: 'Misal: Kolaborasi Kegiatan / Undangan Sekolah',
        en: 'e.g., Collaboration / School Visit Inquiry',
      },
      message: { id: 'Pesan Anda', en: 'Your Message' },
      messagePlaceholder: {
        id: 'Tuliskan pesan, ide kolaborasi, atau pertanyaan Anda di sini...',
        en: 'Write your message, collaboration idea, or question here...',
      },
      submit: { id: 'Kirim Pesan ke Saurdot', en: 'Send Message to Saurdot' },
      sending: { id: 'Mengirim...', en: 'Sending...' },
      successTitle: {
        id: 'Mauliate! Pesan Anda telah terkirim.',
        en: 'Mauliate! Your message has been sent.',
      },
      successDesc: {
        id: 'Tim Saurdot akan meninjau pesan Anda dan membalas melalui email sesegera mungkin.',
        en: 'The Saurdot team has received your note and will reply to your email soon.',
      },
      errorDesc: {
        id: 'Terjadi kendala saat mengirim pesan. Silakan coba lagi atau hubungi kami langsung ke saurdotsocialproject@gmail.com.',
        en: 'Something went wrong while sending your message. Please try again or reach us directly at saurdotsocialproject@gmail.com.',
      },
    },
    detailsTitle: {
      id: 'Informasi Kontak Resmi',
      en: 'Official Contact Details',
    },
    cpLabel: { id: 'Narahubung (Contact Person)', en: 'Contact Person' },
    emailLabel: { id: 'Email Resmi', en: 'Official Email' },
    instagramLabel: { id: 'Instagram', en: 'Instagram' },
    baseLabel: { id: 'Asal Komunitas', en: 'Community Base' },
  },
};

export const CONTACT_INFO = {
  email: 'saurdotsocialproject@gmail.com',
  contactPerson: '0818-0550-0113',
  instagramHandle: '@saurdotproject',
  instagramUrl: 'https://instagram.com/saurdotproject',
  base: 'SMAN 2 Lintongnihuta, Desa Siponjot-Silaban, Kec. Lintong Nihuta, Kab. Humbang Hasudutan, Sumatera Utara',
};
