// =============================================================================
// DIRETOR NARRATIVO — Mandato dos Céus (天命)
// Gerencia atos dinásticos, estações, lealdade da corte, ecos de decisões,
// herança entre reinados, epíteto póstumo, crônica e diplomacia vizinha.
// Módulo 100% puro e determinístico (sem DOM).
// =============================================================================

export const DYNASTY_ACTS = [
  { id: 'fundacao', minYear: 1, maxYear: 80, numeral: 'I', hanzi: '肇', label: 'Fundação', fullLabel: 'Ato I · Fundação' },
  { id: 'apogeu', minYear: 81, maxYear: 220, numeral: 'II', hanzi: '盛', label: 'Apogeu', fullLabel: 'Ato II · Apogeu' },
  { id: 'intriga', minYear: 221, maxYear: 330, numeral: 'III', hanzi: '變', label: 'Intriga', fullLabel: 'Ato III · Intriga' },
  { id: 'crepusculo', minYear: 331, maxYear: 400, numeral: 'IV', hanzi: '暮', label: 'Crepúsculo', fullLabel: 'Ato IV · Crepúsculo' },
];

export const SEASONS = [
  { id: 'primavera', hanzi: '春', label: 'Primavera', tone: 'spring' },
  { id: 'verao', hanzi: '夏', label: 'Verão', tone: 'summer' },
  { id: 'outono', hanzi: '秋', label: 'Outono', tone: 'autumn' },
  { id: 'inverno', hanzi: '冬', label: 'Inverno', tone: 'winter' },
];

export const ADVISOR_PILLARS = {
  astrologo: ['ceu'],
  campones: ['povo'],
  general: ['exercito'],
  mercador: ['tesouro'],
  chanceler: ['ceu', 'tesouro'],
  imperatriz: ['ceu', 'povo'],
  eunuco: ['tesouro', 'exercito'],
  emissario: ['tesouro', 'ceu'],
};

const ADVISOR_DISPLAY = {
  astrologo: 'Astrólogo',
  campones: 'Anciã',
  general: 'General',
  mercador: 'Mercador',
  chanceler: 'Chanceler',
  imperatriz: 'Imperatriz',
  eunuco: 'Eunuco',
  emissario: 'Emissário',
};

export const INITIAL_COURT_LOYALTY = {
  astrologo: 0,
  campones: 0,
  general: 0,
  mercador: 0,
  chanceler: 0,
  imperatriz: 0,
  eunuco: 0,
  emissario: 0,
};

export const DIPLOMACY_NATIONS = [
  { id: 'Japão', hanzi: '日', label: 'Japão' },
  { id: 'Coreia', hanzi: '韓', label: 'Coreia' },
  { id: 'Mongóis', hanzi: '蒙', label: 'Mongóis' },
  { id: 'Rússia', hanzi: '俄', label: 'Rússia' },
  { id: 'Tibete', hanzi: '藏', label: 'Tibete' },
  { id: 'Vietnã', hanzi: '越', label: 'Vietnã' },
  { id: 'Portugal', hanzi: '葡', label: 'Portugal' },
  { id: 'Holanda', hanzi: '荷', label: 'Holanda' },
  { id: 'Inglaterra', hanzi: '英', label: 'Inglaterra' },
];

const VALID_NATION_IDS = new Set(DIPLOMACY_NATIONS.map((n) => n.id));
const MAX_NARRATIVE_TAGS = 12;
const MAX_HIGHLIGHTS = 4;

const TAG_PATTERNS = {
  guerra: /guerra|batalha|invad|cerco|mobiliz|atacar|tropas|cavalaria|muralha|frota de guerra|canh[oõ]es/i,
  diplomacia: /alian[cç]a|pacto|tratado|emiss[aá]rio|embaixad|paz|mediad|acordo|selar|negociar/i,
  comercio: /com[eé]rcio|feira|mercador|prata|seda|porcelana|ch[aá]|rota|porto|caravana|alf[aâ]ndega|navio/i,
  reforma: /reforma|exame|keju|escola|academia|calend[aá]rio|lei|c[oó]digo|canal|dique|observat[oó]rio|imprim/i,
  povo: /povo|aldeia|colheita|arroz|celeiro|aliviar|imposto|perd[aã]o|escola|medicina|hospital|fome/i,
  rigor: /punir|exigir|fechar|proibir|impor|for[cç]ar|executar|censur|queimar|demolir|cortar/i,
  misticismo: /templo|monge|sutra|rito|ceu|c[eé]u|estrela|cometa|eclipse|press[aá]gio|or[aá]culo|budis/i,
  luxo: /banquete|festival|jardim|pal[aá]cio|ouro|joia|festa|opera|ópera|poema|pintura/i,
};

const TAG_ECHO_LABELS = {
  guerra: 'Eco de suas campanhas militares',
  diplomacia: 'Eco de sua diplomacia passada',
  comercio: 'Eco das rotas abertas pelo trono',
  reforma: 'Eco das reformas da corte',
  povo: 'Eco de sua clemência popular',
  rigor: 'Eco da mão firme do império',
  misticismo: 'Eco dos ritos celestiais passados',
  luxo: 'Eco do esplendor palaciano',
};

const ACT_PATTERNS = {
  fundacao: /funda[cç]|unifica|edito|estrada|canal|dique|moeda|escrita|muralha|escola|c[oó]digo|col[oô]nia|leis|comenda/i,
  apogeu: /rota|seda|frota|porcelana|observat[oó]rio|academia|festival|banquete|poeta|pintura|tipografia|jardim|biblioteca|embaixad|com[eé]rcio/i,
  intriga: /eunuco|intriga|consorte|rivalidade|tribunal|guarda|atentado|motim|trai[cç]|corrup|seita|suborn|impost/i,
  crepusculo: /crep[uú]sculo|revolta|levante|cerco|fome|seca|peste|colapso|invas[aã]o|queda|batalha naval|turbantes|horda|b[aá]rbar/i,
};

const SEASON_PATTERNS = {
  primavera: /primavera|plant|semea|pe[oô]nia|festival|casamento|jardim|flores/i,
  verao: /ver[aã]o|enchente|cheia|mon[cç]|tuf[aã]o|tempestade|inunda|chuva|dil[uú]vio|calor|selva/i,
  outono: /outono|colheita|celebr|gr[aã]o|celeiro|ca[cç]a|tributo|com[eé]rcio|feira/i,
  inverno: /inverno|neve|gelo|frio|seca|fome|estiagem|escassez|geada|frio extremo/i,
};

const HOSTILE_CHOICE_RE = /recusar|negar|barrar|fechar|atacar|invadir|mobilizar|punir|exigir|for[cç]ar|demolir|responder com baterias|copiar o molde|queimar/i;
const FRIENDLY_CHOICE_RE = /acolher|aceitar|abrir|firmar|negociar|celebrar|apoiar|conceder|reduzir|partilhar|permitir|assinar|estimar|proteger|pacto|alian[cç]a|arrendar|emitir/i;

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

export function getDynastyAct(dynastyYear = 1) {
  const y = Number.isFinite(dynastyYear) ? Math.max(1, dynastyYear) : 1;
  for (const act of DYNASTY_ACTS) {
    if (y >= act.minYear && y <= act.maxYear) return act;
  }
  return DYNASTY_ACTS[DYNASTY_ACTS.length - 1];
}

export function getSeasonForTurn(turn = 0, year = 1) {
  const t = Number.isFinite(turn) ? Math.max(0, Math.floor(turn)) : 0;
  const y = Number.isFinite(year) ? Math.max(1, Math.floor(year)) : 1;
  return SEASONS[(t + y - 1) % SEASONS.length];
}

export function normalizeCourtLoyalty(raw) {
  const out = { ...INITIAL_COURT_LOYALTY };
  if (!raw || typeof raw !== 'object') return out;
  for (const key of Object.keys(out)) {
    const v = raw[key];
    if (Number.isFinite(v)) {
      out[key] = clamp(Math.round(v), -3, 3);
    }
  }
  return out;
}

export function getAdvisorMood(loyaltyValue = 0) {
  if (loyaltyValue >= 2) return 'leal';
  if (loyaltyValue <= -2) return 'ressentido';
  return 'neutro';
}

export function updateCourtLoyalty(currentLoyalty, characterId, effectiveEffects = {}) {
  const next = normalizeCourtLoyalty(currentLoyalty);
  if (!characterId || !(characterId in ADVISOR_PILLARS)) return next;

  const aligned = ADVISOR_PILLARS[characterId];
  let sum = 0;
  for (const pillar of aligned) {
    sum += effectiveEffects?.[pillar] ?? 0;
  }

  if (sum > 0) {
    next[characterId] = clamp(next[characterId] + 1, -3, 3);
  } else if (sum < 0) {
    next[characterId] = clamp(next[characterId] - 1, -3, 3);
  }
  return next;
}

export function extractNarrativeTags(card, choice) {
  const text = `${card?.eventTitle || ''} ${card?.prompt || ''} ${choice?.label || ''}`;
  const found = [];
  for (const [tag, regex] of Object.entries(TAG_PATTERNS)) {
    if (regex.test(text)) found.push(tag);
  }
  return found;
}

export function mergeNarrativeTags(existingTags = [], newTags = []) {
  const list = Array.isArray(existingTags)
    ? existingTags.filter((t) => typeof t === 'string')
    : [];
  const next = [...list];
  for (const tag of newTags) {
    const idx = next.indexOf(tag);
    if (idx !== -1) next.splice(idx, 1);
    next.push(tag);
  }
  return next.slice(-MAX_NARRATIVE_TAGS);
}

export function computeStoryWeightMultiplier(card, state = {}, season = null) {
  if (!card) return 1;
  let mul = 1;
  const text = `${card.eventTitle || ''} ${card.prompt || ''}`;

  // 1. Dynasty Act pacing
  const act = getDynastyAct(state?.dynastyYear ?? 1);
  if (ACT_PATTERNS[act.id]?.test(text)) {
    mul *= 1.55;
  }

  // 2. Seasonal resonance
  const activeSeason = season || getSeasonForTurn(state?.turn ?? 0, state?.year ?? 1);
  if (SEASON_PATTERNS[activeSeason.id]?.test(text)) {
    mul *= 1.35;
  }

  // 3. Court advisor affinity arc
  const loyalty = normalizeCourtLoyalty(state?.courtLoyalty);
  const advisorVal = loyalty[card.characterId] ?? 0;
  if (advisorVal <= -2 && /golpe|motim|crise|revolta|intriga|trai|recus|amea|insubord/i.test(text)) {
    mul *= 1.4;
  } else if (advisorVal >= 2 && /alian[cç]|paz|com[eé]rcio|reforma|festa|festival|prosper|ouro/i.test(text)) {
    mul *= 1.3;
  }

  // 4. Narrative echo from prior choices
  const tags = Array.isArray(state?.narrativeTags) ? state.narrativeTags : [];
  if (tags.length > 0) {
    const recent = new Set(tags.slice(-6));
    for (const [tag, regex] of Object.entries(TAG_PATTERNS)) {
      if (recent.has(tag) && regex.test(text)) {
        mul *= 1.35;
        break;
      }
    }
  }

  return mul;
}

export function getCardEchoHint(card, state = {}) {
  if (!card) return null;
  const loyalty = normalizeCourtLoyalty(state?.courtLoyalty);
  const advisorVal = loyalty[card.characterId] ?? 0;
  const advisorName = ADVISOR_DISPLAY[card.characterId];
  if (advisorVal <= -2 && advisorName) {
    return `${advisorName} ressentido`;
  }
  if (advisorVal >= 2 && advisorName) {
    return `${advisorName} leal`;
  }

  const tags = Array.isArray(state?.narrativeTags) ? state.narrativeTags : [];
  if (tags.length > 0) {
    const text = `${card.eventTitle || ''} ${card.prompt || ''}`;
    for (let i = tags.length - 1; i >= Math.max(0, tags.length - 4); i -= 1) {
      const tag = tags[i];
      if (TAG_PATTERNS[tag]?.test(text) && TAG_ECHO_LABELS[tag]) {
        return TAG_ECHO_LABELS[tag];
      }
    }
  }
  return null;
}

export function buildSuccessionLegacyCard(previousEmperor, dynasty) {
  if (!previousEmperor || !previousEmperor.deathKey) return null;
  const prevName = previousEmperor.name || 'seu antecessor';
  const prevEpithet = previousEmperor.epithet ? `, ${previousEmperor.epithet}` : '';
  const causeText = (previousEmperor.deathTitle || 'a queda do trono').toLowerCase();
  const key = previousEmperor.deathKey;
  const dynName = dynasty?.name || previousEmperor.dynasty || 'Imperial';

  let char = 'chanceler';
  let prompt = `A corte ainda recorda o fim de ${prevName}${prevEpithet} (${causeText}). Qual será o primeiro sinal do seu reinado sobre ${dynName}?`;
  let left = { label: 'Restaurar a ordem antiga', effects: { ceu: 8, exercito: 6, povo: -4 } };
  let right = { label: 'Ouvir o clamor das ruas', effects: { povo: 10, tesouro: -6, ceu: 4 } };

  if (key.startsWith('exercito_')) {
    char = 'general';
    prompt = `As lanças que testemunharam a queda de ${prevName}${prevEpithet} agora aguardam em silêncio no pátio. Como conter a sombra militar?`;
    left = { label: 'Trocar o comando da guarda', effects: { exercito: -8, ceu: 8, tesouro: -4 } };
    right = { label: 'Recompensar os generais fiéis', effects: { exercito: 10, tesouro: -10, povo: 4 } };
  } else if (key.startsWith('povo_')) {
    char = 'campones';
    prompt = `Após o trágico fim de ${prevName}${prevEpithet}, famílias reúnem-se diante do portão sul temendo repetir os erros do passado.`;
    left = { label: 'Distribuir grãos dos celeiros', effects: { povo: 12, tesouro: -10 } };
    right = { label: 'Prometer justiça e trabalho', effects: { povo: 6, ceu: 6, exercito: 4 } };
  } else if (key.startsWith('tesouro_')) {
    char = 'mercador';
    prompt = `Os livros de conta deixados por ${prevName}${prevEpithet} ainda tiram o sono dos ministros. Como abrir o novo ciclo fiscal?`;
    left = { label: 'Cortar gastos do palácio', effects: { tesouro: 12, ceu: -4, povo: 4 } };
    right = { label: 'Reabrir as feiras imperiais', effects: { tesouro: 10, povo: 8, exercito: -4 } };
  } else if (key.startsWith('ceu_')) {
    char = 'astrologo';
    prompt = `Os sacerdotes purificam o altar após o destino de ${prevName}${prevEpithet}. Que rito deve consagrar seu primeiro ano?`;
    left = { label: 'Jejum e humildade real', effects: { ceu: 10, povo: 6, tesouro: -4 } };
    right = { label: 'Grande sacrifício ancestral', effects: { ceu: 12, tesouro: -10, exercito: 4 } };
  }

  return {
    id: `legacy_succession_${key}`,
    dynasties: dynasty?.id ? [dynasty.id] : undefined,
    eventTitle: `Herança de ${prevName}`,
    characterId: char,
    prompt,
    left,
    right,
    unique: true,
    isLegacyCard: true,
  };
}

export function recordReignHighlight(existing = [], card, choice, diplomacyOrigin = null) {
  const list = Array.isArray(existing) ? [...existing] : [];
  if (list.length >= MAX_HIGHLIGHTS || !card) return list;

  const addedFlags = Array.isArray(choice?.addFlags) ? choice.addFlags : [];
  let entry = null;
  if (addedFlags.length > 0 && card.eventTitle) {
    entry = card.eventTitle;
  } else if (diplomacyOrigin && VALID_NATION_IDS.has(diplomacyOrigin)) {
    entry = `Trato com ${diplomacyOrigin}`;
  } else if (card.eventTitle && !card.isLegacyCard && /_3$/.test(card.id || '')) {
    entry = card.eventTitle;
  }

  if (entry && !list.includes(entry)) {
    list.push(entry);
  }
  return list.slice(0, MAX_HIGHLIGHTS);
}

export function computeEmperorEpithet({
  years = 1,
  flags = [],
  statsProfile = {},
  diplomacyCount = 0,
  hadCriticalCrisis = false,
  deathCause = null,
}) {
  if (deathCause?.key === 'transicao_dinastica') return 'O Último do Ciclo';
  if (years <= 4) return 'O Breve';
  if (Array.isArray(flags) && flags.length >= 3) return 'O Construtor';
  if (diplomacyCount >= 3) return 'O Diplomata';
  if (years >= 40 && hadCriticalCrisis) return 'O Sobrevivente';
  if (years >= 45) return 'O Pacífico';

  const scores = [
    ['ceu', statsProfile?.ceu ?? 0, 'O Iluminado'],
    ['povo', statsProfile?.povo ?? 0, 'O Clemente'],
    ['exercito', statsProfile?.exercito ?? 0, 'O Mão de Ferro'],
    ['tesouro', statsProfile?.tesouro ?? 0, 'O Pródigo'],
  ];
  scores.sort((a, b) => b[1] - a[1]);
  if (scores[0][1] > 18) return scores[0][2];

  if (deathCause?.pillar === 'exercito') return 'O Sitiado';
  if (deathCause?.pillar === 'povo') return 'O Severo';
  if (deathCause?.pillar === 'ceu') return 'O Zeloso';
  if (deathCause?.pillar === 'tesouro') return 'O Opulento';
  return 'O Sereno';
}

export function buildChronicleSummary({ emperor, years = 1, epithet = '', highlights = [], flags = [] }) {
  const safeName = emperor?.name || 'O Soberano';
  const title = epithet ? `${safeName}, ${epithet}` : safeName;
  const yrLabel = `${years} ${years === 1 ? 'ano' : 'anos'}`;
  const cleanHighlights = Array.isArray(highlights) ? highlights.filter(Boolean).slice(0, 2) : [];

  if (cleanHighlights.length >= 2) {
    return `${title} reinou por ${yrLabel}, marcado por “${cleanHighlights[0]}” e “${cleanHighlights[1]}”.`;
  }
  if (cleanHighlights.length === 1) {
    return `${title} governou por ${yrLabel}, deixando gravado nos rolos “${cleanHighlights[0]}”.`;
  }
  if (Array.isArray(flags) && flags.length > 0) {
    return `${title} manteve o trono por ${yrLabel} sob ${flags.length} ${flags.length === 1 ? 'decreto imperial' : 'decretos imperiais'}.`;
  }
  return `${title} conduziu o império por ${yrLabel} entre ritos, silêncios e decisões da corte.`;
}

export function updateDiplomacyLog(currentLog = {}, card, choice, diplomacyOrigin = null) {
  const safeLog = currentLog && typeof currentLog === 'object' ? { ...currentLog } : {};
  if (!diplomacyOrigin || !VALID_NATION_IDS.has(diplomacyOrigin)) return safeLog;

  const prev = safeLog[diplomacyOrigin] || { encounters: 0, score: 0 };
  const label = choice?.label || '';
  let delta = 0;
  if (HOSTILE_CHOICE_RE.test(label)) delta = -1;
  else if (FRIENDLY_CHOICE_RE.test(label)) delta = 1;
  else if ((choice?.effects?.tesouro ?? 0) > 0 && (choice?.effects?.exercito ?? 0) <= 4) delta = 1;

  safeLog[diplomacyOrigin] = {
    encounters: (prev.encounters ?? 0) + 1,
    score: clamp((prev.score ?? 0) + delta, -3, 3),
    lastEvent: card?.eventTitle || prev.lastEvent || '',
  };
  return safeLog;
}

export function getDiplomacyStatus(entry) {
  if (!entry || !entry.encounters) {
    return { code: 'unknown', label: 'Desconhecido' };
  }
  if (entry.score >= 2) return { code: 'ally', label: 'Aliado' };
  if (entry.score <= -1) return { code: 'hostile', label: 'Hostil' };
  return { code: 'neutral', label: 'Neutro' };
}
