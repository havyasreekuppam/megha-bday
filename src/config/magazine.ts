export type MagazineSong = 'manasa' | 'pesamale';

export type MagazinePage = {
  src: string;
  width: number;
  height: number;
  alt: string;
  interaction?: 'reminder' | MagazineSong;
};

export const magazine = {
  cover: '/assets/magazine/cover.png',
  backCover: '/assets/magazine/back-cover.png',
  coverWidth: 1087,
  coverHeight: 1447,
  pages: [
    { src: '/assets/magazine/page-01.png', width: 1656, height: 1658, alt: 'Polaroid Memories. Five captioned snapshots in a black scrapbook.' },
    { src: '/assets/magazine/page-02.png', width: 1544, height: 2048, alt: 'A Little Reminder. Still the same kid at heart, just a few chapters wiser. ❤️', interaction: 'reminder' },
    { src: '/assets/magazine/page-03.png', width: 1536, height: 2048, alt: 'Manasa from Ye Maaya Chesave. A couple’s photograph framed with sunflowers and a music player.', interaction: 'manasa' },
    { src: '/assets/magazine/page-04.png', width: 1536, height: 2048, alt: 'Life in Frames. Chasing Goals, Exploring Places, Creating Memories.' },
    { src: '/assets/magazine/page-05.png', width: 1544, height: 2048, alt: 'Family & Memories. A colour family Polaroid between two black-and-white photographs.' },
    { src: '/assets/magazine/page-06.png', width: 1542, height: 2048, alt: 'Pesamale. A childhood and present-day photo collage with a golden song card.', interaction: 'pesamale' },
  ] satisfies MagazinePage[],
  songs: {
    manasa: { title: 'Manasa', src: '' },
    pesamale: { title: 'Pesamale', src: '' },
  } satisfies Record<MagazineSong, { title: string; src: string }>,
};
