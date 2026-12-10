import type { LocalizedText } from '../context/LanguageContext';

export type ActivityCategory = 'education' | 'social' | 'culture';

export interface ActivityPhoto {
  src: string;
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
  photos: ActivityPhoto[];
}

const SAITNIHUTA_FILES = [
  'IMG_9372.jpg.jpeg',
  'IMG_9387.JPG.jpeg',
  'IMG_9388.JPG.jpeg',
  'IMG_9395.JPG.jpeg',
  'IMG_9398.JPG.jpeg',
  'IMG_9403.JPG.jpeg',
  'IMG_9422 (1).JPG.jpeg',
  'IMG_9458.JPG.jpeg',
  'IMG_9469 (1).JPG.jpeg',
  'IMG_9490.JPG.jpeg',
  'IMG_9492 (1).JPG.jpeg',
  'IMG_9513.JPG.jpeg',
  'IMG_9556 (1).JPG.jpeg',
  'IMG_9559.JPG.jpeg',
  'IMG_9644.JPG.jpeg',
];

const SIRISIRISI_FILES = [
  'DSC00589.JPG.jpeg',
  'DSC00606.JPG.jpeg',
  'DSC00616.JPG.jpeg',
  'DSC00639.JPG.jpeg',
  'DSC00673.JPG.jpeg',
  'DSC00698.JPG.jpeg',
  'DSC00712.JPG.jpeg',
  'DSC00737.JPG.jpeg',
  'DSC00752.JPG.jpeg',
  'DSC00801.JPG.jpeg',
  'DSC00824.JPG.jpeg',
  'DSC00832.JPG.jpeg',
  'DSC00835.JPG.jpeg',
  'DSC00903.JPG.jpeg',
  'DSC00919.JPG.jpeg',
  'DSC00936.JPG.jpeg',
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
    coverImage: encodeURI(`/media/activities/saitnihuta/${SAITNIHUTA_FILES[0]}`),
    photos: SAITNIHUTA_FILES.map((file, idx) => ({
      src: encodeURI(`/media/activities/saitnihuta/${file}`),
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
    coverImage: encodeURI(`/media/activities/HKBP Sirisirisi/${SIRISIRISI_FILES[0]}`),
    photos: SIRISIRISI_FILES.map((file, idx) => ({
      src: encodeURI(`/media/activities/HKBP Sirisirisi/${file}`),
      caption: {
        id: `Momen kebersamaan di Sekolah Minggu HKBP Sirisirisi (#${idx + 1}).`,
        en: `Fellowship moment at HKBP Sirisirisi Sunday School (#${idx + 1}).`,
      },
    })),
  },
];
