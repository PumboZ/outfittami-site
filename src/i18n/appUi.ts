import type { ImageMetadata } from 'astro';
import type { Locale } from './content';
import brownLoafers from '../assets/hero/brown-loafers.webp';
import indigoJeans from '../assets/hero/indigo-jeans.webp';
import oatmealCardigan from '../assets/hero/oatmeal-cardigan.webp';
import rustSweater from '../assets/hero/rust-sweater.webp';
import sageSweatshirt from '../assets/hero/sage-sweatshirt.webp';
import stoneChinos from '../assets/hero/stone-chinos.webp';
import washedJeans from '../assets/hero/washed-jeans.webp';
import whiteSneakers from '../assets/hero/white-sneakers.webp';

export const photos = {
  oatmealCardigan,
  sageSweatshirt,
  rustSweater,
  indigoJeans,
  washedJeans,
  stoneChinos,
  whiteSneakers,
  brownLoafers,
} satisfies Record<string, ImageMetadata>;

const closetRows = [
  { count: 4, photos: [photos.oatmealCardigan, photos.sageSweatshirt, photos.rustSweater] },
  { count: 3, photos: [photos.indigoJeans, photos.washedJeans, photos.stoneChinos] },
  { count: 2, photos: [photos.whiteSneakers, photos.brownLoafers] },
];

const looks = [
  { large: photos.indigoJeans, top: photos.rustSweater, bottom: photos.whiteSneakers, items: 3, affinity: 82 },
  { large: photos.washedJeans, top: photos.sageSweatshirt, bottom: photos.brownLoafers, items: 3, affinity: 76 },
];

export const appUi = {
  en: {
    time: '11:23',
    battery: '87',
    upgrade: 'Upgrade to Pro',
    seeAll: 'See all',
    closet: {
      title: 'Closet',
      count: '9/200 items',
      tabs: ['All', 'Knitwear', 'Trousers', 'Shoes'],
      categories: ['Knitwear', 'Trousers', 'Shoes'],
      nav: 'Closet',
    },
    outfits: {
      title: 'Outfits',
      count: '1/5 outfits today',
      section: 'Today',
      looksCount: '4 looks',
      items: 'items',
      affinity: 'affinity',
      nav: 'Outfits',
    },
  },
  it: {
    time: '11:23',
    battery: '87',
    upgrade: 'Passa a Pro',
    seeAll: 'Vedi tutti',
    closet: {
      title: 'Guardaroba',
      count: '9/200 capi',
      tabs: ['Tutti', 'Maglioni', 'Pantaloni', 'Scarpe'],
      categories: ['Maglioni', 'Pantaloni', 'Scarpe'],
      nav: 'Guardaroba',
    },
    outfits: {
      title: 'Outfit',
      count: '1/5 outfit oggi',
      section: 'Oggi',
      looksCount: '4 look',
      items: 'capi',
      affinity: 'Affinità',
      nav: 'Outfit',
    },
  },
} as const satisfies Record<Locale, unknown>;

export const closetRowsFor = (locale: Locale) =>
  appUi[locale].closet.categories.map((name, i) => ({ name, ...closetRows[i] }));

export const looksFor = (locale: Locale) => looks;
