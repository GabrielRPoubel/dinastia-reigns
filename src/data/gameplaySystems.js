// =============================================================================
// SISTEMAS DE GAMEPLAY — Mandato dos Céus (天命)
// Arquétipos ocultos de sucessor, Votos de Reinado, Relíquias ativáveis,
// Provações de Era (chefes narrativos), Pactos temporários e Audiência de Corte.
// Módulo 100% puro (sem DOM).
// =============================================================================

export const MAX_RELICS = 3;
export const COURT_AUDIENCE_COOLDOWN = 6;
export const CONSPIRACY_TURNS = 4;

// NOTA: hiddenModifiers e initialBias NUNCA são exibidos na UI — o jogador
// descobre o temperamento real do sucessor apenas governando.
export const HEIR_ARCHETYPES = {
  fronteira: {
    id: 'fronteira',
    hanzi: '邊',
    title: 'General da Fronteira',
    flavor: 'Cresceu entre estandartes e o vento seco das muralhas do norte.',
    initialBias: { exercito: 4, tesouro: -3 },
    hiddenModifiers: {
      exercito: { negativeMultiplier: 0.8, positiveMultiplier: 1.1 },
      tesouro: { negativeMultiplier: 1.15 },
    },
  },
  seda: {
    id: 'seda',
    hanzi: '帛',
    title: 'Nobre da Seda',
    flavor: 'Educado entre caravanas, cofres lacrados e cortesãos persuasivos.',
    initialBias: { tesouro: 4, ceu: -3 },
    hiddenModifiers: {
      tesouro: { positiveMultiplier: 1.15, negativeMultiplier: 0.85 },
      povo: { negativeMultiplier: 1.12 },
    },
  },
  anais: {
    id: 'anais',
    hanzi: '史',
    title: 'Erudito dos Anais',
    flavor: 'Passou a juventude copiando éditos antigos e escutando censores.',
    initialBias: { ceu: 4, exercito: -3 },
    hiddenModifiers: {
      ceu: { positiveMultiplier: 1.12, negativeMultiplier: 0.82 },
      exercito: { negativeMultiplier: 1.15 },
    },
  },
  templo: {
    id: 'templo',
    hanzi: '壇',
    title: 'Discípulo do Altar',
    flavor: 'Ouviu os sinos de jade desde criança e teme a cólera dos presságios.',
    initialBias: { ceu: 3, povo: 2, tesouro: -4 },
    hiddenModifiers: {
      ceu: { negativeMultiplier: 0.78 },
      tesouro: { negativeMultiplier: 1.12 },
    },
  },
  ferro: {
    id: 'ferro',
    hanzi: '鐵',
    title: 'Príncipe de Ferro',
    flavor: 'Poucas palavras, mãos firmes e pouca paciência para hesitações.',
    initialBias: { exercito: 3, ceu: 1, povo: -4 },
    hiddenModifiers: {
      exercito: { positiveMultiplier: 1.15 },
      povo: { negativeMultiplier: 1.18 },
    },
  },
  povo: {
    id: 'povo',
    hanzi: '農',
    title: 'Herdeiro das Aldeias',
    flavor: 'Viajou disfarçado pelas províncias e sabe o peso de um inverno ruim.',
    initialBias: { povo: 4, tesouro: -3 },
    hiddenModifiers: {
      povo: { negativeMultiplier: 0.78, positiveMultiplier: 1.12 },
      exercito: { positiveMultiplier: 0.9 },
    },
  },
};

export const HEIR_ARCHETYPE_LIST = Object.values(HEIR_ARCHETYPES);

export const RELICS = {
  selo_anistia: {
    id: 'selo_anistia',
    hanzi: '赦',
    title: 'Selo de Anistia',
    shortLabel: 'Anistia',
    description: 'Na próxima decisão, anula perdas de Povo e Céu.',
  },
  cofre_seda: {
    id: 'cofre_seda',
    hanzi: '帛',
    title: 'Cofre da Seda',
    shortLabel: 'Cofre',
    description: '+14 Tesouro imediato e protege o Tesouro na próxima carta.',
  },
  espada_imperial: {
    id: 'espada_imperial',
    hanzi: '劍',
    title: 'Espada Imperial',
    shortLabel: 'Espada',
    description: 'Encerra a carta atual (e esmaga conspirações) por −4 Céu.',
  },
  mapa_estrelas: {
    id: 'mapa_estrelas',
    hanzi: '星',
    title: 'Mapa das Estrelas',
    shortLabel: 'Mapa',
    description: 'Revela números exatos e dissipa névoa nas próximas 3 cartas.',
  },
};

export const RELIC_LIST = Object.values(RELICS);

export const REIGN_VOWS = {
  vow_longevidade: {
    id: 'vow_longevidade',
    hanzi: '壽',
    title: 'Paz Longínqua',
    description: 'Reinar por 20 anos.',
    rewardRelicId: 'selo_anistia',
    progressText: (state) => `${Math.min(20, state?.year ?? 1)}/20 anos`,
    check: (state) => (state?.year ?? 1) >= 20,
  },
  vow_equilibrio: {
    id: 'vow_equilibrio',
    hanzi: '衡',
    title: 'Caminho do Meio',
    description: 'Manter os 4 pilares entre 25 e 75 por 8 turnos seguidos.',
    rewardRelicId: 'mapa_estrelas',
    progressText: (state) => `${Math.min(8, state?.reignVow?.balancedStreak ?? 0)}/8 turnos`,
    check: (state) => (state?.reignVow?.balancedStreak ?? 0) >= 8,
  },
  vow_mandatos: {
    id: 'vow_mandatos',
    hanzi: '律',
    title: 'Chanceler de Editos',
    description: 'Cumprir 2 Mandatos neste reinado.',
    rewardRelicId: 'cofre_seda',
    progressText: (state) => `${Math.min(2, state?.reignVow?.missionsCompleted ?? 0)}/2 mandatos`,
    check: (state) => (state?.reignVow?.missionsCompleted ?? 0) >= 2,
  },
  vow_provacao: {
    id: 'vow_provacao',
    hanzi: '試',
    title: 'Vencedor da Provação',
    description: 'Superar 1 Provação de Era.',
    rewardRelicId: 'espada_imperial',
    progressText: (state) => `${(state?.reignVow?.trialsWonInReign ?? 0) > 0 ? 1 : 0}/1 provação`,
    check: (state) => (state?.reignVow?.trialsWonInReign ?? 0) >= 1,
  },
  vow_diplomacia: {
    id: 'vow_diplomacia',
    hanzi: '使',
    title: 'Ponte Entre Reinos',
    description: 'Conduzir 3 atos diplomáticos neste reinado.',
    rewardRelicId: 'cofre_seda',
    progressText: (state) => `${Math.min(3, state?.diplomacyCount ?? 0)}/3 atos`,
    check: (state) => (state?.diplomacyCount ?? 0) >= 3,
  },
  vow_corte: {
    id: 'vow_corte',
    hanzi: '忠',
    title: 'Coração da Corte',
    description: 'Elevar a lealdade de qualquer conselheiro ao máximo (+3).',
    rewardRelicId: 'selo_anistia',
    progressText: (state) => {
      const vals = Object.values(state?.courtLoyalty || {});
      const best = vals.length > 0 ? Math.max(...vals, 0) : 0;
      return `Máx. ${best}/+3`;
    },
    check: (state) => Object.values(state?.courtLoyalty || {}).some((v) => v >= 3),
  },
};

export const REIGN_VOW_LIST = Object.values(REIGN_VOWS);

export const TIMED_PACTS = {
  cicatriz_seca: {
    id: 'cicatriz_seca',
    hanzi: '旱',
    label: 'Cicatriz da Seca',
    shortHint: '−2 Povo / turno',
    duration: 5,
    perTurnEffects: { povo: -2 },
    isScar: true,
  },
  cicatriz_cerco: {
    id: 'cicatriz_cerco',
    hanzi: '圍',
    label: 'Muralhas Rachadas',
    shortHint: '−2 Exército / turno',
    duration: 5,
    perTurnEffects: { exercito: -2 },
    isScar: true,
  },
  cicatriz_intriga: {
    id: 'cicatriz_intriga',
    hanzi: '諜',
    label: 'Sussurros no Harém',
    shortHint: '−2 Céu / turno',
    duration: 5,
    perTurnEffects: { ceu: -2 },
    isScar: true,
  },
  cicatriz_tributo: {
    id: 'cicatriz_tributo',
    hanzi: '貢',
    label: 'Tributo da Armada',
    shortHint: '−2 Tesouro / turno',
    duration: 5,
    perTurnEffects: { tesouro: -2 },
    isScar: true,
  },
  emprestimo_prata: {
    id: 'emprestimo_prata',
    hanzi: '債',
    label: 'Dívida de Prata',
    shortHint: '−2 Tesouro / turno',
    duration: 5,
    perTurnEffects: { tesouro: -2 },
    isScar: false,
  },
  tributo_estepes: {
    id: 'tributo_estepes',
    hanzi: '馬',
    label: 'Tributo às Estepes',
    shortHint: '−1 Tesouro, −1 Exército / turno',
    duration: 4,
    perTurnEffects: { tesouro: -1, exercito: -1 },
    isScar: false,
  },
  veneno_cinabrio: {
    id: 'veneno_cinabrio',
    hanzi: '丹',
    label: 'Fervor de Cinábrio',
    shortHint: '−3 Céu / turno',
    duration: 4,
    perTurnEffects: { ceu: -3 },
    isScar: false,
  },
};

export const TEMPTATION_CARDS = [
  {
    id: 'tempt_banqueiros',
    triggerPillar: 'tesouro',
    triggerMax: 28,
    characterId: 'mercador',
    eventTitle: 'Pacto de Tentação · Casas de Prata',
    prompt:
      'Os banqueiros de Shanxi oferecem baús de prata imediata para salvar a corte — mas cobrarão juros a cada estação.',
    isTemptationCard: true,
    left: {
      label: 'Recusar a dívida e apertar o cinto',
      effects: { ceu: 4, tesouro: -3 },
    },
    right: {
      label: 'Assinar empréstimo (+22 Tesouro)',
      effects: { tesouro: 22 },
      addTimedPact: 'emprestimo_prata',
    },
  },
  {
    id: 'tempt_mercenarios',
    triggerPillar: 'exercito',
    triggerMax: 28,
    characterId: 'emissario',
    eventTitle: 'Pacto de Tentação · Cavalos das Estepes',
    prompt:
      'Um chefe nômade oferece cavaleiros ferozes para defender a fronteira agora — exigindo tributo contínuo da corte.',
    isTemptationCard: true,
    left: {
      label: 'Dispensar os mercenários',
      effects: { povo: 4, exercito: -4 },
    },
    right: {
      label: 'Contratar a horda (+22 Exército)',
      effects: { exercito: 22 },
      addTimedPact: 'tributo_estepes',
    },
  },
  {
    id: 'tempt_alquimia',
    triggerPillar: 'ceu',
    triggerMax: 28,
    characterId: 'astrologo',
    eventTitle: 'Pacto de Tentação · Elixir de Cinábrio',
    prompt:
      'Um alquimista apresenta um elixir escarlate que exalta sua aura perante o povo e os monges — mas consome seu espírito aos poucos.',
    isTemptationCard: true,
    left: {
      label: 'Descartar o frasco',
      effects: { ceu: 3, povo: -2 },
    },
    right: {
      label: 'Beber o elixir (+18 Céu, +10 Povo)',
      effects: { ceu: 18, povo: 10 },
      addTimedPact: 'veneno_cinabrio',
    },
  },
];

export const TEMPTATION_CARD_BY_ID = Object.fromEntries(TEMPTATION_CARDS.map((c) => [c.id, c]));

export function pickTemptationCard(state, rng = Math.random) {
  if (!state || !state.stats) return null;
  const seen = new Set(Array.isArray(state.seenCardIds) ? state.seenCardIds : []);
  const activePactIds = new Set((state.timedPacts || []).map((p) => p.id));
  const candidates = TEMPTATION_CARDS.filter((card) => {
    if (seen.has(card.id)) return false;
    if (card.right?.addTimedPact && activePactIds.has(card.right.addTimedPact)) return false;
    const val = state.stats[card.triggerPillar] ?? 50;
    return val <= card.triggerMax;
  });
  if (candidates.length === 0) return null;
  const idx = Math.max(0, Math.min(candidates.length - 1, Math.floor(rng() * candidates.length)));
  return candidates[idx];
}

export const TACTICAL_ENCOUNTERS = [
  {
    id: 'war_council',
    hanzi: '戰',
    title: 'Conselho de Guerra',
    rewardRelic: 'espada_imperial',
    victoryBonus: { exercito: 12, ceu: 6 },
    defeatPenalty: { exercito: -10, tesouro: -6 },
    victoryNote: 'Vitória tática no Conselho de Guerra!',
    defeatNote: 'A estratégia falhou diante das tropas.',
    stages: [
      {
        id: 'enc_war_council_1',
        characterId: 'general',
        eventTitle: 'Confronto · Conselho de Guerra',
        prompt: 'Batedores relatam poeira pesada no vale norte: carroças lentas à frente e cavaleiros ocultos nos flancos.',
        left: {
          label: 'Atacar o centro em linha aberta',
          effects: { exercito: -3 },
          correct: false,
        },
        right: {
          label: 'Fechar os flancos com arqueiros',
          effects: { exercito: 2 },
          correct: true,
        },
      },
      {
        id: 'enc_war_council_2',
        characterId: 'general',
        eventTitle: 'Confronto · Conselho de Guerra',
        prompt: 'O vento sopra forte para o acampamento inimigo ao cair da noite. Qual é o golpe decisivo?',
        left: {
          label: 'Disparar flechas incendiárias a favor do vento',
          effects: { tesouro: -4 },
          correct: true,
        },
        right: {
          label: 'Esperar o amanhecer na planície',
          effects: { exercito: -4 },
          correct: false,
        },
      },
    ],
  },
  {
    id: 'imperial_trial',
    hanzi: '審',
    title: 'Julgamento Imperial',
    rewardRelic: 'mapa_estrelas',
    clearsConspiracy: true,
    victoryBonus: { ceu: 10, povo: 6 },
    defeatPenalty: { ceu: -10 },
    victoryNote: 'A verdade prevaleceu no Julgamento Imperial!',
    defeatNote: 'O veredito errado abalou o trono.',
    stages: [
      {
        id: 'enc_imperial_trial_1',
        characterId: 'eunuco',
        eventTitle: 'Confronto · Julgamento Imperial',
        prompt: 'Lorde Wei acusa o Chanceler Li de forjar um édito fiscal. A tinta do documento ainda está fresca e sem o lacre de jade.',
        left: {
          label: 'Exigir o livro de selos da ala dos eunucos',
          effects: { ceu: 2 },
          correct: true,
        },
        right: {
          label: 'Prender o Chanceler sem perícia',
          effects: { ceu: -3 },
          correct: false,
        },
      },
      {
        id: 'enc_imperial_trial_2',
        characterId: 'chanceler',
        eventTitle: 'Confronto · Julgamento Imperial',
        prompt: 'As testemunhas se contradizem sobre a chave do arquivo. Apenas um escriba mudo viu quem entrou na madrugada.',
        left: {
          label: 'Arquivar o caso para evitar escândalo',
          effects: { ceu: -4 },
          correct: false,
        },
        right: {
          label: 'Ouvir o depoimento escrito do escriba',
          effects: { povo: 3 },
          correct: true,
        },
      },
    ],
  },
];

export const TACTICAL_ENCOUNTER_BY_ID = Object.fromEntries(
  TACTICAL_ENCOUNTERS.map((e) => [e.id, e])
);

export function getEncounterStageCard(encounterId, stageIndex = 0) {
  const enc = TACTICAL_ENCOUNTER_BY_ID[encounterId];
  if (!enc) return null;
  const stage = enc.stages[stageIndex];
  if (!stage) return null;
  return {
    ...stage,
    isFollowUpOnly: true,
    isEncounterCard: true,
    encounterId: enc.id,
    encounterTitle: enc.title,
    encounterHanzi: enc.hanzi,
    stageIndex,
    totalStages: enc.stages.length,
  };
}

export const DYNASTY_HEIRLOOMS = {
  estandarte_fundador: {
    id: 'estandarte_fundador',
    hanzi: '旗',
    title: 'Estandarte do Fundador',
    description: 'Símbolo das primeiras campanhas da dinastia.',
  },
  grande_canal: {
    id: 'grande_canal',
    hanzi: '渠',
    title: 'Selo do Grande Canal',
    description: 'Comprova a soberania sobre águas e colheitas.',
  },
  cronica_jade: {
    id: 'cronica_jade',
    hanzi: '玉',
    title: 'Crônica de Jade',
    description: 'Tábuas gravadas com as reformas da casa imperial.',
  },
  bussola_celeste: {
    id: 'bussola_celeste',
    hanzi: '羅',
    title: 'Bússola Celeste',
    description: 'Presente selado pelas grandes rotas e alianças.',
  },
};

export const HEIR_WHISPERS = {
  fronteira: [
    'A corte sussurra que Vossa Majestade ouve o passo das patrulhas até dentro do salão.',
    'Seu olhar se volta sempre às muralhas do norte antes de abrir qualquer édito.',
  ],
  seda: [
    'Os mercadores comentam que Vossa Majestade conhece o preço da seda melhor que os ministros.',
    'O tilintar dos ábacos soa mais familiar ao trono do que o ruído das lanças.',
  ],
  anais: [
    'Os censores notam que Vossa Majestade pesa cada decreto como um verso dos clássicos antigos.',
    'As mãos do soberano carregam o hábito paciente da tinta e do papel.',
  ],
  templo: [
    'Os monges sentem que o silêncio do altar acompanha cada audiência deste reinado.',
    'Dizem que o imperador escuta os sinos da madrugada antes mesmo dos conselheiros.',
  ],
  ferro: [
    'A guarda murmura que o semblante do trono nunca hesita diante de uma ordem dura.',
    'Os ministros falam baixo na presença de uma vontade moldada como aço temperado.',
  ],
  povo: [
    'As aldeias falam de um soberano que recorda o cheiro da terra após a primeira chuva.',
    'Dizem que o trono ouve o clamor das ruas acima do sussurro dos pavilhões.',
  ],
};

export function getHeirWhisperForState(state) {
  if (!state || !state.heirArchetypeId) return null;
  if (state.turn !== 2 && state.turn !== 8) return null;
  const list = HEIR_WHISPERS[state.heirArchetypeId];
  if (!list || list.length === 0) return null;
  return state.turn === 2 ? list[0] : list[Math.min(1, list.length - 1)];
}

export const ERA_TRIALS = [
  {
    id: 'trial_seca',
    triggerYear: 75,
    hanzi: '旱',
    title: 'A Grande Seca',
    subtitle: 'Quatro estações sem chuva ameaçam os celeiros da capital',
    rewardRelic: 'selo_anistia',
    failPact: 'cicatriz_seca',
    victoryBonus: { povo: 8, ceu: 5 },
    stages: [
      {
        id: 'trial_seca_1',
        characterId: 'campones',
        eventTitle: 'Provação · A Grande Seca',
        prompt: 'As rachaduras dos campos engolem os arados. Os aldeões pedem a abertura imediata dos celeiros secretos da corte.',
        left: {
          label: 'Guardar o grão para a capital',
          effects: { povo: -10, tesouro: 6 },
          progressDelta: 12,
        },
        right: {
          label: 'Abrir os celeiros às províncias',
          effects: { povo: 10, tesouro: -10 },
          progressDelta: 26,
        },
      },
      {
        id: 'trial_seca_2',
        characterId: 'astrologo',
        eventTitle: 'Provação · A Grande Seca',
        prompt: 'Os monges exigem um jejum solene no Altar da Terra para aplacar o sol implacável.',
        left: {
          label: 'Ordenar canais em vez de preces',
          effects: { ceu: -8, tesouro: -6, povo: 6 },
          progressDelta: 24,
        },
        right: {
          label: 'Cumprir o rito sob o sol ardente',
          effects: { ceu: 8, povo: -4 },
          progressDelta: 18,
        },
      },
      {
        id: 'trial_seca_3',
        characterId: 'mercador',
        eventTitle: 'Provação · A Grande Seca',
        prompt: 'Barcas carregadas de arroz do sul chegam ao porto — mas os mercadores triplicaram o preço.',
        left: {
          label: 'Confiscar a carga pela lei',
          effects: { povo: 8, tesouro: 4, exercito: -6 },
          progressDelta: 20,
        },
        right: {
          label: 'Pagar a prata e garantir entregas',
          effects: { tesouro: -12, povo: 8 },
          progressDelta: 28,
        },
      },
      {
        id: 'trial_seca_4',
        characterId: 'chanceler',
        eventTitle: 'Provação · A Grande Seca',
        prompt: 'Nuvens escuras despontam a oeste. Falta decidir quem reconstrói primeiro os diques antes da tempestade.',
        left: {
          label: 'Convocar camponeses sem pagar',
          effects: { povo: -8, tesouro: 6 },
          progressDelta: 14,
        },
        right: {
          label: 'Empregar soldados e pagar ração dupla',
          effects: { exercito: -6, tesouro: -6, povo: 8 },
          progressDelta: 26,
        },
      },
    ],
  },
  {
    id: 'trial_cerco',
    triggerYear: 175,
    hanzi: '圍',
    title: 'Cerco da Capital',
    subtitle: 'Tambores de guerra ecoam além das muralhas exteriores',
    rewardRelic: 'espada_imperial',
    failPact: 'cicatriz_cerco',
    victoryBonus: { exercito: 8, ceu: 5 },
    stages: [
      {
        id: 'trial_cerco_1',
        characterId: 'general',
        eventTitle: 'Provação · Cerco da Capital',
        prompt: 'Batedores inimigos queimam as aldeias vizinhas. Fechar os portões agora deixa milhares de fora.',
        left: {
          label: 'Selar os portões imediatamente',
          effects: { exercito: 8, povo: -10 },
          progressDelta: 22,
        },
        right: {
          label: 'Acolher os refugiados até o crepúsculo',
          effects: { povo: 8, exercito: -8 },
          progressDelta: 18,
        },
      },
      {
        id: 'trial_cerco_2',
        characterId: 'eunuco',
        eventTitle: 'Provação · Cerco da Capital',
        prompt: 'Um espião oferece o mapa dos túneis de suprimento inimigos em troca de ouro do palácio.',
        left: {
          label: 'Executar o traidor como exemplo',
          effects: { ceu: 6, exercito: -4 },
          progressDelta: 14,
        },
        right: {
          label: 'Pagar o ouro e incendiar o acampamento',
          effects: { tesouro: -10, exercito: 10 },
          progressDelta: 28,
        },
      },
      {
        id: 'trial_cerco_3',
        characterId: 'emissario',
        eventTitle: 'Provação · Cerco da Capital',
        prompt: 'O comandante do cerco propõe uma trégua se o trono enviar prata e seda como tributo.',
        left: {
          label: 'Rasgar a carta e soar os tambores',
          effects: { exercito: 6, povo: -6 },
          progressDelta: 24,
        },
        right: {
          label: 'Ganhar tempo fingindo negociar',
          effects: { tesouro: -6, ceu: -4 },
          progressDelta: 20,
        },
      },
      {
        id: 'trial_cerco_4',
        characterId: 'general',
        eventTitle: 'Provação · Cerco da Capital',
        prompt: 'A muralha norte treme sob os aríetes. É o momento de romper o cerco ao amanhecer.',
        left: {
          label: 'Manter a linha defensiva',
          effects: { exercito: -8, ceu: 4 },
          progressDelta: 16,
        },
        right: {
          label: 'Liderar a carga de cavalaria',
          effects: { exercito: 8, tesouro: -8 },
          progressDelta: 28,
        },
      },
    ],
  },
  {
    id: 'trial_palacio',
    triggerYear: 275,
    hanzi: '諜',
    title: 'Conspiração do Palácio Interior',
    subtitle: 'Sussurros e selos falsos correm pelos pavilhões de seda',
    rewardRelic: 'mapa_estrelas',
    failPact: 'cicatriz_intriga',
    victoryBonus: { ceu: 8, tesouro: 5 },
    stages: [
      {
        id: 'trial_palacio_1',
        characterId: 'imperatriz',
        eventTitle: 'Provação · Conspiração',
        prompt: 'Um decreto com o seu selo circulou à meia-noite ordenando a troca da guarda do palácio.',
        left: {
          label: 'Manter silêncio e vigiar a corte',
          effects: { ceu: -6, tesouro: 4 },
          progressDelta: 16,
        },
        right: {
          label: 'Trocar os lacres e interrogar os guardas',
          effects: { ceu: 6, exercito: -8 },
          progressDelta: 26,
        },
      },
      {
        id: 'trial_palacio_2',
        characterId: 'eunuco',
        eventTitle: 'Provação · Conspiração',
        prompt: 'Encontraram veneno de jade em pó nas cozinhas reais. Os suspeitos apontam uns para os outros.',
        left: {
          label: 'Prender toda a ala dos eunucos',
          effects: { tesouro: -8, ceu: 6 },
          progressDelta: 24,
        },
        right: {
          label: 'Trocar os provadores discretamente',
          effects: { tesouro: -4, povo: -4 },
          progressDelta: 16,
        },
      },
      {
        id: 'trial_palacio_3',
        characterId: 'chanceler',
        eventTitle: 'Provação · Conspiração',
        prompt: 'Uma carta cifrada revela que um ministro veterano negocia com um príncipe exilado.',
        left: {
          label: 'Poupar o ministro pela velha amizade',
          effects: { ceu: -8, povo: 6 },
          progressDelta: 12,
        },
        right: {
          label: 'Confiscar as cartas e expor o golpe',
          effects: { ceu: 8, exercito: -6 },
          progressDelta: 28,
        },
      },
      {
        id: 'trial_palacio_4',
        characterId: 'astrologo',
        eventTitle: 'Provação · Conspiração',
        prompt: 'Na audiência final, toda a corte aguarda seu veredito diante do trono de dragão.',
        left: {
          label: 'Conceder anistia para pacificar a corte',
          effects: { povo: 6, exercito: -6 },
          progressDelta: 18,
        },
        right: {
          label: 'Julgar os cabecilhas em praça aberta',
          effects: { ceu: 8, povo: -4, tesouro: 4 },
          progressDelta: 26,
        },
      },
    ],
  },
  {
    id: 'trial_armada',
    triggerYear: 355,
    hanzi: '艦',
    title: 'Armada Estrangeira',
    subtitle: 'Velas desconhecidas bloqueiam a foz do rio imperial',
    rewardRelic: 'cofre_seda',
    failPact: 'cicatriz_tributo',
    victoryBonus: { tesouro: 8, povo: 5 },
    stages: [
      {
        id: 'trial_armada_1',
        characterId: 'mercador',
        eventTitle: 'Provação · Armada Estrangeira',
        prompt: 'Canhões estrangeiros disparam salvas de intimidação. Os capitães exigem monopólio nos portos.',
        left: {
          label: 'Fechar o porto e evacuar a costa',
          effects: { tesouro: -10, povo: 6 },
          progressDelta: 18,
        },
        right: {
          label: 'Receber os oficiais para avaliar sua força',
          effects: { ceu: -4, tesouro: 4 },
          progressDelta: 24,
        },
      },
      {
        id: 'trial_armada_2',
        characterId: 'emissario',
        eventTitle: 'Provação · Armada Estrangeira',
        prompt: 'Os almirantes oferecem cessar o bloqueio se a corte entregar prata anual por dez anos.',
        left: {
          label: 'Pagar a primeira parcela para ganhar paz',
          effects: { tesouro: -12, exercito: 4 },
          progressDelta: 14,
        },
        right: {
          label: 'Propor troca limitada de chá e porcelana',
          effects: { tesouro: 6, ceu: -6 },
          progressDelta: 26,
        },
      },
      {
        id: 'trial_armada_3',
        characterId: 'general',
        eventTitle: 'Provação · Armada Estrangeira',
        prompt: 'Engenheiros da corte concluíram juncos incendiários para atacar a armada na maré baixa.',
        left: {
          label: 'Manter apenas baterias na margem',
          effects: { exercito: -4, tesouro: -4 },
          progressDelta: 16,
        },
        right: {
          label: 'Lançar os brulotes sob o nevoeiro',
          effects: { exercito: -8, tesouro: -6, ceu: 8 },
          progressDelta: 28,
        },
      },
      {
        id: 'trial_armada_4',
        characterId: 'chanceler',
        eventTitle: 'Provação · Armada Estrangeira',
        prompt: 'Com a maré virando, é preciso selar os termos finais do porto imperial.',
        left: {
          label: 'Ceder um ancoradouro isolado sob vigília',
          effects: { tesouro: 8, ceu: -6 },
          progressDelta: 22,
        },
        right: {
          label: 'Impor tarifas imperiais e escolta própria',
          effects: { tesouro: 6, exercito: -6, povo: 4 },
          progressDelta: 26,
        },
      },
    ],
  },
];

export const ERA_TRIAL_BY_ID = Object.fromEntries(ERA_TRIALS.map((t) => [t.id, t]));

export function getTrialStageCard(trialId, stageIndex = 0) {
  const trial = ERA_TRIAL_BY_ID[trialId];
  if (!trial) return null;
  const stage = trial.stages[stageIndex];
  if (!stage) return null;
  return {
    ...stage,
    isFollowUpOnly: true,
    isTrialCard: true,
    trialId: trial.id,
    stageIndex,
    totalStages: trial.stages.length,
    trialTitle: trial.title,
    trialHanzi: trial.hanzi,
  };
}

export const COURT_AUDIENCE_ACTIONS = {
  acalmar: {
    id: 'acalmar',
    hanzi: '安',
    label: 'Acalmar',
    hint: '+2 lealdade · −5 Tesouro',
    loyaltyDelta: 2,
    effects: { tesouro: -5 },
  },
  favor: {
    id: 'favor',
    hanzi: '恩',
    label: 'Pedir Favor',
    hint: 'Exige lealdade +2 · −1 lealdade',
    requiresLoyalty: 2,
    loyaltyDelta: -1,
    effects: {},
  },
  expurgar: {
    id: 'expurgar',
    hanzi: '斥',
    label: 'Expurgar',
    hint: 'Encerra conspiração · −6 Céu',
    loyaltyResetTo: 0,
    effects: { ceu: -6 },
  },
};

export function pickRandomUnique(list, count, rng = Math.random) {
  const pool = [...list];
  const out = [];
  const target = Math.min(count, pool.length);
  for (let i = 0; i < target; i += 1) {
    const idx = Math.max(0, Math.min(pool.length - 1, Math.floor(rng() * pool.length)));
    out.push(pool.splice(idx, 1)[0]);
  }
  return out;
}

export function pickHeirCandidates(rng = Math.random) {
  return pickRandomUnique(HEIR_ARCHETYPE_LIST, 3, rng);
}

export function pickReignVows(rng = Math.random) {
  return pickRandomUnique(REIGN_VOW_LIST, 3, rng);
}

export function pickRandomRelic(ownedIds = [], rng = Math.random) {
  const owned = new Set(Array.isArray(ownedIds) ? ownedIds : []);
  const available = RELIC_LIST.filter((r) => !owned.has(r.id));
  if (available.length === 0) return null;
  const idx = Math.max(0, Math.min(available.length - 1, Math.floor(rng() * available.length)));
  return available[idx].id;
}

export function getAdvisorFavorEffects(advisorId) {
  switch (advisorId) {
    case 'mercador':
      return { stats: { tesouro: 10 }, grantRelic: null, note: 'O Mercador Chen abriu um crédito de seda (+10 Tesouro).' };
    case 'campones':
      return { stats: { povo: 10 }, grantRelic: null, note: 'A Anciã Mei apaziguou os camponeses (+10 Povo).' };
    case 'general':
      return { stats: { exercito: 10 }, grantRelic: null, note: 'O General Zhao reuniu tropas fiéis (+10 Exército).' };
    case 'astrologo':
      return { stats: { ceu: 6 }, grantRelic: null, starMapTurns: 2, note: 'Mestre Lin leu os astros (+6 Céu · visão por 2 cartas).' };
    case 'chanceler':
      return { stats: { ceu: 5, tesouro: 5 }, grantRelic: null, note: 'O Chanceler Li negociou com a corte (+5 Céu, +5 Tesouro).' };
    case 'imperatriz':
      return { stats: { ceu: 5, povo: 5 }, grantRelic: null, note: 'A Consorte Zhen serenou o palácio (+5 Céu, +5 Povo).' };
    case 'eunuco':
      return { stats: { tesouro: 6, exercito: 4 }, grantRelic: null, note: 'Lorde Wei moveu os arquivos secretos (+6 Tesouro, +4 Exército).' };
    case 'emissario':
      return { stats: { ceu: 4, tesouro: 6 }, grantRelic: null, note: 'Batu firmou uma trégua fronteiriça (+4 Céu, +6 Tesouro).' };
    default:
      return { stats: { ceu: 5 }, grantRelic: null, note: 'O conselheiro respondeu ao seu chamado (+5 Céu).' };
  }
}
