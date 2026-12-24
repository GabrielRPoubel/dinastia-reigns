import { useId, useMemo } from 'react';

const CAPITAL_CONFIGS = {
  han: {
    id: 'han',
    name: "Chang'an",
    hanzi: '長安',
    palette: {
      paperTop: '#f4ecd9',
      paperBot: '#e3d3b4',
      field: '#d7cfa8',
      water: '#7d9aa6',
      waterDeep: '#567582',
      wall: '#6e5c4a',
      wallLight: '#9e886f',
      roof: '#b42823',
      roofAlt: '#8f6938',
      roofSoft: '#b69c79',
      road: '#ebe0c9',
      accent: '#b42823',
      gold: '#c2923d',
      tree: '#667a52',
      treeDark: '#4a5a3c',
      ink: '#2d231b',
    },
    riverPath: 'M -8 34 Q 48 22, 108 32 T 228 24',
    riverWidth: 16,
    riverAlt: null,
    secondaryLake: 'M 42 74 Q 58 64, 72 78 Q 62 94, 44 86 Z',
    innerWall: { x: 64, y: 120, w: 46, h: 42 },
    outerWallPath: 'M 44 62 L 154 58 L 178 72 L 176 176 L 40 176 L 38 92 Z',
    palaceMain: { x: 70, y: 126, w: 34, h: 30 },
    palaceSub: { x: 120, y: 128, w: 36, h: 28 },
    avenueX: 112,
    bridgeCoords: [
      { x: 112, y: 31, angle: 0 },
      { x: 62, y: 28, angle: -4 },
    ],
    markets: [
      { x: 54, y: 74, w: 28, h: 24 },
      { x: 136, y: 74, w: 28, h: 24 },
    ],
    pagodas: [
      { x: 152, y: 112 },
      { x: 56, y: 112 },
    ],
    wards: [
      { x: 86, y: 68, w: 20, h: 16 },
      { x: 86, y: 90, w: 20, h: 16 },
      { x: 116, y: 68, w: 16, h: 16 },
      { x: 116, y: 90, w: 16, h: 16 },
      { x: 52, y: 102, w: 26, h: 12 },
      { x: 138, y: 102, w: 26, h: 12 },
      { x: 48, y: 160, w: 24, h: 10 },
      { x: 140, y: 160, w: 24, h: 10 },
    ],
    suburbs: [
      { x: 16, y: 98, w: 16, h: 12 },
      { x: 184, y: 98, w: 16, h: 12 },
      { x: 86, y: 184, w: 18, h: 12 },
      { x: 120, y: 184, w: 18, h: 12 },
      { x: 18, y: 138, w: 16, h: 14 },
      { x: 184, y: 138, w: 16, h: 14 },
    ],
    trees: [
      [24, 58], [32, 168], [186, 56], [194, 174], [24, 184], [166, 192],
      [76, 48], [142, 46], [196, 120], [16, 120],
    ],
    floodZone: 'M -4 26 Q 60 18, 120 34 T 224 24 L 224 68 Q 160 66, 110 74 T -4 62 Z',
    wallCrestY: 16,
  },
  tang: {
    id: 'tang',
    name: "Chang'an",
    hanzi: '長安',
    palette: {
      paperTop: '#f8eed9',
      paperBot: '#e8d4ad',
      field: '#dccda0',
      water: '#759ba3',
      waterDeep: '#4d737c',
      wall: '#755c3c',
      wallLight: '#a98a5e',
      roof: '#b87414',
      roofAlt: '#a62626',
      roofSoft: '#c2a06c',
      road: '#f2e5cb',
      accent: '#b87414',
      gold: '#d49a2a',
      tree: '#6c804c',
      treeDark: '#4f5e36',
      ink: '#302213',
    },
    riverPath: 'M -8 24 Q 68 18, 118 24 T 228 22',
    riverWidth: 11,
    riverAlt: null,
    secondaryLake: 'M 148 148 Q 164 140, 174 154 Q 168 172, 150 166 Q 140 158, 148 148 Z',
    innerWall: { x: 82, y: 42, w: 56, h: 40 },
    outerWallPath: 'M 36 44 L 184 44 L 184 180 L 36 180 Z',
    palaceMain: { x: 90, y: 48, w: 40, h: 28 },
    palaceSub: { x: 94, y: 84, w: 32, h: 16 },
    avenueX: 110,
    bridgeCoords: [
      { x: 110, y: 23, angle: 0 },
      { x: 158, y: 158, angle: 12 },
    ],
    markets: [
      { x: 46, y: 108, w: 28, h: 24 },
      { x: 146, y: 108, w: 28, h: 24 },
    ],
    pagodas: [
      { x: 132, y: 154 },
      { x: 64, y: 154 },
      { x: 160, y: 66 },
    ],
    wards: [
      { x: 44, y: 54, w: 24, h: 18 },
      { x: 44, y: 78, w: 24, h: 18 },
      { x: 152, y: 54, w: 24, h: 18 },
      { x: 152, y: 78, w: 24, h: 18 },
      { x: 80, y: 108, w: 20, h: 18 },
      { x: 120, y: 108, w: 20, h: 18 },
      { x: 80, y: 132, w: 20, h: 18 },
      { x: 120, y: 132, w: 20, h: 18 },
      { x: 44, y: 138, w: 26, h: 16 },
      { x: 44, y: 158, w: 26, h: 14 },
      { x: 80, y: 156, w: 20, h: 16 },
      { x: 120, y: 156, w: 20, h: 16 },
    ],
    suburbs: [
      { x: 14, y: 92, w: 16, h: 16 },
      { x: 190, y: 92, w: 16, h: 16 },
      { x: 84, y: 188, w: 20, h: 12 },
      { x: 116, y: 188, w: 20, h: 12 },
      { x: 14, y: 142, w: 16, h: 14 },
      { x: 190, y: 142, w: 16, h: 14 },
    ],
    trees: [
      [18, 52], [202, 52], [18, 178], [202, 178], [166, 144], [142, 166],
      [62, 34], [156, 34], [178, 194], [42, 194],
    ],
    floodZone: 'M -4 14 L 224 14 L 224 54 Q 160 48, 110 56 T -4 50 Z',
    wallCrestY: 12,
  },
  song: {
    id: 'song',
    name: 'Bianjing',
    hanzi: '汴京',
    palette: {
      paperTop: '#eef4ef',
      paperBot: '#d3e0d7',
      field: '#c6d6c8',
      water: '#5d8e8c',
      waterDeep: '#386866',
      wall: '#4d5f59',
      wallLight: '#7c8f87',
      roof: '#1e5e4f',
      roofAlt: '#2c4a42',
      roofSoft: '#7f9c92',
      road: '#e4ede6',
      accent: '#1e5e4f',
      gold: '#b59a56',
      tree: '#4c755e',
      treeDark: '#355442',
      ink: '#1a2923',
    },
    riverPath: 'M -8 182 Q 58 148, 110 116 T 228 46',
    riverWidth: 15,
    riverAlt: 'M -8 30 Q 82 22, 148 34 T 228 28',
    secondaryLake: 'M 142 150 Q 158 144, 166 158 Q 154 170, 140 162 Z',
    innerWall: { x: 86, y: 74, w: 48, h: 42 },
    outerWallPath: 'M 42 50 L 178 48 L 182 174 L 38 176 Z',
    palaceMain: { x: 94, y: 80, w: 32, h: 28 },
    palaceSub: { x: 96, y: 54, w: 28, h: 16 },
    avenueX: 110,
    bridgeCoords: [
      { x: 110, y: 116, angle: -28 },
      { x: 156, y: 88, angle: -30 },
      { x: 64, y: 144, angle: -28 },
    ],
    markets: [
      { x: 52, y: 66, w: 26, h: 22 },
      { x: 138, y: 118, w: 28, h: 22 },
    ],
    pagodas: [
      { x: 156, y: 58 },
      { x: 60, y: 154 },
    ],
    wards: [
      { x: 50, y: 94, w: 24, h: 18 },
      { x: 50, y: 118, w: 22, h: 16 },
      { x: 146, y: 64, w: 22, h: 18 },
      { x: 146, y: 96, w: 24, h: 16 },
      { x: 82, y: 132, w: 20, h: 16 },
      { x: 116, y: 138, w: 20, h: 16 },
      { x: 84, y: 154, w: 20, h: 14 },
      { x: 116, y: 158, w: 20, h: 12 },
    ],
    suburbs: [
      { x: 16, y: 86, w: 16, h: 14 },
      { x: 188, y: 112, w: 16, h: 14 },
      { x: 188, y: 144, w: 16, h: 14 },
      { x: 14, y: 124, w: 16, h: 14 },
      { x: 96, y: 186, w: 24, h: 12 },
    ],
    trees: [
      [20, 56], [198, 76], [200, 178], [26, 188], [134, 168],
      [78, 40], [138, 40], [32, 166],
    ],
    floodZone: 'M -8 158 Q 62 126, 114 96 T 228 28 L 228 74 Q 160 112, 112 142 T -8 206 Z',
    wallCrestY: 14,
  },
  ming: {
    id: 'ming',
    name: 'Pequim',
    hanzi: '北京',
    palette: {
      paperTop: '#f1f4f9',
      paperBot: '#d7dfec',
      field: '#cdd5de',
      water: '#6283a8',
      waterDeep: '#3c5d82',
      wall: '#4b5563',
      wallLight: '#7b8798',
      roof: '#1b3d6d',
      roofAlt: '#a62228',
      roofSoft: '#7b8fa8',
      road: '#e9edf3',
      accent: '#1b3d6d',
      gold: '#c79733',
      tree: '#54735e',
      treeDark: '#3b5243',
      ink: '#172336',
    },
    riverPath: 'M -8 18 Q 52 24, 96 20 T 228 22',
    riverWidth: 9,
    riverAlt: null,
    secondaryLake: 'M 72 68 Q 80 78, 76 106 Q 68 112, 66 96 Q 66 76, 72 68 Z',
    innerWall: { x: 84, y: 68, w: 52, h: 52 },
    outerWallPath: 'M 48 40 L 172 40 L 172 134 L 188 134 L 188 186 L 32 186 L 32 134 L 48 134 Z',
    palaceMain: { x: 92, y: 76, w: 36, h: 36 },
    palaceSub: { x: 98, y: 52, w: 24, h: 12 },
    avenueX: 110,
    bridgeCoords: [
      { x: 110, y: 124, angle: 0 },
      { x: 110, y: 21, angle: 0 },
    ],
    markets: [
      { x: 54, y: 146, w: 24, h: 18 },
      { x: 142, y: 146, w: 24, h: 18 },
    ],
    pagodas: [
      { x: 152, y: 64 },
      { x: 58, y: 108 },
    ],
    hasTempleOfHeaven: true,
    hasMoat: true,
    wards: [
      { x: 54, y: 48, w: 22, h: 16 },
      { x: 144, y: 48, w: 22, h: 16 },
      { x: 144, y: 74, w: 20, h: 18 },
      { x: 144, y: 98, w: 20, h: 20 },
      { x: 54, y: 74, w: 12, h: 24 },
      { x: 54, y: 104, w: 14, h: 20 },
      { x: 84, y: 142, w: 18, h: 16 },
      { x: 118, y: 142, w: 18, h: 16 },
      { x: 40, y: 166, w: 24, h: 14 },
      { x: 156, y: 166, w: 24, h: 14 },
    ],
    suburbs: [
      { x: 18, y: 64, w: 16, h: 16 },
      { x: 186, y: 64, w: 16, h: 16 },
      { x: 14, y: 106, w: 16, h: 16 },
      { x: 190, y: 106, w: 16, h: 16 },
      { x: 90, y: 194, w: 16, h: 10 },
      { x: 114, y: 194, w: 16, h: 10 },
    ],
    trees: [
      [22, 42], [198, 42], [16, 166], [202, 166], [128, 168], [92, 168],
      [82, 54], [136, 54], [24, 194], [196, 194],
    ],
    floodZone: 'M -4 10 L 224 10 L 224 44 Q 150 38, 110 46 T -4 40 Z',
    wallCrestY: 10,
  },
  qin: {
    id: 'qin',
    name: 'Xianyang',
    hanzi: '咸陽',
    palette: {
      paperTop: '#ebe4d6',
      paperBot: '#d3c7b0',
      field: '#c8bea1',
      water: '#6f858a',
      waterDeep: '#4b6064',
      wall: '#4a4035',
      wallLight: '#7a6c5a',
      roof: '#9b331d',
      roofAlt: '#3b3228',
      roofSoft: '#8b7e6b',
      road: '#ded5c3',
      accent: '#9b331d',
      gold: '#a87d3a',
      tree: '#5a6342',
      treeDark: '#41472f',
      ink: '#241e17',
    },
    riverPath: 'M -8 186 Q 66 174, 122 184 T 228 176',
    riverWidth: 18,
    riverAlt: null,
    secondaryLake: null,
    innerWall: { x: 80, y: 72, w: 60, h: 52 },
    outerWallPath: 'M 42 46 L 178 46 L 178 158 L 42 158 Z',
    palaceMain: { x: 88, y: 80, w: 44, h: 36 },
    palaceSub: { x: 74, y: 132, w: 72, h: 18 },
    avenueX: 110,
    hasBastions: true,
    bridgeCoords: [
      { x: 110, y: 180, angle: 0 },
      { x: 64, y: 178, angle: -4 },
    ],
    markets: [
      { x: 48, y: 54, w: 26, h: 20 },
      { x: 146, y: 54, w: 26, h: 20 },
    ],
    pagodas: [
      { x: 54, y: 136 },
      { x: 162, y: 136 },
    ],
    wards: [
      { x: 48, y: 82, w: 24, h: 18 },
      { x: 148, y: 82, w: 24, h: 18 },
      { x: 48, y: 106, w: 24, h: 18 },
      { x: 148, y: 106, w: 24, h: 18 },
      { x: 80, y: 52, w: 22, h: 14 },
      { x: 118, y: 52, w: 22, h: 14 },
    ],
    suburbs: [
      { x: 14, y: 74, w: 18, h: 14 },
      { x: 188, y: 74, w: 18, h: 14 },
      { x: 14, y: 120, w: 18, h: 14 },
      { x: 188, y: 120, w: 18, h: 14 },
      { x: 86, y: 24, w: 18, h: 12 },
      { x: 118, y: 24, w: 18, h: 12 },
    ],
    trees: [
      [18, 42], [202, 42], [18, 158], [202, 158], [46, 28], [174, 28],
      [26, 204], [194, 204],
    ],
    floodZone: 'M -4 156 Q 66 146, 122 158 T 224 148 L 224 206 L -4 206 Z',
    wallCrestY: 14,
  },
  yuan: {
    id: 'yuan',
    name: 'Dadu',
    hanzi: '大都',
    palette: {
      paperTop: '#edf0f5',
      paperBot: '#d3dae6',
      field: '#c8d0ca',
      water: '#5b7e9f',
      waterDeep: '#385775',
      wall: '#3f4a5c',
      wallLight: '#6c7a91',
      roof: '#2b4066',
      roofAlt: '#a46128',
      roofSoft: '#7f8ea3',
      road: '#e5e9f0',
      accent: '#2b4066',
      gold: '#c2833a',
      tree: '#527057',
      treeDark: '#39523d',
      ink: '#1a2333',
    },
    riverPath: 'M -8 26 Q 48 34, 98 22 T 228 30',
    riverWidth: 10,
    riverAlt: null,
    secondaryLake: 'M 72 78 Q 92 70, 96 98 Q 94 128, 76 132 Q 62 118, 72 78 Z',
    innerWall: { x: 96, y: 80, w: 46, h: 48 },
    outerWallPath: 'M 38 44 L 182 44 L 182 178 L 38 178 Z',
    palaceMain: { x: 104, y: 88, w: 30, h: 32 },
    palaceSub: { x: 76, y: 94, w: 14, h: 16 },
    avenueX: 118,
    hasYurts: true,
    bridgeCoords: [
      { x: 94, y: 102, angle: 0 },
      { x: 118, y: 26, angle: 0 },
    ],
    markets: [
      { x: 46, y: 54, w: 28, h: 20 },
      { x: 148, y: 114, w: 26, h: 22 },
    ],
    pagodas: [
      { x: 158, y: 62 },
      { x: 56, y: 146 },
    ],
    wards: [
      { x: 148, y: 52, w: 24, h: 18 },
      { x: 148, y: 78, w: 24, h: 22 },
      { x: 46, y: 84, w: 18, h: 20 },
      { x: 46, y: 112, w: 18, h: 22 },
      { x: 76, y: 144, w: 24, h: 18 },
      { x: 110, y: 144, w: 24, h: 18 },
      { x: 144, y: 144, w: 28, h: 18 },
      { x: 104, y: 52, w: 28, h: 18 },
    ],
    suburbs: [
      { x: 14, y: 66, w: 14, h: 14 },
      { x: 192, y: 66, w: 14, h: 14 },
      { x: 192, y: 140, w: 14, h: 14 },
      { x: 14, y: 140, w: 14, h: 14 },
    ],
    trees: [
      [20, 42], [200, 42], [20, 184], [200, 184], [64, 166], [136, 168],
      [84, 58], [138, 38],
    ],
    floodZone: 'M -4 16 Q 48 24, 102 12 T 224 20 L 224 52 Q 150 48, 100 56 T -4 48 Z',
    wallCrestY: 12,
  },
};

const GROWTH_STAGES = [
  { tier: 0, minYear: 1, label: 'Vila', fullLabel: 'Vila Imperial' },
  { tier: 1, minYear: 11, label: 'Cidadela', fullLabel: 'Cidadela' },
  { tier: 2, minYear: 36, label: 'Murada', fullLabel: 'Cidade Murada' },
  { tier: 3, minYear: 81, label: 'Metrópole', fullLabel: 'Metrópole' },
  { tier: 4, minYear: 161, label: 'Grande Cap.', fullLabel: 'Grande Capital' },
  { tier: 5, minYear: 281, label: 'Celestial', fullLabel: 'Capital Celestial' },
];

function getGrowthStage(dynastyYear) {
  const year = Number.isFinite(dynastyYear) ? Math.max(1, dynastyYear) : 1;
  let current = GROWTH_STAGES[0];
  for (const stage of GROWTH_STAGES) {
    if (year >= stage.minYear) {
      current = stage;
    }
  }
  return current;
}

function detectMapConditions({ flags = [], activeCrises = [], currentCard = null }) {
  const conditions = {
    war: false,
    coup: false,
    famine: false,
    plague: false,
    flood: false,
    fire: false,
    omen: false,
    prosperity: false,
    poverty: false,
  };

  for (const crisis of Array.isArray(activeCrises) ? activeCrises : []) {
    const key = crisis?.key;
    if (key === 'povo_low') conditions.famine = true;
    else if (key === 'exercito_low') conditions.war = true;
    else if (key === 'exercito_high') {
      conditions.war = true;
      conditions.coup = true;
    } else if (key === 'ceu_low') conditions.omen = true;
    else if (key === 'tesouro_low') conditions.poverty = true;
    else if (key === 'tesouro_high' || key === 'povo_high' || key === 'ceu_high') {
      conditions.prosperity = true;
    }
  }

  const flagSet = new Set(Array.isArray(flags) ? flags : []);
  if (flagSet.has('fome_ativa')) conditions.famine = true;
  if (flagSet.has('guerra_norte') || flagSet.has('seita_ativa')) conditions.war = true;

  if (currentCard && typeof currentCard === 'object') {
    const text = `${currentCard.eventTitle || ''} ${currentCard.prompt || currentCard.text || ''}`.toLowerCase();
    if (/guerra|batalha|invas[aã]o|cerco|rebeli[aã]o|levante|golpe|saque|horda|b[aá]rbar|n[oô]made|tropa|fronteira/.test(text)) {
      conditions.war = true;
    }
    if (/golpe|motim|tra[ií]dor|usurpa/.test(text)) {
      conditions.coup = true;
    }
    if (/fome|seca|estiagem|gafanhoto|escassez|mis[eé]ria|colheita perd/.test(text)) {
      conditions.famine = true;
    }
    if (/peste|praga|epidemia|febre|cont[aá]gio/.test(text)) {
      conditions.plague = true;
    }
    if (/enchente|inunda|transbord|dil[uú]vio|tempestade|tuf[aã]o|cheia/.test(text)) {
      conditions.flood = true;
    }
    if (/inc[eê]ndio|chamas|fogo|cinzas|queima/.test(text)) {
      conditions.fire = true;
    }
    if (/festival|celebra|banquete|lanterna|caravana|com[eé]rcio|colheita fart|casamento/.test(text)) {
      conditions.prosperity = true;
    }
  }

  return conditions;
}

function getPrimaryBadge(conditions) {
  if (conditions.coup) return { hanzi: '變', label: 'Golpe', tone: 'danger' };
  if (conditions.war) return { hanzi: '戰', label: 'Guerra', tone: 'danger' };
  if (conditions.fire) return { hanzi: '火', label: 'Fogo', tone: 'fire' };
  if (conditions.flood) return { hanzi: '洪', label: 'Cheia', tone: 'flood' };
  if (conditions.plague) return { hanzi: '疫', label: 'Praga', tone: 'plague' };
  if (conditions.famine) return { hanzi: '饑', label: 'Fome', tone: 'famine' };
  if (conditions.omen) return { hanzi: '陰', label: 'Presságio', tone: 'omen' };
  if (conditions.poverty) return { hanzi: '貧', label: 'Penúria', tone: 'famine' };
  if (conditions.prosperity) return { hanzi: '燈', label: 'Festival', tone: 'gold' };
  return null;
}

function renderCourtyardBlock({ x, y, w, h, fill, roofFill, stroke, key }) {
  return (
    <g key={key}>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx="1"
        fill={fill}
        stroke={stroke}
        strokeWidth="0.6"
        opacity="0.92"
      />
      <rect x={x + 1.5} y={y + 1.5} width={Math.max(2, w - 3)} height={3} fill={roofFill} opacity="0.92" />
      {h > 12 && (
        <rect
          x={x + 1.5}
          y={y + h - 4.5}
          width={Math.max(2, w - 3)}
          height={3}
          fill={roofFill}
          opacity="0.82"
        />
      )}
    </g>
  );
}

function renderPagoda(x, y, fill, gold, stroke, key) {
  return (
    <g key={key} transform={`translate(${x}, ${y})`}>
      <rect x="-5" y="-5" width="10" height="10" fill={fill} stroke={stroke} strokeWidth="0.7" />
      <rect x="-3.2" y="-3.2" width="6.4" height="6.4" fill="#fcf6e8" opacity="0.3" />
      <circle cx="0" cy="0" r="2" fill={gold} stroke={stroke} strokeWidth="0.5" />
    </g>
  );
}

function renderTree(x, y, palette, isBare, key) {
  if (isBare) {
    return (
      <g key={key} stroke={palette.ink} strokeWidth="0.7" opacity="0.55">
        <line x1={x} y1={y + 3} x2={x} y2={y - 2} />
        <line x1={x} y1={y} x2={x - 2.4} y2={y - 2.5} />
        <line x1={x} y1={y + 0.5} x2={x + 2.2} y2={y - 2} />
      </g>
    );
  }
  return (
    <g key={key}>
      <circle cx={x + 0.8} cy={y + 0.8} r="3.6" fill={palette.treeDark} opacity="0.36" />
      <circle cx={x} cy={y} r="3.4" fill={palette.tree} opacity="0.88" />
      <circle cx={x - 0.9} cy={y - 0.9} r="1.4" fill={palette.paperTop} opacity="0.24" />
    </g>
  );
}

function renderSmokePlume(x, y, key, dark = true) {
  return (
    <g key={key} className="map-smoke-plume" transform={`translate(${x}, ${y})`}>
      <circle cx="0" cy="0" r="3.8" fill={dark ? '#2b241f' : '#574e47'} opacity="0.52" />
      <circle cx="3" cy="-5" r="4.8" fill={dark ? '#3d342d' : '#6f655c'} opacity="0.4" />
      <circle cx="-1" cy="-10" r="5.6" fill={dark ? '#4d443c' : '#857b72'} opacity="0.26" />
    </g>
  );
}

export function CapitalMap({
  dynastyId = 'han',
  dynastyYear = 1,
  stats = {},
  flags = [],
  activeCrises = [],
  currentCard = null,
  compact = false,
}) {
  const uid = useId().replace(/:/g, '');
  const config = CAPITAL_CONFIGS[dynastyId] || CAPITAL_CONFIGS.han;
  const stage = getGrowthStage(dynastyYear);

  const flagSet = useMemo(() => new Set(Array.isArray(flags) ? flags : []), [flags]);

  const conditions = useMemo(
    () => detectMapConditions({ flags, activeCrises, currentCard }),
    [flags, activeCrises, currentCard]
  );

  const hasAnyDisaster =
    conditions.war ||
    conditions.coup ||
    conditions.famine ||
    conditions.plague ||
    conditions.flood ||
    conditions.fire ||
    conditions.omen;

  const badge = getPrimaryBadge(conditions);
  const { palette } = config;
  const tier = stage.tier;

  // Slightly enrich roof density when treasury/people are thriving
  const avgStat =
    ((stats?.ceu ?? 50) + (stats?.povo ?? 50) + (stats?.exercito ?? 50) + (stats?.tesouro ?? 50)) / 4;
  const showFestiveLanterns = (conditions.prosperity || avgStat >= 68) && !hasAnyDisaster;

  const effectiveRiverWidth = conditions.famine
    ? Math.max(4, config.riverWidth * 0.55)
    : conditions.flood
      ? config.riverWidth * 1.45
      : config.riverWidth;

  const waterFill = conditions.famine ? '#a3ab9a' : conditions.flood ? '#456a82' : palette.water;
  const blockFill = conditions.poverty ? '#cbc2b2' : palette.road;
  const roofColor = conditions.poverty ? palette.roofSoft : palette.roof;

  const rootClass = [
    'capital-map-block',
    compact ? 'capital-map-block--mobile' : '',
    hasAnyDisaster ? 'has-disaster' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const ariaLabel = badge
    ? `Mapa aéreo da capital ${config.name}, estágio ${stage.fullLabel}, condição: ${badge.label}`
    : `Mapa aéreo da capital ${config.name}, estágio ${stage.fullLabel}`;

  return (
    <figure className={rootClass} aria-label={ariaLabel}>
      <div className="capital-map-header">
        <span className="capital-map-title">
          {config.name}
          <span className="capital-map-hanzi" aria-hidden="true">
            {config.hanzi}
          </span>
        </span>
        <span className="capital-map-stage">{stage.label}</span>
      </div>

      <div className="capital-map-frame">
        <svg
          className="capital-map-svg"
          viewBox="0 0 220 220"
          role="img"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={`map-paper-${uid}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={palette.paperTop} />
              <stop offset="100%" stopColor={palette.paperBot} />
            </linearGradient>
            <pattern
              id={`map-grid-${uid}`}
              width="20"
              height="20"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 20 0 L 0 0 0 20"
                fill="none"
                stroke={palette.ink}
                strokeWidth="0.35"
                opacity="0.08"
              />
            </pattern>
            <clipPath id={`map-clip-${uid}`}>
              <rect x="0" y="0" width="220" height="220" />
            </clipPath>
          </defs>

          <g clipPath={`url(#map-clip-${uid})`}>
            {/* Base Parchment & Subtle Survey Grid */}
            <rect x="0" y="0" width="220" height="220" fill={`url(#map-paper-${uid})`} />
            <rect x="0" y="0" width="220" height="220" fill={`url(#map-grid-${uid})`} />

            {/* Background Rolling Sumi-e Hills */}
            <path
              d="M -6 14 Q 24 0, 56 12 Q 82 2, 108 12"
              fill="none"
              stroke={palette.wallLight}
              strokeWidth="1.2"
              opacity="0.32"
            />
            <path
              d="M 148 16 Q 178 4, 212 14"
              fill="none"
              stroke={palette.wallLight}
              strokeWidth="1.2"
              opacity="0.32"
            />
            <path
              d="M -6 196 Q 28 184, 58 202"
              fill="none"
              stroke={palette.wallLight}
              strokeWidth="1.1"
              opacity="0.26"
            />
            <path
              d="M 164 202 Q 192 186, 224 200"
              fill="none"
              stroke={palette.wallLight}
              strokeWidth="1.1"
              opacity="0.26"
            />

            {/* Arid Famine Wash */}
            {conditions.famine && (
              <rect
                x="0"
                y="0"
                width="220"
                height="220"
                fill="#b88d44"
                opacity="0.22"
              />
            )}

            {/* Rural Field Patches (Outer Ring) */}
            <g opacity={conditions.famine ? 0.35 : 0.55}>
              <rect x="8" y="42" width="22" height="14" rx="1" fill={palette.field} stroke={palette.ink} strokeWidth="0.3" />
              <rect x="190" y="40" width="22" height="14" rx="1" fill={palette.field} stroke={palette.ink} strokeWidth="0.3" />
              <rect x="10" y="160" width="20" height="16" rx="1" fill={palette.field} stroke={palette.ink} strokeWidth="0.3" />
              <rect x="190" y="160" width="20" height="16" rx="1" fill={palette.field} stroke={palette.ink} strokeWidth="0.3" />
            </g>

            {/* Primary River / Canal */}
            <path
              d={config.riverPath}
              fill="none"
              stroke={palette.waterDeep}
              strokeWidth={effectiveRiverWidth + 2}
              strokeLinecap="round"
              opacity="0.55"
            />
            <path
              d={config.riverPath}
              fill="none"
              stroke={waterFill}
              strokeWidth={effectiveRiverWidth}
              strokeLinecap="round"
            />
            {config.riverAlt && (
              <path
                d={config.riverAlt}
                fill="none"
                stroke={waterFill}
                strokeWidth={conditions.famine ? 5 : 8}
                strokeLinecap="round"
                opacity="0.82"
              />
            )}

            {/* Reinforced River Dikes Landmark */}
            {flagSet.has('diques_reforcados') && (
              <path
                d={config.riverPath}
                fill="none"
                stroke={palette.wall}
                strokeWidth={effectiveRiverWidth + 5.5}
                strokeDasharray="6 3"
                opacity="0.58"
              />
            )}

            {/* Flood Overflow Wash */}
            {conditions.flood && (
              <path
                d={config.floodZone}
                fill={palette.waterDeep}
                opacity="0.38"
                className="map-flood-wash"
              />
            )}

            {/* Secondary Lake / Imperial Pond */}
            {config.secondaryLake && tier >= 1 && (
              <path
                d={config.secondaryLake}
                fill={waterFill}
                stroke={palette.waterDeep}
                strokeWidth="0.9"
                opacity="0.85"
              />
            )}

            {/* Base Dirt Roads (Always visible from Year 1) */}
            <line
              x1={config.avenueX}
              y1="14"
              x2={config.avenueX}
              y2="206"
              stroke={palette.road}
              strokeWidth={tier >= 2 ? 7 : 4.5}
              opacity="0.9"
            />
            <line
              x1="14"
              y1="112"
              x2="206"
              y2="112"
              stroke={palette.road}
              strokeWidth={tier >= 2 ? 5.2 : 3.2}
              opacity="0.78"
            />

            {/* Silk Road Caravan Route Flag */}
            {flagSet.has('rota_aberta') && (
              <path
                d="M 2 112 Q 20 106, 38 112"
                fill="none"
                stroke={palette.gold}
                strokeWidth="2.1"
                strokeDasharray="3 2.5"
              />
            )}

            {/* TIER 0 — Imperial Village Core (Years 1–10) */}
            <g className="capital-layer capital-layer--reveal">
              <rect
                x={config.innerWall.x}
                y={config.innerWall.y}
                width={config.innerWall.w}
                height={config.innerWall.h}
                fill={palette.paperTop}
                stroke={palette.wallLight}
                strokeWidth={tier === 0 ? 1.5 : 2.2}
                strokeDasharray={tier === 0 ? '4 2' : 'none'}
              />
              {renderCourtyardBlock({
                ...config.palaceMain,
                fill: '#f7efd9',
                roofFill: flagSet.has('cidade_proibida') ? palette.gold : roofColor,
                stroke: palette.ink,
                key: 'palace-main',
              })}
              {/* Inner courtyard dot */}
              <rect
                x={config.palaceMain.x + config.palaceMain.w * 0.36}
                y={config.palaceMain.y + config.palaceMain.h * 0.36}
                width={config.palaceMain.w * 0.28}
                height={config.palaceMain.h * 0.28}
                fill={palette.accent}
                opacity="0.88"
              />
            </g>

            {/* TIER 1 — Citadel, Stone Inner Wall & First Bridge (Years 11–35) */}
            {tier >= 1 && (
              <g className="capital-layer capital-layer--reveal">
                {/* Ming Forbidden City Moat */}
                {config.hasMoat && (
                  <rect
                    x={config.innerWall.x - 4}
                    y={config.innerWall.y - 4}
                    width={config.innerWall.w + 8}
                    height={config.innerWall.h + 8}
                    fill="none"
                    stroke={waterFill}
                    strokeWidth="2.8"
                  />
                )}
                <rect
                  x={config.innerWall.x}
                  y={config.innerWall.y}
                  width={config.innerWall.w}
                  height={config.innerWall.h}
                  fill="none"
                  stroke={palette.wall}
                  strokeWidth="2.6"
                />
                {/* Inner corner watchtowers */}
                {[
                  [config.innerWall.x, config.innerWall.y],
                  [config.innerWall.x + config.innerWall.w, config.innerWall.y],
                  [config.innerWall.x, config.innerWall.y + config.innerWall.h],
                  [config.innerWall.x + config.innerWall.w, config.innerWall.y + config.innerWall.h],
                ].map(([cx, cy], idx) => (
                  <rect
                    key={`it-${idx}`}
                    x={cx - 2.4}
                    y={cy - 2.4}
                    width="4.8"
                    height="4.8"
                    fill={palette.wall}
                    stroke={palette.paperTop}
                    strokeWidth="0.5"
                  />
                ))}
                {/* Primary Bridge */}
                {config.bridgeCoords[0] && (
                  <g
                    transform={`translate(${config.bridgeCoords[0].x}, ${config.bridgeCoords[0].y}) rotate(${config.bridgeCoords[0].angle})`}
                  >
                    <rect x="-6" y="-8" width="12" height="16" fill={palette.wallLight} stroke={palette.ink} strokeWidth="0.7" />
                    <line x1="-2" y1="-8" x2="-2" y2="8" stroke={palette.paperTop} strokeWidth="0.6" />
                    <line x1="2" y1="-8" x2="2" y2="8" stroke={palette.paperTop} strokeWidth="0.6" />
                  </g>
                )}
                {/* First Residential Blocks */}
                {config.wards.slice(0, 4).map((ward, idx) =>
                  renderCourtyardBlock({
                    ...ward,
                    fill: blockFill,
                    roofFill: palette.roofSoft,
                    stroke: palette.ink,
                    key: `w1-${idx}`,
                  })
                )}
              </g>
            )}

            {/* TIER 2 — Walled City, Markets & First Pagoda (Years 36–80) */}
            {tier >= 2 && (
              <g className="capital-layer capital-layer--reveal">
                <path
                  d={config.outerWallPath}
                  fill="none"
                  stroke={palette.wallLight}
                  strokeWidth="2.4"
                  strokeDasharray={tier === 2 ? '8 3' : 'none'}
                />
                {config.markets.map((m, idx) => (
                  <g key={`mkt-${idx}`}>
                    <rect
                      x={m.x}
                      y={m.y}
                      width={m.w}
                      height={m.h}
                      fill={palette.paperTop}
                      stroke={palette.accent}
                      strokeWidth="0.9"
                    />
                    <rect x={m.x + 2} y={m.y + 2} width={m.w - 4} height="3.2" fill={palette.roofAlt} opacity="0.82" />
                    <rect x={m.x + 2} y={m.y + m.h - 5.2} width={m.w - 4} height="3.2" fill={palette.accent} opacity="0.78" />
                  </g>
                ))}
                {config.pagodas[0] &&
                  renderPagoda(
                    config.pagodas[0].x,
                    config.pagodas[0].y,
                    roofColor,
                    palette.gold,
                    palette.ink,
                    'pg-0'
                  )}
                {config.wards.slice(4, 7).map((ward, idx) =>
                  renderCourtyardBlock({
                    ...ward,
                    fill: blockFill,
                    roofFill: palette.roofAlt,
                    stroke: palette.ink,
                    key: `w2-${idx}`,
                  })
                )}
              </g>
            )}

            {/* TIER 3 — Full Metropolis, Outer Wall & Suburbs (Years 81–160) */}
            {tier >= 3 && (
              <g className="capital-layer capital-layer--reveal">
                <path
                  d={config.outerWallPath}
                  fill="none"
                  stroke={palette.wall}
                  strokeWidth="3.6"
                />
                <path
                  d={config.outerWallPath}
                  fill="none"
                  stroke={palette.paperTop}
                  strokeWidth="0.7"
                  strokeDasharray="4 4"
                  opacity="0.5"
                />
                {/* Gates / Barbicans */}
                <rect x={config.avenueX - 7} y="38" width="14" height="8" fill={palette.wall} stroke={palette.paperTop} strokeWidth="0.6" />
                <rect x={config.avenueX - 7} y="172" width="14" height="8" fill={palette.wall} stroke={palette.paperTop} strokeWidth="0.6" />
                {config.hasBastions &&
                  [[42, 46], [178, 46], [42, 158], [178, 158]].map(([bx, by], idx) => (
                    <rect
                      key={`bst-${idx}`}
                      x={bx - 5}
                      y={by - 5}
                      width="10"
                      height="10"
                      fill={palette.wall}
                      stroke={palette.ink}
                      strokeWidth="0.8"
                    />
                  ))}
                {config.wards.slice(7).map((ward, idx) =>
                  renderCourtyardBlock({
                    ...ward,
                    fill: blockFill,
                    roofFill: palette.roofSoft,
                    stroke: palette.ink,
                    key: `w3-${idx}`,
                  })
                )}
                {config.suburbs.slice(0, 4).map((sub, idx) =>
                  renderCourtyardBlock({
                    ...sub,
                    fill: blockFill,
                    roofFill: palette.roofSoft,
                    stroke: palette.ink,
                    key: `sub3-${idx}`,
                  })
                )}
                {/* Ming Temple of Heaven Circular Altar */}
                {config.hasTempleOfHeaven && (
                  <g transform="translate(132, 166)">
                    <circle cx="0" cy="0" r="8.5" fill={palette.paperTop} stroke={palette.wall} strokeWidth="0.9" />
                    <circle cx="0" cy="0" r="5.5" fill={palette.roof} stroke={palette.gold} strokeWidth="0.8" />
                    <circle cx="0" cy="0" r="2.2" fill={palette.gold} />
                  </g>
                )}
              </g>
            )}

            {/* TIER 4 — Grand Capital, Palace Wings & Extra Bridges (Years 161–280) */}
            {tier >= 4 && (
              <g className="capital-layer capital-layer--reveal">
                {config.palaceSub &&
                  renderCourtyardBlock({
                    ...config.palaceSub,
                    fill: '#f7efd9',
                    roofFill: palette.roofAlt,
                    stroke: palette.ink,
                    key: 'palace-sub',
                  })}
                {config.pagodas.slice(1).map((p, idx) =>
                  renderPagoda(p.x, p.y, palette.roofAlt, palette.gold, palette.ink, `pg-ext-${idx}`)
                )}
                {config.bridgeCoords.slice(1).map((b, idx) => (
                  <g key={`br-ext-${idx}`} transform={`translate(${b.x}, ${b.y}) rotate(${b.angle})`}>
                    <rect x="-4.5" y="-6.5" width="9" height="13" fill={palette.wallLight} stroke={palette.ink} strokeWidth="0.6" />
                  </g>
                ))}
                {config.suburbs.slice(4).map((sub, idx) =>
                  renderCourtyardBlock({
                    ...sub,
                    fill: blockFill,
                    roofFill: palette.roofSoft,
                    stroke: palette.ink,
                    key: `sub4-${idx}`,
                  })
                )}
              </g>
            )}

            {/* TIER 5 — Celestial Capital Zenith (Years 281–400) */}
            {tier >= 5 && (
              <g className="capital-layer capital-layer--reveal">
                {/* Ceremonial Avenue Lining */}
                <line
                  x1={config.avenueX - 5}
                  y1="46"
                  x2={config.avenueX - 5}
                  y2="174"
                  stroke={palette.gold}
                  strokeWidth="0.9"
                  opacity="0.72"
                />
                <line
                  x1={config.avenueX + 5}
                  y1="46"
                  x2={config.avenueX + 5}
                  y2="174"
                  stroke={palette.gold}
                  strokeWidth="0.9"
                  opacity="0.72"
                />
                {/* Outer imperial banners */}
                {[[36, 44], [184, 44], [36, 178], [184, 178]].map(([bx, by], idx) => (
                  <g key={`bnr-${idx}`} transform={`translate(${bx}, ${by})`}>
                    <circle cx="0" cy="0" r="3" fill={palette.gold} stroke={palette.ink} strokeWidth="0.6" />
                  </g>
                ))}
              </g>
            )}

            {/* Yuan Steppe Yurts in Outer Suburbs */}
            {config.hasYurts && tier >= 1 && (
              <g opacity="0.86">
                {[[18, 98], [24, 118], [198, 96], [194, 116], [16, 166], [202, 166]].map(([yx, yy], idx) => (
                  <g key={`yurt-${idx}`}>
                    <circle cx={yx} cy={yy} r="4" fill="#f3efe6" stroke={palette.wall} strokeWidth="0.7" />
                    <circle cx={yx} cy={yy} r="1.2" fill={palette.gold} />
                  </g>
                ))}
              </g>
            )}

            {/* Great Wall Flag on Northern Border */}
            {flagSet.has('muralha_erguida') && (
              <g>
                <line
                  x1="0"
                  y1={config.wallCrestY}
                  x2="220"
                  y2={config.wallCrestY}
                  stroke={palette.wall}
                  strokeWidth="4.2"
                />
                <line
                  x1="0"
                  y1={config.wallCrestY}
                  x2="220"
                  y2={config.wallCrestY}
                  stroke={palette.paperTop}
                  strokeWidth="1.2"
                  strokeDasharray="4 6"
                  opacity="0.7"
                />
              </g>
            )}

            {/* Treasure Fleet Barges */}
            {(flagSet.has('frota_tesouro') || (dynastyId === 'song' && tier >= 2)) && (
              <g>
                <g transform="translate(88, 128) rotate(-28)">
                  <ellipse cx="0" cy="0" rx="5.5" ry="2" fill={palette.ink} opacity="0.72" />
                  <path d="M -1 -3 L 3 0 L -1 3 Z" fill="#fcf6e8" stroke={palette.accent} strokeWidth="0.5" />
                </g>
                <g transform="translate(136, 102) rotate(-28)">
                  <ellipse cx="0" cy="0" rx="4.5" ry="1.8" fill={palette.ink} opacity="0.72" />
                  <path d="M -1 -2.5 L 2.5 0 L -1 2.5 Z" fill="#fcf6e8" stroke={palette.accent} strokeWidth="0.5" />
                </g>
              </g>
            )}

            {/* Imperial Observatory (Calendário Reformado) */}
            {flagSet.has('calendario_reformado') && (
              <g transform="translate(170, 88)">
                <circle cx="0" cy="0" r="6" fill={palette.paperTop} stroke={palette.gold} strokeWidth="1.2" />
                <circle cx="0" cy="0" r="2.2" fill={palette.accent} />
              </g>
            )}

            {/* Imperial Academy Pavilion (Exames Keju / Academia Hanlin) */}
            {(flagSet.has('exames_keju') || flagSet.has('academia_hanlin')) && (
              <g transform="translate(46, 88)">
                <rect x="-5" y="-4" width="10" height="8" fill={palette.paperTop} stroke={palette.accent} strokeWidth="1" />
                <line x1="-2" y1="-4" x2="2" y2="-4" stroke={palette.gold} strokeWidth="1.8" />
              </g>
            )}

            {/* Terracotta Army Formation outside East Gate */}
            {flagSet.has('exercito_terracota') && (
              <g transform="translate(194, 104)" fill={palette.accent} opacity="0.82">
                {[0, 4, 8].map((dy) =>
                  [0, 4, 8].map((dx) => (
                    <rect key={`tc-${dx}-${dy}`} x={dx - 4} y={dy - 4} width="2.2" height="2.2" />
                  ))
                )}
              </g>
            )}

            {/* Trees (Bare & Dead during Famine) */}
            {config.trees.map(([tx, ty], idx) =>
              renderTree(tx, ty, palette, conditions.famine, `tr-${idx}`)
            )}

            {/* Famine Ground Cracks */}
            {conditions.famine && (
              <g stroke="#6b4f26" strokeWidth="0.7" fill="none" opacity="0.62">
                <path d="M 14 58 L 22 64 L 18 72" />
                <path d="M 22 64 L 29 66" />
                <path d="M 192 162 L 200 168 L 196 176" />
                <path d="M 194 48 L 202 54" />
                <path d="M 18 164 L 26 170" />
              </g>
            )}

            {/* War / Siege Tents, Attack Arrows & Smoke */}
            {conditions.war && (
              <g className="map-war-layer">
                {/* Siege Tents */}
                {[[22, 62], [28, 72], [192, 64], [196, 76]].map(([tx, ty], idx) => (
                  <polygon
                    key={`tent-${idx}`}
                    points={`${tx},${ty - 5} ${tx - 5},${ty + 3} ${tx + 5},${ty + 3}`}
                    fill="#7c211c"
                    stroke="#f7e9d3"
                    strokeWidth="0.7"
                  />
                ))}
                {/* Attack Arrows */}
                <path d="M 24 84 L 46 92" stroke="#b8251e" strokeWidth="1.6" strokeDasharray="3 2" />
                <polygon points="48,93 42,88 43,94" fill="#b8251e" />
                <path d="M 194 86 L 172 94" stroke="#b8251e" strokeWidth="1.6" strokeDasharray="3 2" />
                <polygon points="170,95 176,90 175,96" fill="#b8251e" />
                {/* Smoke plumes rising from wall / towers */}
                {renderSmokePlume(52, 58, 'war-sm-1', true)}
                {renderSmokePlume(168, 146, 'war-sm-2', true)}
              </g>
            )}

            {/* Coup — Advancing Crimson Columns toward the Palace */}
            {conditions.coup && (
              <g>
                <line
                  x1={config.avenueX}
                  y1="170"
                  x2={config.avenueX}
                  y2={config.palaceMain.y + config.palaceMain.h + 4}
                  stroke="#a81c17"
                  strokeWidth="2"
                  strokeDasharray="3 2"
                />
                <circle
                  cx={config.avenueX}
                  cy={config.palaceMain.y + config.palaceMain.h + 10}
                  r="4"
                  fill="#a81c17"
                  opacity="0.85"
                  className="map-lantern-pulse"
                />
              </g>
            )}

            {/* Fire — Glowing Orange Blaze & Plume */}
            {conditions.fire && (
              <g>
                <circle cx="146" cy="86" r="10" fill="#d94e1f" opacity="0.32" className="map-lantern-pulse" />
                <circle cx="146" cy="86" r="5" fill="#f07f24" opacity="0.72" className="map-lantern-pulse" />
                <circle cx="146" cy="86" r="2.5" fill="#ffe194" opacity="0.9" />
                {renderSmokePlume(146, 82, 'fire-sm-1', true)}
              </g>
            )}

            {/* Plague — Miasma Haze & Quarantine Crosses */}
            {conditions.plague && (
              <g>
                <ellipse cx="62" cy="148" rx="22" ry="12" fill="#5e7257" opacity="0.34" className="map-cloud-drift" />
                <ellipse cx="158" cy="132" rx="18" ry="11" fill="#5e7257" opacity="0.3" className="map-cloud-drift" />
                {[[62, 148], [158, 132]].map(([px, py], idx) => (
                  <g key={`pq-${idx}`} stroke="#2a3826" strokeWidth="1.2" opacity="0.7">
                    <line x1={px - 3} y1={py - 3} x2={px + 3} y2={py + 3} />
                    <line x1={px + 3} y1={py - 3} x2={px - 3} y2={py + 3} />
                  </g>
                ))}
              </g>
            )}

            {/* Flood Rain Streaks */}
            {conditions.flood && (
              <g stroke="#2f526a" strokeWidth="0.8" opacity="0.45" className="map-rain-layer">
                {[18, 46, 74, 102, 130, 158, 186, 208].map((rx, idx) => (
                  <line
                    key={`rn-${idx}`}
                    x1={rx}
                    y1={(idx * 27) % 160}
                    x2={rx - 7}
                    y2={((idx * 27) % 160) + 18}
                  />
                ))}
              </g>
            )}

            {/* Heavenly Omen — Eclipse & Drifting Ink Clouds */}
            {conditions.omen && (
              <g>
                <g transform="translate(26, 28)">
                  <circle cx="0" cy="0" r="10" fill="#c79733" opacity="0.6" />
                  <circle cx="3" cy="-2" r="8.5" fill="#1e1a18" opacity="0.82" />
                </g>
                <path
                  d="M 12 46 Q 28 36, 46 42 Q 56 34, 68 44 Q 44 54, 12 46 Z"
                  fill="#242120"
                  opacity="0.34"
                  className="map-cloud-drift"
                />
                <path
                  d="M 152 34 Q 168 22, 188 30 Q 204 24, 214 36 Q 186 44, 152 34 Z"
                  fill="#242120"
                  opacity="0.3"
                  className="map-cloud-drift"
                />
              </g>
            )}

            {/* Festive Prosperity Lanterns along Central Avenue */}
            {showFestiveLanterns && (
              <g>
                {[58, 78, 98, 126, 146, 166].map((ly, idx) => (
                  <circle
                    key={`lan-${idx}`}
                    cx={config.avenueX + (idx % 2 === 0 ? -5.5 : 5.5)}
                    cy={ly}
                    r="2.4"
                    fill="#d98c24"
                    className="map-lantern-pulse"
                    style={{ animationDelay: `${idx * 0.25}s` }}
                  />
                ))}
              </g>
            )}

            {/* Subtle Cartographic Compass Mark (North) */}
            <g transform="translate(198, 22)" opacity="0.78">
              <circle cx="0" cy="0" r="10" fill={palette.paperTop} stroke={palette.ink} strokeWidth="0.7" opacity="0.85" />
              <text
                x="0"
                y="4"
                textAnchor="middle"
                fontSize="10.5"
                fontFamily="var(--font-brush)"
                fill={palette.accent}
              >
                北
              </text>
            </g>

            {/* Inner Woodblock Frame Line */}
            <rect
              x="4"
              y="4"
              width="212"
              height="212"
              fill="none"
              stroke={palette.ink}
              strokeWidth="0.7"
              opacity="0.28"
            />
          </g>
        </svg>

        {badge && (
          <div className={`capital-map-badge capital-map-badge--${badge.tone}`}>
            <span className="capital-map-badge-hanzi" aria-hidden="true">
              {badge.hanzi}
            </span>
            <span className="capital-map-badge-label">{badge.label}</span>
          </div>
        )}
      </div>
    </figure>
  );
}
