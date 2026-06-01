// ----------------------------------------------------------------------
// Real Jupilit stories shown in the hero phone mockups. Titles and cover
// images are the same across languages; only the "age" prefix ("Usia" /
// "Age") is localized (see config.ts → hero.phone.agePrefix).
// Images are imported so Vite bundles & fingerprints them.
// ----------------------------------------------------------------------

import Sang from 'src/assets/jupilit-landing-page/Sang.jpg';
import Roda from 'src/assets/jupilit-landing-page/Roda.jpg';
import Ethan from 'src/assets/jupilit-landing-page/Ethan.jpg';
import Simpul from 'src/assets/jupilit-landing-page/Simpul.jpg';
import Aladdin from 'src/assets/jupilit-landing-page/Aladdin.jpg';
import Brownie from 'src/assets/jupilit-landing-page/Brownie.jpg';
import Thumbelina from 'src/assets/jupilit-landing-page/Thumbelina.jpg';

export type HeroStory = { title: string; img: string; age: string };

// Phone 1 (foreground mockup)
export const HERO_STORIES_1: HeroStory[] = [
  { title: 'Aladin dan Lampu Ajaib', img: Aladdin, age: '7-9' },
  { title: 'Sang Putri dan Ular Air', img: Sang, age: '10-12' },
  { title: 'Roda Api Ixion', img: Roda, age: '13-15' },
  { title: 'Thumbelina', img: Thumbelina, age: '7-9' },
];

// Phone 2 (background decorative mockup)
export const HERO_STORIES_2: HeroStory[] = [
  { title: 'Brownie di Sphinx', img: Brownie, age: '7-9' },
  { title: 'Simpul Ajaib', img: Simpul, age: '10-12' },
  { title: 'Ethan Frome', img: Ethan, age: '13-15' },
];
