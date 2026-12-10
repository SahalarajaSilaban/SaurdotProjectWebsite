import type { LocalizedText } from '../context/LanguageContext';
import gen2PhotosMap from 'virtual:gen2-photos';

export type MemberGeneration = '1.0' | '2.0';

export interface MemberItem {
  id: string;
  name: string;
  role: LocalizedText;
  generation: MemberGeneration;
  cohortLabel: string;
  photos: string[];
}

const buildGen1Paths = (folder: string, files: string[]) =>
  files.map((f) => encodeURI(`/media/members/Saurdot 1.0/${folder}/${f}`));

const resolveGen2Photos = (folder: string) => {
  const found = gen2PhotosMap[folder];
  if (found && found.length > 0) return found;
  return ['/media/placeholders/member-placeholder.svg'];
};

export const MEMBERS_DATA: MemberItem[] = [
  // ============ SAURDOT 1.0 (GEN 1) ============
  {
    id: 'gabriel-silaban',
    name: 'Gabriel D. S. Silaban',
    role: {
      id: 'Ketua & Penggerak Komunitas',
      en: 'Chairman & Community Driver',
    },
    generation: '1.0',
    cohortLabel: 'Saurdot 1.0 • Angkatan XII',
    photos: buildGen1Paths('Gabriel D. S. Silaban', ['6.png', '7.png', '8.png']),
  },
  {
    id: 'mauritz-napitupulu',
    name: 'Mauritz M. Napitupulu',
    role: {
      id: 'Wakil Ketua',
      en: 'Vice Chairman',
    },
    generation: '1.0',
    cohortLabel: 'Saurdot 1.0 • Angkatan XII',
    photos: buildGen1Paths('Mauritz M. Napitupulu', ['3.png', '4.png', '5.png']),
  },
  {
    id: 'laudya-manalu',
    name: 'Laudya M. Manalu',
    role: {
      id: 'Bendahara',
      en: 'Treasurer',
    },
    generation: '1.0',
    cohortLabel: 'Saurdot 1.0 • Angkatan XII',
    photos: buildGen1Paths('Laudya M. Manalu', ['45.png', '46.png', '48.png']),
  },
  {
    id: 'michelle-tambunan',
    name: 'Michelle A. A. Tambunan',
    role: {
      id: 'Sekretaris',
      en: 'Secretary',
    },
    generation: '1.0',
    cohortLabel: 'Saurdot 1.0 • Angkatan XII',
    photos: buildGen1Paths('Michelle A. A. Tambunan', ['37.png', '38.png', '39.png']),
  },
  {
    id: 'bagas-nainggolan',
    name: 'Bagas Y. Nainggolan',
    role: {
      id: 'Anggota',
      en: 'Member',
    },
    generation: '1.0',
    cohortLabel: 'Saurdot 1.0 • Angkatan XII',
    photos: buildGen1Paths('Bagas Y. Nainggolan', ['30.png', '31.png']),
  },
  {
    id: 'chandro-nababan',
    name: 'Chandro V. S. Nababan',
    role: {
      id: 'Anggota',
      en: 'Member',
    },
    generation: '1.0',
    cohortLabel: 'Saurdot 1.0 • Angkatan XII',
    photos: buildGen1Paths('Chandro V. S. Nababan', [
      'SaveInta.com_539387905_17843565738560841_1595758762740183841_n.jpg',
      'SaveInta.com_539611150_17843565735560841_1486688701599995999_n.jpg',
      'SaveInta.com_539923176_17843565756560841_4455286451761860304_n.jpg',
      'SaveInta.com_539970615_17843565747560841_6459230058821319860_n.jpg',
    ]),
  },
  {
    id: 'karen-panjaitan',
    name: 'Karen N. Panjaitan',
    role: {
      id: 'Anggota',
      en: 'Member',
    },
    generation: '1.0',
    cohortLabel: 'Saurdot 1.0 • Angkatan XII',
    photos: buildGen1Paths('Karen N. Panjaitan', ['41.png', '42.png', '43.png']),
  },
  {
    id: 'ruth-sihombing',
    name: 'Ruth C. Sihombing',
    role: {
      id: 'Anggota',
      en: 'Member',
    },
    generation: '1.0',
    cohortLabel: 'Saurdot 1.0 • Angkatan XII',
    photos: buildGen1Paths('Ruth C. Sihombing', ['49.png', '50.png', '51.png']),
  },

  // ============ SAURDOT 2.0 (GEN 2) ============
  {
    id: 'gen2-rafael',
    name: 'Rafael Y. Panjaitan',
    role: {
      id: 'Ketua',
      en: 'Chairman',
    },
    generation: '2.0',
    cohortLabel: 'Saurdot 2.0',
    photos: resolveGen2Photos('Rafael Y. Panjaitan'),
  },
  {
    id: 'gen2-alvaro',
    name: 'Alvaro B. C. Munthe',
    role: { id: 'Anggota', en: 'Member' },
    generation: '2.0',
    cohortLabel: 'Saurdot 2.0',
    photos: resolveGen2Photos('Alvaro B. C. Munthe'),
  },
  {
    id: 'gen2-aurel',
    name: 'Aurel I. Manik',
    role: { id: 'Anggota', en: 'Member' },
    generation: '2.0',
    cohortLabel: 'Saurdot 2.0',
    photos: resolveGen2Photos('Aurel I. Manik'),
  },
  {
    id: 'gen2-bram',
    name: 'Bram A. Nababan',
    role: { id: 'Anggota', en: 'Member' },
    generation: '2.0',
    cohortLabel: 'Saurdot 2.0',
    photos: resolveGen2Photos('Bram A. Nababan'),
  },
  {
    id: 'gen2-johan',
    name: 'Johan R. Silalahi',
    role: { id: 'Anggota', en: 'Member' },
    generation: '2.0',
    cohortLabel: 'Saurdot 2.0',
    photos: resolveGen2Photos('Johan R. Silalahi'),
  },
  {
    id: 'gen2-krisjhon',
    name: 'Krisjhon M. Purba',
    role: { id: 'Anggota', en: 'Member' },
    generation: '2.0',
    cohortLabel: 'Saurdot 2.0',
    photos: resolveGen2Photos('Krisjhon M. Purba'),
  },
  {
    id: 'gen2-meta',
    name: 'Meta S. Sinaga',
    role: { id: 'Anggota', en: 'Member' },
    generation: '2.0',
    cohortLabel: 'Saurdot 2.0',
    photos: resolveGen2Photos('Meta S. Sinaga'),
  },
  {
    id: 'gen2-naomi',
    name: 'Naomi A. Sihombing',
    role: { id: 'Anggota', en: 'Member' },
    generation: '2.0',
    cohortLabel: 'Saurdot 2.0',
    photos: resolveGen2Photos('Naomi A. Sihombing'),
  },
  {
    id: 'gen2-tabitha',
    name: 'Tabitha K. F. Simangunsong',
    role: { id: 'Anggota', en: 'Member' },
    generation: '2.0',
    cohortLabel: 'Saurdot 2.0',
    photos: resolveGen2Photos('Tabitha K. F. Simangunsong'),
  },
];
