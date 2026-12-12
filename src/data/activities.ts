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
    coverImage: encodeURI(`/media/activities/HKBP Sirisirisi/${SIRISIRISI_STEMS[0]}.webp`),
    coverThumb: encodeURI(`/media/activities/HKBP Sirisirisi/${SIRISIRISI_STEMS[0]}-sm.webp`),
    photos: SIRISIRISI_STEMS.map((stem, idx) => ({
      src: encodeURI(`/media/activities/HKBP Sirisirisi/${stem}.webp`),
      thumbSrc: encodeURI(`/media/activities/HKBP Sirisirisi/${stem}-sm.webp`),
      caption: {
        id: `Momen kebersamaan di Sekolah Minggu HKBP Sirisirisi (#${idx + 1}).`,
        en: `Fellowship moment at HKBP Sirisirisi Sunday School (#${idx + 1}).`,
      },
    })),
  },
];
