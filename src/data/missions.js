export const MISSIONS = [
  {
    id: 'm_reign_15',
    hanzi: '壽',
    title: 'Reinar por 15 Anos',
    check: (state) => state.year >= 15,
    progressText: (state) => `${Math.min(state.year, 15)}/15 anos`,
  },
  {
    id: 'm_reign_35',
    hanzi: '延',
    title: 'Imperador Longevo',
    check: (state) => state.year >= 35,
    progressText: (state) => `${Math.min(state.year, 35)}/35 anos`,
  },
  {
    id: 'm_great_wall',
    hanzi: '城',
    title: 'Erguer a Grande Muralha',
    dynasties: ['ming', 'qin'],
    check: (state) => state.flags.includes('muralha_erguida'),
    progressText: (state) => (state.flags.includes('muralha_erguida') ? 'Feito' : 'Em decreto'),
  },
  {
    id: 'm_keju',
    hanzi: '科',
    title: 'Instituir Exames Imperiais',
    dynasties: ['tang', 'yuan'],
    check: (state) => state.flags.includes('exames_keju'),
    progressText: (state) => (state.flags.includes('exames_keju') ? 'Feito' : 'Em decreto'),
  },
  {
    id: 'm_silk_road',
    hanzi: '絲',
    title: 'Abrir a Rota da Seda',
    dynasties: ['han'],
    check: (state) => state.flags.includes('rota_aberta'),
    progressText: (state) => (state.flags.includes('rota_aberta') ? 'Feito' : 'Em decreto'),
  },
  {
    id: 'm_calendar',
    hanzi: '曆',
    title: 'Reformar o Calendário',
    dynasties: ['tang', 'ming', 'yuan'],
    check: (state) => state.flags.includes('calendario_reformado'),
    progressText: (state) => (state.flags.includes('calendario_reformado') ? 'Feito' : 'Em decreto'),
  },
  {
    id: 'm_dikes',
    hanzi: '堤',
    title: 'Reforçar Diques do Rio',
    check: (state) => state.flags.includes('diques_reforcados'),
    progressText: (state) => (state.flags.includes('diques_reforcados') ? 'Feito' : 'Em decreto'),
  },
  {
    id: 'm_three_decrees',
    hanzi: '律',
    title: 'Promulgar 3 Decretos',
    check: (state) => state.flags.length >= 3,
    progressText: (state) => `${Math.min(state.flags.length, 3)}/3 decretos`,
  },
  {
    id: 'm_survive_crisis',
    hanzi: '危',
    title: 'Superar uma Crise Crítica',
    check: (state, activeCrises = []) =>
      Boolean(state.hadCriticalCrisis) && activeCrises.length === 0,
    progressText: (state, activeCrises = []) =>
      state.hadCriticalCrisis
        ? activeCrises.length > 0
          ? 'Em crise'
          : 'Superada'
        : 'Aguardando',
  },
  {
    id: 'm_perfect_balance',
    hanzi: '和',
    title: 'Harmonia dos Quatro Pilares',
    check: (state) =>
      state.turn >= 4 &&
      Object.values(state.stats || {}).every((val) => val >= 40 && val <= 60),
    progressText: (state) => {
      const balanced = Object.values(state.stats || {}).filter(
        (val) => val >= 40 && val <= 60
      ).length;
      return `${balanced}/4 · T${Math.min(state.turn, 4)}/4`;
    },
  },
  {
    id: 'm_prosperous_treasury',
    hanzi: '庫',
    title: 'Cofres Prósperos',
    check: (state) => state.stats.tesouro >= 70 && state.stats.tesouro < 100,
    progressText: (state) => `Tesouro ${Math.round(state.stats.tesouro)}/70`,
  },
  {
    id: 'm_mandate_favor',
    hanzi: '恩',
    title: 'Favor dos Céus',
    check: (state) => state.stats.ceu >= 70 && state.stats.ceu < 100,
    progressText: (state) => `Céu ${Math.round(state.stats.ceu)}/70`,
  },
  {
    id: 'm_new_dynasty',
    hanzi: '朝',
    title: 'Alcançar Nova Dinastia',
    check: (state) => Boolean(state.dynastyChanged),
    progressText: (state) => `${Math.min(state.dynastyYear ?? 1, 400)}/400`,
  },
  {
    id: 'm_ming_fleet',
    hanzi: '舟',
    title: 'Frota do Tesouro',
    dynasties: ['ming'],
    check: (state) => state.flags.includes('frota_tesouro'),
    progressText: (state) => (state.flags.includes('frota_tesouro') ? 'Feito' : 'Em decreto'),
  },
  {
    id: 'm_qin_terracotta',
    hanzi: '俑',
    title: 'Exército de Terracota',
    dynasties: ['qin'],
    check: (state) => state.flags.includes('exercito_terracota'),
    progressText: (state) => (state.flags.includes('exercito_terracota') ? 'Feito' : 'Em decreto'),
  },
  {
    id: 'm_song_jiaozi',
    hanzi: '鈔',
    title: 'Papel-Moeda Jiaozi',
    dynasties: ['song'],
    check: (state) => state.flags.includes('moeda_jiaozi'),
    progressText: (state) => (state.flags.includes('moeda_jiaozi') ? 'Feito' : 'Em decreto'),
  },
];

const MISSION_BY_ID = new Map(MISSIONS.map((mission) => [mission.id, mission]));

export function getMissionById(id) {
  return MISSION_BY_ID.get(id) ?? null;
}

export function refillActiveMissions(
  activeIds = [],
  completedIds = [],
  dynastyId = null,
  count = 3
) {
  const completedSet = new Set(Array.isArray(completedIds) ? completedIds : []);
  const nextActive = [];
  const seen = new Set();

  for (const id of Array.isArray(activeIds) ? activeIds : []) {
    if (nextActive.length >= count) break;
    const mission = MISSION_BY_ID.get(id);
    if (!mission || completedSet.has(id) || seen.has(id)) continue;
    nextActive.push(id);
    seen.add(id);
  }

  if (nextActive.length >= count) {
    return nextActive;
  }

  // Prioritize dynasty-matching missions first, then general pool
  const eligible = MISSIONS.filter((mission) => {
    if (completedSet.has(mission.id) || seen.has(mission.id)) return false;
    if (
      Array.isArray(mission.dynasties) &&
      mission.dynasties.length > 0 &&
      dynastyId &&
      !mission.dynasties.includes(dynastyId)
    ) {
      return false;
    }
    return true;
  });

  const dynastySpecific = eligible.filter(
    (m) => Array.isArray(m.dynasties) && m.dynasties.includes(dynastyId)
  );
  const general = eligible.filter(
    (m) => !Array.isArray(m.dynasties) || m.dynasties.length === 0
  );

  for (const candidate of [...dynastySpecific, ...general]) {
    if (nextActive.length >= count) break;
    if (!seen.has(candidate.id)) {
      nextActive.push(candidate.id);
      seen.add(candidate.id);
    }
  }

  return nextActive;
}
