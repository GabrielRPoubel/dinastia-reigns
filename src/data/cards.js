import {
  DYNASTY_CARDS,
  DYNASTY_TRANSITION_CARD,
} from './dynastyCards.js';

export const CHARACTERS = {
  chanceler: {
    id: 'chanceler',
    name: 'Primeiro-Ministro Li',
    role: 'Chanceler da Corte',
    hanzi: '相',
    accentColor: '#7c2d12',
    robeColor: '#8c2323',
    trimColor: '#c9973e',
    portraitType: 'chanceler',
    portraitImage: `${import.meta.env.BASE_URL}images/characters/chanceler.jpg`,
  },
  general: {
    id: 'general',
    name: 'General Zhao',
    role: 'Guardião do Norte',
    hanzi: '將',
    accentColor: '#3f3f46',
    robeColor: '#374151',
    trimColor: '#b91c1c',
    portraitType: 'general',
    portraitImage: `${import.meta.env.BASE_URL}images/characters/general.jpg`,
  },
  astrologo: {
    id: 'astrologo',
    name: 'Mestre Lin',
    role: 'Grande Astrólogo',
    hanzi: '星',
    accentColor: '#1e3a5f',
    robeColor: '#1e3a5f',
    trimColor: '#d4af37',
    portraitType: 'astrologo',
    portraitImage: `${import.meta.env.BASE_URL}images/characters/astrologo.jpg`,
  },
  mercador: {
    id: 'mercador',
    name: 'Mercador Chen',
    role: 'Rota da Seda',
    hanzi: '商',
    accentColor: '#92400e',
    robeColor: '#9a5b13',
    trimColor: '#fef3c7',
    portraitType: 'mercador',
    portraitImage: `${import.meta.env.BASE_URL}images/characters/mercador.jpg`,
  },
  campones: {
    id: 'campones',
    name: 'Anciã Mei',
    role: 'Voz dos Camponeses',
    hanzi: '農',
    accentColor: '#3f6212',
    robeColor: '#4d6b3c',
    trimColor: '#d6c7a1',
    portraitType: 'campones',
    portraitImage: `${import.meta.env.BASE_URL}images/characters/campones.jpg`,
  },
  eunuco: {
    id: 'eunuco',
    name: 'Lorde Wei',
    role: 'Chefe dos Eunucos',
    hanzi: '宦',
    accentColor: '#581c87',
    robeColor: '#4c1d45',
    trimColor: '#c9a227',
    portraitType: 'eunuco',
    portraitImage: `${import.meta.env.BASE_URL}images/characters/eunuco.jpg`,
  },
  imperatriz: {
    id: 'imperatriz',
    name: 'Consorte Zhen',
    role: 'Palácio Interior',
    hanzi: '后',
    accentColor: '#9f1239',
    robeColor: '#a31c2e',
    trimColor: '#eab308',
    portraitType: 'imperatriz',
    portraitImage: `${import.meta.env.BASE_URL}images/characters/imperatriz.jpg`,
  },
  emissario: {
    id: 'emissario',
    name: 'Batu das Estepes',
    role: 'Emissário do Norte',
    hanzi: '使',
    accentColor: '#44403c',
    robeColor: '#57534e',
    trimColor: '#d97706',
    portraitType: 'emissario',
    portraitImage: `${import.meta.env.BASE_URL}images/characters/emissario.jpg`,
  },
};

export const DYNASTY_COSTUMES = {
  han: {
    label: 'Quju & Shenyi',
    description: 'Túnicas cruzadas de seda em cinábrio e ocre com chapéu Jinxian',
    accent: '#b42823',
  },
  tang: {
    label: 'Yuanlingpao & Qixiong',
    description: 'Gola redonda em açafrão-dourado, futou de abas macias e xale pibo',
    accent: '#b87414',
  },
  song: {
    label: 'Beizi & Zhanjiao Futou',
    description: 'Sedas jade-celadon e ardósia com chapéu oficial de abas longas retas',
    accent: '#1e5e4f',
  },
  ming: {
    label: 'Buzifu & Wushamao',
    description: 'Manto azul Qinghua com quadrado bordado buzi e coroa de fênix',
    accent: '#1b3d6d',
  },
  qin: {
    label: 'Shenyi Negro & Terracota',
    description: 'Vestes austeras em preto e cinábrio com armadura lamelar de terracota',
    accent: '#9b331d',
  },
  yuan: {
    label: 'Zhisun & Boqta',
    description: 'Brocado dourado nasij em lápis-lazúli, pele e coroa imperial boqta',
    accent: '#2b4066',
  },
};

export function getCharacterPortraitUrl(characterId, dynastyId = 'han') {
  const base = `${import.meta.env.BASE_URL}images/characters`;
  if (!dynastyId || dynastyId === 'han') {
    return `${base}/${characterId}.jpg`;
  }
  return `${base}/${dynastyId}/${characterId}.jpg`;
}

export const CARDS = [
  ...DYNASTY_CARDS,
  DYNASTY_TRANSITION_CARD,
];
