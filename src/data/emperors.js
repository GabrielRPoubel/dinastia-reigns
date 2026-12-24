export const PILLARS = {
  ceu: {
    id: 'ceu',
    label: 'Céu',
    hanzi: '天',
    description: 'Mandato Celestial e Ritos',
  },
  povo: {
    id: 'povo',
    label: 'Povo',
    hanzi: '民',
    description: 'Camponeses e Colheitas',
  },
  exercito: {
    id: 'exercito',
    label: 'Exército',
    hanzi: '軍',
    description: 'Generais e Fronteiras',
  },
  tesouro: {
    id: 'tesouro',
    label: 'Tesouro',
    hanzi: '財',
    description: 'Cofres e Corte Imperial',
  },
};

export const PILLAR_LIST = ['ceu', 'povo', 'exercito', 'tesouro'];

export const DYNASTY_DURATION = 400;

export const DYNASTIES = [
  {
    id: 'han',
    name: 'Han',
    hanzi: '漢',
    eraSubtitle: 'Seda & Selo Cinábrio',
    maxim: '天命無常',
    musicMode: 'gong',
    swatch: { paper: '#f2ebdd', accent: '#b42823', secondary: '#9c7940' },
  },
  {
    id: 'tang',
    name: 'Tang',
    hanzi: '唐',
    eraSubtitle: 'Ouro Imperial & Peônias',
    maxim: '盛世長安',
    musicMode: 'gong',
    swatch: { paper: '#f6ecd6', accent: '#b87414', secondary: '#a62626' },
  },
  {
    id: 'song',
    name: 'Song',
    hanzi: '宋',
    eraSubtitle: 'Jade Celadon & Nanquim',
    maxim: '水清石見',
    musicMode: 'jue',
    swatch: { paper: '#e9f0eb', accent: '#1e5e4f', secondary: '#2c3d38' },
  },
  {
    id: 'ming',
    name: 'Ming',
    hanzi: '明',
    eraSubtitle: 'Porcelana Qinghua & Laca',
    maxim: '海內清平',
    musicMode: 'zhi',
    swatch: { paper: '#eef2f7', accent: '#1b3d6d', secondary: '#a62228' },
  },
  {
    id: 'qin',
    name: 'Qin',
    hanzi: '秦',
    eraSubtitle: 'Bronze Arcaico & Terracota',
    maxim: '車同軌書',
    musicMode: 'yu',
    swatch: { paper: '#e7e0d4', accent: '#9b331d', secondary: '#3b3228' },
  },
  {
    id: 'yuan',
    name: 'Yuan',
    hanzi: '元',
    eraSubtitle: 'Estepes & Lápis-Lazúli',
    maxim: '長天萬里',
    musicMode: 'shang',
    swatch: { paper: '#eaedf3', accent: '#2b4066', secondary: '#a46128' },
  },
];

export const CRISIS_BADGES = {
  ceu_low: { hanzi: '失象', label: 'Céu em Fúria' },
  ceu_high: { hanzi: '祭盛', label: 'Zelo Sagrado' },
  povo_low: { hanzi: '民怨', label: 'Fome e Clamor' },
  povo_high: { hanzi: '眾沸', label: 'Fervor Popular' },
  exercito_low: { hanzi: '邊危', label: 'Fronteira Nua' },
  exercito_high: { hanzi: '兵逼', label: 'Sombra de Golpe' },
  tesouro_low: { hanzi: '庫竭', label: 'Cofres Exaustos' },
  tesouro_high: { hanzi: '金蠹', label: 'Luxo Corrupto' },
};

export const EMPEROR_TITLES = [
  { title: 'Imperador Gaozu', eraName: 'Harmonia Celeste' },
  { title: 'Imperatriz Wu', eraName: 'Aurora de Jade' },
  { title: 'Imperador Taizong', eraName: 'Paz Eterna' },
  { title: 'Imperador Xuanzong', eraName: 'Prosperidade Dourada' },
  { title: 'Imperador Wu', eraName: 'Dragão Vigilante' },
  { title: 'Imperatriz Cixi', eraName: 'Nuvem Carmesim' },
  { title: 'Imperador Yongle', eraName: 'Brilho Perpétuo' },
  { title: 'Imperador Kangxi', eraName: 'Ordem Serena' },
  { title: 'Imperador Zhengde', eraName: 'Chama de Lótus' },
  { title: 'Imperatriz Lu', eraName: 'Espelho Imperial' },
  { title: 'Imperador Guangwu', eraName: 'Alvorecer do Norte' },
  { title: 'Imperador Hongwu', eraName: 'Lança Justa' },
];

export const FLAG_LABELS = {
  muralha_erguida: 'Grande Muralha',
  rota_aberta: 'Rota da Seda',
  guerra_norte: 'Guerra no Norte',
  seita_ativa: 'Turbantes Amarelos',
  eunucos_fortes: 'Intriga dos Eunucos',
  fome_ativa: 'Fome no Império',
  exames_keju: 'Exames Imperiais',
  calendario_reformado: 'Novo Calendário',
  diques_reforcados: 'Diques do Rio Amarelo',
  frota_tesouro: 'Frota do Tesouro',
  moeda_jiaozi: 'Papel-Moeda Jiaozi',
  polvora_imperial: 'Pólvora Imperial',
  academia_hanlin: 'Academia Hanlin',
  exercito_terracota: 'Exército de Terracota',
  correio_yam: 'Rede Postal Yam',
  cidade_proibida: 'Cidade Proibida',
};

export const FLAG_EFFECTS = {
  muralha_erguida: {
    shortHint: '−35% perdas militares',
    modifiers: {
      exercito: { negativeMultiplier: 0.65 },
    },
  },
  exames_keju: {
    shortHint: '−25% gastos fiscais',
    modifiers: {
      tesouro: { negativeMultiplier: 0.75 },
    },
  },
  diques_reforcados: {
    shortHint: '−30% perdas do povo',
    modifiers: {
      povo: { negativeMultiplier: 0.7 },
    },
  },
  calendario_reformado: {
    shortHint: '−25% desgaste do Céu',
    modifiers: {
      ceu: { negativeMultiplier: 0.75 },
    },
  },
  rota_aberta: {
    shortHint: '+25% lucros no tesouro',
    modifiers: {
      tesouro: { positiveMultiplier: 1.25, minPositiveBonus: 2 },
    },
  },
  eunucos_fortes: {
    shortHint: '+15% ouro · +25% desgaste Céu',
    modifiers: {
      tesouro: { positiveMultiplier: 1.15 },
      ceu: { negativeMultiplier: 1.25 },
    },
  },
  frota_tesouro: {
    shortHint: '+20% ouro · +15% Céu',
    modifiers: {
      tesouro: { positiveMultiplier: 1.2 },
      ceu: { positiveMultiplier: 1.15 },
    },
  },
  moeda_jiaozi: {
    shortHint: '+20% lucro · +15% risco fiscal',
    modifiers: {
      tesouro: { positiveMultiplier: 1.2, negativeMultiplier: 1.15 },
    },
  },
  polvora_imperial: {
    shortHint: '+20% força militar',
    modifiers: {
      exercito: { positiveMultiplier: 1.2 },
    },
  },
  academia_hanlin: {
    shortHint: '+20% favor do Céu',
    modifiers: {
      ceu: { positiveMultiplier: 1.2 },
    },
  },
  exercito_terracota: {
    shortHint: '−20% desgaste Céu · +15% força',
    modifiers: {
      ceu: { negativeMultiplier: 0.8 },
      exercito: { positiveMultiplier: 1.15 },
    },
  },
  correio_yam: {
    shortHint: '−15% perdas povo/exército',
    modifiers: {
      povo: { negativeMultiplier: 0.85 },
      exercito: { negativeMultiplier: 0.85 },
    },
  },
  cidade_proibida: {
    shortHint: '−15% desgaste · +10% Céu',
    modifiers: {
      ceu: { negativeMultiplier: 0.85, positiveMultiplier: 1.1 },
    },
  },
};

export const DEATH_SCENARIOS = {
  ceu_low: {
    key: 'ceu_low',
    pillar: 'ceu',
    extreme: 'low',
    title: 'O Céu Retirou Seu Mandato',
    subtitle: 'Eclipses, secas e presságios funestos',
    description:
      'Dois eclipses escureceram o verão e o Rio Amarelo secou antes da colheita. Os sábios proclamaram que os céus abandonaram seu trono. Ao amanhecer, o palácio estava cercado por monges e nobres exigindo uma nova dinastia.',
    sealText: '失命',
  },
  ceu_high: {
    key: 'ceu_high',
    pillar: 'ceu',
    extreme: 'high',
    title: 'Prisioneiro dos Ritos Celestes',
    subtitle: 'A teocracia da corte engoliu o trono',
    description:
      'Os astrólogos e sacerdotes tornaram-se absolutos. Em nome da pureza celestial, selaram você no pavilhão de jade, proibindo até sua voz. Governaram em seu nome até que o silêncio dos ritos consumiu seu último suspiro.',
    sealText: '祭絕',
  },
  povo_low: {
    key: 'povo_low',
    pillar: 'povo',
    extreme: 'low',
    title: 'A Revolta das Lavouras',
    subtitle: 'Fome e fúria na Cidade Proibida',
    description:
      'Com os celeiros vazios e as famílias desesperadas, camponeses armados com foices e estandartes rasgados derrubaram os portões vermelhos. Seu nome virou sinônimo de tirania nas canções das aldeias.',
    sealText: '民變',
  },
  povo_high: {
    key: 'povo_high',
    pillar: 'povo',
    extreme: 'high',
    title: 'A República dos Camponeses',
    subtitle: 'A multidão aboliu o Trono do Dragão',
    description:
      'Empoderados por suas concessões e assembleias populares, os camponeses e artesãos decidiram que não precisavam mais de um imperador. Um conselho popular tomou a coroa de jade e dissolveu a sua dinastia.',
    sealText: '眾權',
  },
  exercito_low: {
    key: 'exercito_low',
    pillar: 'exercito',
    extreme: 'low',
    title: 'A Queda da Capital',
    subtitle: 'Fronteiras nuas sob os cascos do norte',
    description:
      'Sem guarnições fortes nem lanças afiadas, as tribos das estepes cruzaram o passo sem resistência. Sua guarda pessoal fugiu antes do crepúsculo, e os tambores estrangeiros ecoaram no pátio imperial.',
    sealText: '國破',
  },
  exercito_high: {
    key: 'exercito_high',
    pillar: 'exercito',
    extreme: 'high',
    title: 'Golpe do General Supremo',
    subtitle: 'As espadas que protegiam o trono o reivindicaram',
    description:
      'Vitorioso demais para obedecer, o alto comando militar cercou a Cidade Proibida ao som de gongs. O general mais leal dobrou o joelho pela última vez — apenas para arrancar o selo imperial de suas mãos.',
    sealText: '兵變',
  },
  tesouro_low: {
    key: 'tesouro_low',
    pillar: 'tesouro',
    extreme: 'low',
    title: 'Cofres de Cinza',
    subtitle: 'O império faliu antes do inverno',
    description:
      'Sem prata para pagar soldados, escribas ou barqueiros do Grande Canal, a administração parou. Credores e mercenários invadiram o palácio em busca das últimas relíquias de bronze e jade.',
    sealText: '庫空',
  },
  tesouro_high: {
    key: 'tesouro_high',
    pillar: 'tesouro',
    extreme: 'high',
    title: 'Veneno na Taça de Ouro',
    subtitle: 'Ganância e luxo destruíram a corte',
    description:
      'Os cofres transbordavam tanto que a corrupção cegou toda a Cidade Proibida. Ministros e eunucos conspiraram em torno de suas montanhas de prata: bastou uma gota de veneno no chá de jasmim para dividir o espólio.',
    sealText: '金禍',
  },
};

export function getDynastyByIndex(index = 0) {
  const len = DYNASTIES.length;
  const numeric = Number.isFinite(index) ? Math.floor(index) : 0;
  const normalized = ((numeric % len) + len) % len;
  return DYNASTIES[normalized];
}

export function generateEmperor(reignNumber, dynastyIndex = 0, previousEmperor = null) {
  const hasNumericDynasty = typeof dynastyIndex === 'number' && Number.isFinite(dynastyIndex);
  const resolvedDynastyIndex = hasNumericDynasty ? dynastyIndex : 0;
  const resolvedPrevious = hasNumericDynasty ? previousEmperor : dynastyIndex;

  const candidates = EMPEROR_TITLES.filter(
    (entry) =>
      !resolvedPrevious ||
      (entry.title !== resolvedPrevious.name && entry.title !== resolvedPrevious.title)
  );
  const safeReign = Math.max(1, Math.floor(Number.isFinite(reignNumber) ? reignNumber : 1));
  const chosen = candidates[(safeReign - 1) % candidates.length] || EMPEROR_TITLES[0];
  const dynasty = getDynastyByIndex(resolvedDynastyIndex);

  return {
    name: chosen.title,
    title: `${chosen.title} de ${dynasty.name}`,
    dynasty: dynasty.name,
    dynastyId: dynasty.id,
    dynastyHanzi: dynasty.hanzi,
    eraName: chosen.eraName,
    reignNumber: safeReign,
  };
}
