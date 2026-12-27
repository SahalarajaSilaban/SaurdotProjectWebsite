import type { LocalizedText } from '../context/LanguageContext';

export type ActivityCategory = 'education' | 'social' | 'culture';

export interface ActivityPhoto {
  src: string;
  thumbSrc: string;
  caption: LocalizedText;
}

export interface ActivityItem {
  id: string;
  title: LocalizedText;
  date: LocalizedText;
  location: string;
  category: ActivityCategory;
  categoryLabel: LocalizedText;
  shortDescription: LocalizedText;
  story: LocalizedText;
  quote?: LocalizedText;
  coverImage: string;
  coverThumb: string;
  photos: ActivityPhoto[];
}

const HUTASOIT_STEMS = [
  'IMG-20261112-WA0005',
  'IMG-20261112-WA0027',
  'WhatsApp Image 2026-12-26 at 17.59.53 (1)',
  'WhatsApp Image 2026-12-26 at 17.59.46',
  'WhatsApp Image 2026-12-26 at 17.59.56 (2)',
  'WhatsApp Image 2026-12-26 at 17.59.28 (2)',
  'WhatsApp Image 2026-12-26 at 17.59.47',
  'WhatsApp Image 2026-12-26 at 17.59.48',
  'WhatsApp Image 2026-12-26 at 17.59.48 (1)',
  'WhatsApp Image 2026-12-26 at 17.59.49 (1)',
];

const GPDI_ECC_STEMS = [
  'WhatsApp Image 2026-12-26 at 18.08.07',
  'WhatsApp Image 2026-12-26 at 18.08.15 (1)',
  'WhatsApp Image 2026-12-26 at 18.08.13 (1)',
  'WhatsApp Image 2026-12-26 at 18.08.05',
  'WhatsApp Image 2026-12-26 at 18.08.17 (1)',
  'WhatsApp Image 2026-12-26 at 18.07.58',
  'WhatsApp Image 2026-12-26 at 18.08.17',
];

const SILABAN_MARGU_STEMS = [
  'WhatsApp Image 2026-12-26 at 18.09.40',
  'WhatsApp Image 2026-12-26 at 18.09.33',
  'WhatsApp Image 2026-12-26 at 18.09.39 (1)',
  'WhatsApp Image 2026-12-26 at 18.09.44',
  'WhatsApp Image 2026-12-26 at 18.09.14 (1)',
  'WhatsApp Image 2026-12-26 at 18.09.16 (1)',
  'WhatsApp Image 2026-12-26 at 18.09.26',
  'WhatsApp Image 2026-12-26 at 18.09.34',
  'WhatsApp Image 2026-12-26 at 18.09.51',
];

const SAITNIHUTA_STEMS = [
  'IMG_9372',
  'IMG_9387',
  'IMG_9388',
  'IMG_9395',
  'IMG_9398',
  'IMG_9403',
  'IMG_9422 (1)',
  'IMG_9458',
  'IMG_9469 (1)',
  'IMG_9490',
  'IMG_9492 (1)',
  'IMG_9513',
  'IMG_9556 (1)',
  'IMG_9559',
  'IMG_9644',
];

const SIRISIRISI_STEMS = [
  'DSC00589',
  'DSC00606',
  'DSC00616',
  'DSC00639',
  'DSC00673',
  'DSC00698',
  'DSC00712',
  'DSC00737',
  'DSC00752',
  'DSC00801',
  'DSC00824',
  'DSC00832',
  'DSC00835',
  'DSC00903',
  'DSC00919',
  'DSC00936',
];

export const ACTIVITIES_DATA: ActivityItem[] = [
  {
    id: 'saurdot-goes-to-school-hutasoit-1',
    title: {
      id: 'Langkah Muda Menginspirasi — UPT SD Negeri 080 Hutasoit I',
      en: 'Young Steps Inspiring Minds — UPT SD Negeri 080 Hutasoit I',
    },
    date: {
      id: '12 November 2026',
      en: 'November 12, 2026',
    },
    location: 'UPT SD Negeri 080 Hutasoit I, Sopobutar, Kec. Lintong Nihuta, Humbang Hasundutan',
    category: 'education',
    categoryLabel: {
      id: 'Edukasi & Sekolah',
      en: 'Education & School',
    },
    shortDescription: {
      id: 'Kebersamaan hangat dari lapangan sekolah hingga belajar bahasa Inggris interaktif sambil bermain, bernyanyi, dan berlatih soal bersama adik-adik SD Negeri 080 Hutasoit I.',
      en: 'Warm schoolyard fellowship followed by interactive English learning through play, group singing, and guided practice exercises at UPT SD Negeri 080 Hutasoit I.',
    },
    story: {
      id: 'Kamis, 12 November 2026, Saurdot hadir menyapa keluarga besar UPT SD Negeri 080 Hutasoit I di Sopobutar, Kecamatan Lintong Nihuta. Diawali dengan kebersamaan hangat bersama para guru dan siswa di lapangan sekolah, keseruan pun berlanjut ke ruang-ruang kelas. Di sana, kami mengajak adik-adik belajar bahasa Inggris secara interaktif sambil bermain, bernyanyi bersama, hingga mendampingi mereka menyelesaikan latihan soal dalam suasana yang dekat dan penuh tawa.',
      en: 'Thursday, November 12, 2026, Saurdot greeted the school community of UPT SD Negeri 080 Hutasoit I in Sopobutar, Lintong Nihuta District. Starting with a warm gathering alongside teachers and students in the schoolyard, the excitement continued into the classrooms. There, we invited the children to learn English interactively through play, sang together, and guided them through practice exercises in a close, laughter-filled atmosphere.',
    },
    quote: {
      id: '“Setiap langkah kecil di ruang kelas adalah benih mimpi besar bagi masa depan.”',
      en: '“Every small step in the classroom plants the seed of a bigger dream for the future.”',
    },
    coverImage: encodeURI(`/media/activities/UPT SD Negeri 080 HUTASOIT I/${HUTASOIT_STEMS[3]}.webp`),
    coverThumb: encodeURI(`/media/activities/UPT SD Negeri 080 HUTASOIT I/${HUTASOIT_STEMS[3]}-sm.webp`),
    photos: HUTASOIT_STEMS.map((stem, idx) => ({
      src: encodeURI(`/media/activities/UPT SD Negeri 080 HUTASOIT I/${stem}.webp`),
      thumbSrc: encodeURI(`/media/activities/UPT SD Negeri 080 HUTASOIT I/${stem}-sm.webp`),
      caption: {
        id: `Dokumentasi kegiatan edukatif Saurdot di UPT SD Negeri 080 Hutasoit I, Sopobutar (#${idx + 1}).`,
        en: `Saurdot educational visit at UPT SD Negeri 080 Hutasoit I, Sopobutar (#${idx + 1}).`,
      },
    })),
  },
  {
    id: 'kunjungan-kasih-gpdi-ecc-doloksanggul',
    title: {
      id: 'Sukacita Sekolah Minggu - GPdI ECC Doloksanggul',
      en: 'Sunday School Joy - GPdI ECC Doloksanggul',
    },
    date: {
      id: '23 Agustus 2026',
      en: 'August 23, 2026',
    },
    location: 'GPdI ECC Doloksanggul, Desa Huta Tua, Dolok Sanggul, Humbang Hasundutan',
    category: 'social',
    categoryLabel: {
      id: 'Sosial & Pelayanan',
      en: 'Social & Outreach',
    },
    shortDescription: {
      id: 'Pelayanan hangat bersama adik-adik Sekolah Minggu GPdI ECC Doloksanggul lewat pujian bersama, kuis interaktif, dan pendampingan penuh kasih.',
      en: 'A heartfelt Sunday School fellowship at GPdI ECC Doloksanggul filled with praise songs, interactive quizzes, and caring mentorship.',
    },
    story: {
      id: 'Pada Minggu, 23 Agustus 2026, Saurdot berkunjung ke GPdI ECC Doloksanggul di Desa Huta Tua untuk berbagi sukacita bersama adik-adik Sekolah Minggu dan para pelayan gereja. Tim memimpin puji-pujian penuh semangat dari mimbar, mengajak anak-anak aktif menjawab kuis dan berbagi cerita iman, serta mendampingi setiap adik secara personal dalam suasana kekeluargaan yang erat.',
      en: 'On Sunday, August 23, 2026, Saurdot visited GPdI ECC Doloksanggul in Desa Huta Tua to share a joyful fellowship with the Sunday School children and teachers. Leading worship songs on stage, hosting lively Q&A quizzes with eager raised hands, and mentoring the children closely, the team fostered warmth, faith, and togetherness.',
    },
    quote: {
      id: '“Melayani dengan hati yang tulus, bertumbuh bersama dalam kasih dan pengharapan.”',
      en: '“Serving with sincere hearts, growing together in love and hope.”',
    },
    coverImage: encodeURI(`/media/activities/GPDI ECC/${GPDI_ECC_STEMS[0]}.webp`),
    coverThumb: encodeURI(`/media/activities/GPDI ECC/${GPDI_ECC_STEMS[0]}-sm.webp`),
    photos: GPDI_ECC_STEMS.map((stem, idx) => ({
      src: encodeURI(`/media/activities/GPDI ECC/${stem}.webp`),
      thumbSrc: encodeURI(`/media/activities/GPDI ECC/${stem}-sm.webp`),
      caption: {
        id: `Momen pelayanan dan kebersamaan di Sekolah Minggu GPdI ECC Doloksanggul (#${idx + 1}).`,
        en: `Fellowship and outreach moment at GPdI ECC Doloksanggul Sunday School (#${idx + 1}).`,
      },
    })),
  },
  {
    id: 'saurdot-goes-to-school-silaban-margu',
    title: {
      id: 'Belajar Bersama Saurdot - SD Negeri 177061 Silaban Margu',
      en: 'Learning with Saurdot - SD Negeri 177061 Silaban Margu',
    },
    date: {
      id: '16 Agustus 2026',
      en: 'August 16, 2026',
    },
    location: 'UPT SD Negeri 177061 Silaban Margu, Kec. Lintong Nihuta, Humbang Hasundutan',
    category: 'education',
    categoryLabel: {
      id: 'Edukasi & Sekolah',
      en: 'Education & School',
    },
    shortDescription: {
      id: 'Pendampingan persiapan Tes Kemampuan Akademik (TKA) bagi siswa kelas 6 lewat tips dan trik mengerjakan soal serta permainan edukatif yang memotivasi.',
      en: 'Academic Ability Test (TKA) preparation for sixth-grade students featuring practical problem-solving tips, tricks, and motivating educational games.',
    },
    story: {
      id: 'Pada Minggu pekan kemerdekaan, 16 Agustus 2026, Saurdot menyambangi UPT SD Negeri 177061 Silaban Margu di Kecamatan Lintong Nihuta. Kali ini, kegiatan berfokus pada persiapan Tes Kemampuan Akademik (TKA) bagi adik-adik kelas 6. Bersama anggota Saurdot, mereka mempelajari berbagai tips dan trik mengerjakan soal, lalu melanjutkannya dengan permainan edukatif yang menghadirkan suasana belajar baru sekaligus memotivasi.',
      en: 'During Independence Day week on Sunday, August 16, 2026, Saurdot visited UPT SD Negeri 177061 Silaban Margu in Lintong Nihuta District. This visit focused on Academic Ability Test (TKA) preparation for sixth-grade students. Together with Saurdot members, they learned practical tips and tricks for tackling exam questions, followed by educational games that brought a fresh and motivating learning atmosphere.',
    },
    quote: {
      id: '“Belajar menjadi jauh lebih bermakna ketika dibagikan dengan senyum dan ketulusan.”',
      en: '“Learning becomes far more meaningful when shared with warmth and sincerity.”',
    },
    coverImage: encodeURI(`/media/activities/UPT SD Negeri 177061 Silaban Margu/${SILABAN_MARGU_STEMS[6]}.webp`),
    coverThumb: encodeURI(`/media/activities/UPT SD Negeri 177061 Silaban Margu/${SILABAN_MARGU_STEMS[6]}-sm.webp`),
    photos: SILABAN_MARGU_STEMS.map((stem, idx) => ({
      src: encodeURI(`/media/activities/UPT SD Negeri 177061 Silaban Margu/${stem}.webp`),
      thumbSrc: encodeURI(`/media/activities/UPT SD Negeri 177061 Silaban Margu/${stem}-sm.webp`),
      caption: {
        id: `Dokumentasi kegiatan Saurdot di UPT SD Negeri 177061 Silaban Margu (#${idx + 1}).`,
        en: `Saurdot educational activity at UPT SD Negeri 177061 Silaban Margu (#${idx + 1}).`,
      },
    })),
  },
  {
    id: 'kunjungan-sekolah-minggu-hkbp-sirisirisi',
    title: {
      id: 'Kunjungan Sekolah Minggu — HKBP Sirisirisi',
      en: 'Sunday School Visit — HKBP Sirisirisi',
    },
    date: {
      id: '16 November 2025',
      en: 'November 16, 2025',
    },
    location: 'HKBP Sirisirisi, Doloksanggul',
    category: 'social',
    categoryLabel: {
      id: 'Sosial & Pelayanan',
      en: 'Social & Outreach',
    },
    shortDescription: {
      id: 'Kebersamaan hangat bersama anak-anak Sekolah Minggu HKBP Sirisirisi melalui bernyanyi, berbagi cerita, dan permainan edukatif.',
      en: 'A heartwarming fellowship with HKBP Sirisirisi Sunday School children featuring singing, storytelling, and engaging educational games.',
    },
    story: {
      id: 'Pada Minggu, 16 November 2025, Saurdot menyapa adik-adik Sekolah Minggu di HKBP Sirisirisi dalam suasana penuh sukacita dan kekeluargaan. Bersama para pengajar dan jemaat, anggota Saurdot membawakan sesi interaktif, pujian bersama, serta aktivitas kreatif yang menumbuhkan karakter, iman, dan semangat saling mengasihi sejak dini.',
      en: 'On Sunday, November 16, 2025, Saurdot spent a joyful day with the Sunday School children at HKBP Sirisirisi. Alongside teachers and congregation members, the team led interactive sessions, songs, and creative group activities aimed at nurturing faith, character, and kindness from a young age.',
    },
    quote: {
      id: '“Menumbuhkan kepedulian, iman, dan sukacita dalam kebersamaan.”',
      en: '“Nurturing compassion, faith, and joy together.”',
    },
    coverImage: encodeURI(`/media/activities/HKBP Sirisirisi/${SIRISIRISI_STEMS[15]}.webp`),
    coverThumb: encodeURI(`/media/activities/HKBP Sirisirisi/${SIRISIRISI_STEMS[15]}-sm.webp`),
    photos: SIRISIRISI_STEMS.map((stem, idx) => ({
      src: encodeURI(`/media/activities/HKBP Sirisirisi/${stem}.webp`),
      thumbSrc: encodeURI(`/media/activities/HKBP Sirisirisi/${stem}-sm.webp`),
      caption: {
        id: `Momen kebersamaan di Sekolah Minggu HKBP Sirisirisi (#${idx + 1}).`,
        en: `Fellowship moment at HKBP Sirisirisi Sunday School (#${idx + 1}).`,
      },
    })),
  },
  {
    id: 'saurdot-goes-to-school-saitnihuta',
    title: {
      id: 'Saurdot Goes to School — Saitnihuta',
      en: 'Saurdot Goes to School — Saitnihuta',
    },
    date: {
      id: '22 Agustus 2025',
      en: 'August 22, 2025',
    },
    location: 'UPT SD Negeri 021 Saitnihuta, Doloksanggul',
    category: 'education',
    categoryLabel: {
      id: 'Edukasi & Sekolah',
      en: 'Education & School',
    },
    shortDescription: {
      id: 'Kunjungan edukatif penuh permainan interaktif, berbagi semangat belajar, dan apresiasi bagi siswa-siswi SD Negeri 021 Saitnihuta.',
      en: 'An interactive learning visit filled with educational games, encouragement, and appreciation gifts for students at UPT SD Negeri 021 Saitnihuta.',
    },
    story: {
      id: 'Pada Jumat, 22 Agustus 2025, Saurdot mengunjungi UPT SD Negeri 021 Saitnihuta di Doloksanggul. Kegiatan ini bukan sekadar kunjungan biasa, melainkan upaya nyata menebarkan dampak baik bagi anak-anak sekolah dasar. Tim menghadirkan pengajaran interaktif disertai permainan menarik—agar setiap anak merasakan bahwa ilmu bisa datang dengan cara yang hangat dan menyenangkan.',
      en: 'On Friday, August 22, 2025, Saurdot visited UPT SD Negeri 021 Saitnihuta in Doloksanggul. Far more than an ordinary visit, the team brought interactive lessons, joyful games, and small tokens of appreciation so every child felt valued, curious, and supported in their learning journey.',
    },
    quote: {
      id: '“Bersama kita kuat, bersama kita tak terkalahkan.”',
      en: '“Together we are strong, together we are unstoppable.”',
    },
    coverImage: encodeURI(`/media/activities/saitnihuta/${SAITNIHUTA_STEMS[0]}.webp`),
    coverThumb: encodeURI(`/media/activities/saitnihuta/${SAITNIHUTA_STEMS[0]}-sm.webp`),
    photos: SAITNIHUTA_STEMS.map((stem, idx) => ({
      src: encodeURI(`/media/activities/saitnihuta/${stem}.webp`),
      thumbSrc: encodeURI(`/media/activities/saitnihuta/${stem}-sm.webp`),
      caption: {
        id: `Dokumentasi kegiatan Saurdot Goes to School di UPT SD Negeri 021 Saitnihuta (#${idx + 1}).`,
        en: `Saurdot Goes to School documentation at UPT SD Negeri 021 Saitnihuta (#${idx + 1}).`,
      },
    })),
  },
];
