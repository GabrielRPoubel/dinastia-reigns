// =============================================================================
// ANALISADOR DETERMINÍSTICO DE CENAS E EVENTOS DA CAPITAL IMPERIAL
// Traduz crises ativas, decretos/bandeiras, atributos e a carta atual em
// efeitos visuais, diplomacia, severidade, faixa de evento e marcos urbanos.
// Zero aleatoriedade (sem Math.random).
// =============================================================================

const LOW_CRITICAL_CRISIS_KEYS = new Set([
  'povo_low',
  'exercito_low',
  'exercito_high',
  'ceu_low',
  'tesouro_low',
]);

const HIGH_TENSE_CRISIS_KEYS = new Set([
  'povo_high',
  'ceu_high',
  'tesouro_high',
]);

// --- Padrões Unicode-seguros para detecção de eventos no texto da carta ---

const RE_NEGATED_FIRE =
  /(?<!\p{L})sem\s+(?:um\s+único\s+|nenhum\s+)?(?:incêndi\p{L}*|incendia\p{L}*|chamas)(?!\p{L})|imunes?\s+(?:às|as)\s+chamas/iu;

const RE_FIRE =
  /(?<!\p{L})(?:incêndi\p{L}*|incendia\p{L}*|(?<!abrem\s|fórmulas\s+de\s)fogo(?!\s+(?:avisa|de\s+sinal))|chamas|em\s+chama|brulote\p{L}*|arde(?:m|u|ndo)?|queima(?:m|va|ram|ndo)?\s+(?:casas|bairros|armazéns|reservas|celeiros|arquivos|aldeias|florestas|cidades))(?!\p{L})/iu;

const RE_LOCUSTS =
  /(?<!\p{L})(?:gafanhoto\p{L}*|nuve(?:m|ns)\s+de\s+inseto\p{L}*)(?!\p{L})/iu;

const RE_FAMINE =
  /(?<!\p{L})(?:fome|famint\p{L}*|seca\p{L}*|estiagem|carestia|escassez\s+de\s+(?:grãos|trigo|arroz|alimentos|comida)|celeiros?\s+vazios?|colheita\p{L}*\s+(?:perdida\p{L}*|arruinada\p{L}*|fraca\p{L}*|fracass\p{L}*)|sem\s+(?:trigo|arroz|grãos|colheita|comida))(?!\p{L})/iu;

const RE_FLOOD =
  /(?<!\p{L})(?:enchente\p{L}*|inunda\p{L}*|transbord\p{L}*|alagament\p{L}*|alagad\p{L}*|cheias?(?!\s+de\b))(?!\p{L})|dique\p{L}*.{0,18}(?:romp|ced|arrebent)|(?:romp|arrebent)\p{L}*.{0,18}dique/iu;

const RE_STORM =
  /(?<!\p{L})(?:tempestad\p{L}*|tormenta\p{L}*|tuf[ãa]o|tuf[õo]es|furac[ãa]o|ventania\p{L}*|nevasca\p{L}*|ciclone|monç(?:ão|ões)|trov[ãa]o|trov[õo]es|relâmpago\p{L}*|chuvas?\s+(?:pesada\p{L}*|contínua\p{L}*|torrencial|torrenciais|forte\p{L}*|incessante\p{L}*)|vento\s+divino)(?!\p{L})/iu;

const RE_PLAGUE =
  /(?<!\p{L})(?:praga\p{L}*|peste|epidemia\p{L}*|contágio\p{L}*|quarentena|miasma\p{L}*|febre\s+(?:tropical|mortal|alta|negra|que\s+abate)|doença\s+(?:grave|mortal|que\s+se\s+espalha|se\s+espalha)|surto\p{L}*)(?!\p{L})/iu;

const RE_COMET =
  /(?<!\p{L})(?:cometa\p{L}*|estrela\s+errante|meteoro\p{L}*|bólido\p{L}*)(?!\p{L})/iu;

const RE_OMEN =
  /(?<!\p{L})(?:eclipse\p{L}*|presságio\p{L}*|mau\s+agouro|oráculo\p{L}*|sinal\s+celeste|sinais\s+celestes|fúria\s+do\s+céu|mandato\s+ameaçado|céu\s+avisa|terremoto\p{L}*|sismo\p{L}*)(?!\p{L})/iu;

const RE_COUP =
  /(?<!\p{L})(?:golpe\p{L}*|atentado\p{L}*|conspira\p{L}*|motim|traiç\p{L}*|usurpa\p{L}*|assassin\p{L}*|veneno|envenen\p{L}*|intriga\p{L}*|dep[ôo]r|deposto|abdica\p{L}*|dongchang|cervo\s+e\s+o\s+cavalo|turbantes\s+(?:amarelos|vermelhos)|sobrancelhas\s+vermelhas|revolta\p{L}*|rebeli[ãa]o|levante\p{L}*)(?!\p{L})/iu;

const RE_WAR =
  /(?<!\p{L})(?:guerra\p{L}*|cerco\p{L}*|invas[ãa]o|invadir\p{L}*|batalha\p{L}*|exército\p{L}*\s+(?:inimigo|rival|marchar|avanç)|tropas?\s+(?:inimiga\p{L}*|marcham|avançam|cercam)|saquei\p{L}*|emboscada\p{L}*|guarniç\p{L}*\s+(?:cercada|atacada|sob\s+ataque)|ataques?\s+(?:do|no|à|de|noturn|costeir|pelo)|campanha\s+(?:militar|do\s+norte)|piratas?\s+(?:wokou|do\s+mar|dos\s+mares)|corsário\p{L}*|arqueiros?\s+montados|cavaleiros?\s+(?:jurchen|xiongnu|mongóis)|artilharia|canh[õo]es\s+(?:abrem\s+fogo|ingleses)|forças?\s+armadas|bloquei\p{L}*\s+a\s+costa|resist[êe]ncia\s+fluvial|defesa\s+da\s+coreia|defesa\s+de\s+ningyuan|defesa\s+do\s+rio|passo\s+de\s+shanhai|muralha\p{L}*.{0,18}(?:ataque|cerco|inimig)|marcha\s+de\s+li\s+zicheng)(?!\p{L})/iu;

const RE_POVERTY =
  /(?<!\p{L})(?:pobreza|mendig\p{L}*|miseráve\p{L}*|miséria|falência|faliu|inflação|ruína|penúria|sem\s+soldo|cofres?\s+(?:vazios?|exaustos?|esgotados?)|notas?\s+(?:sem\s+valor|antigas|perdem\s+valor)|crise\s+(?:das\s+notas|fiscal|monetária)|esvaziam-se\s+os\s+cofres|bancos?\s+fech\p{L}*)(?!\p{L})/iu;

const RE_FESTIVAL =
  /(?<!\p{L})(?:festival|banquete\p{L}*|festa\p{L}*|festiv\p{L}*|celebra\p{L}*|lanternas?\s+(?:acesas?|coloridas?|de\s+papel|flutuant\p{L}*|no\s+céu)|fogos\s+de\s+artifício|óperas?\s+(?:zaju|populares|cheias)|torneios?\s+de\s+polo|peônias|dança\p{L}*|poetas?\s+da\s+corte|noites?\s+de\s+kaifeng|equinócio|solstício|ano\s+novo|esplendor\s+da\s+corte|jardins?\s+(?:de\s+xanadu|de\s+hangzhou|de\s+suzhou))(?!\p{L})/iu;

const RE_MARITIME_CONTEXT =
  /(?<!\p{L})(?:mar|mares|marítim\p{L}*|naval|navais|oceano|navio\p{L}*|barco\p{L}*|junco\p{L}*|frota\p{L}*|armada\p{L}*|porto\p{L}*|aport\p{L}*|desembarc\p{L}*|ancor\p{L}*|travessia|arquipélago|ilha\p{L}*|baía|litoral|costa|costeir\p{L}*|península|delta|estuário|foz|rio\s+vermelho|bạch\s+đằng|giao\s+châu|ningbo|yangzhou|cantão|mar\s+amarelo)(?!\p{L})/iu;

const RE_GENERIC_DIPLOMACY =
  /(?<!\p{L})(?:embaixador\p{L}*|embaixada\p{L}*|emissário\p{L}*|enviado\p{L}*|diplomat\p{L}*|diplomacia|tratado\p{L}*|aliança\p{L}*|tribut\p{L}*|caravana\p{L}*|séquito|audiência\s+diplomática)(?!\p{L})/iu;

// --- Regras de classificação de nações vizinhas (ordem de prioridade) ---

const DIPLOMACY_RULES = [
  // Potências marítimas europeias -> 'caravel'
  {
    pattern: /(?<!\p{L})(?:portugu[eê]s\p{L}*|macau|lisboa|folangji)(?!\p{L})/iu,
    type: 'caravel',
    origin: 'Portugal',
    ribbonHanzi: '葡舟',
    ribbonLabel: 'Naus de Portugal',
  },
  {
    pattern: /(?<!\p{L})(?:holand[eê]s\p{L}*|voc|formosa|penghu|amsterd[ãa])(?!\p{L})/iu,
    type: 'caravel',
    origin: 'Holanda',
    ribbonHanzi: '荷艦',
    ribbonLabel: 'Naus da Holanda',
  },
  {
    pattern: /(?<!\p{L})(?:ingl[eê]s\p{L}*|bocca\s+tigris|londres)(?!\p{L})/iu,
    type: 'caravel',
    origin: 'Inglaterra',
    ribbonHanzi: '英艦',
    ribbonLabel: 'Naus da Inglaterra',
  },
  // Vizinhos do Leste e Sudeste Asiático -> 'junk' (quando marítimo/fluvial) ou 'caravan'/'envoy'
  {
    pattern: /(?<!\p{L})(?:jap[ãa]o|japon[eê]s\p{L}*|wa|kent[oō]shi|hakata|xogunato|samurai\p{L}*|nara|kyoto)(?!\p{L})/iu,
    type: 'junk',
    origin: 'Japão',
    ribbonHanzi: '倭使',
    ribbonLabel: 'Embaixada do Japão',
    excludeIfOnlyPirate: /(?<!\p{L})wokou(?!\p{L})/iu,
  },
  {
    pattern: /(?<!\p{L})(?:coreia|corean\p{L}*|gojoseon|goguryeo|silla|goryeo|baekje|joseon|lelang|imjin)(?!\p{L})/iu,
    type: 'junk',
    landFallbackType: 'caravan',
    origin: 'Coreia',
    ribbonHanzi: '韓使',
    ribbonLabel: 'Emissários da Coreia',
  },
  {
    pattern: /(?<!\p{L})(?:vietn[ãa]|vietnamit\p{L}*|baiyue|au\s+lac|jiaozhi|annam|đại\s+việt|dai\s+viet|trưng|trung|nanyue|giao\s+châu)(?!\p{L})/iu,
    type: 'junk',
    landFallbackType: 'envoy',
    origin: 'Vietnã',
    ribbonHanzi: '越使',
    ribbonLabel: 'Enviados do Vietnã',
  },
  // Povos das estepes, norte, oeste e Rota da Seda -> 'caravan' ou 'envoy'
  {
    pattern: /(?<!\p{L})(?:rus'|r[uú]ssi\p{L}*|russa\p{L}*|amur|cossac\p{L}*|czar|sib[eé]ri\p{L}*)(?!\p{L})/iu,
    type: 'caravan',
    origin: 'Rússia',
    ribbonHanzi: '俄使',
    ribbonLabel: 'Caravana da Rússia',
  },
  {
    pattern: /(?<!\p{L})(?:xiongnu)(?!\p{L})/iu,
    type: 'caravan',
    origin: 'Xiongnu',
    ribbonHanzi: '匈奴',
    ribbonLabel: 'Enviados Xiongnu',
  },
  {
    pattern: /(?<!\p{L})(?:mong[oó]l\p{L}*|mong[oó]is|horda\s+de\s+ouro|altan\s+khan)(?!\p{L})/iu,
    type: 'caravan',
    origin: 'Mongóis',
    ribbonHanzi: '蒙使',
    ribbonLabel: 'Cavaleiros Mongóis',
  },
  {
    pattern: /(?<!\p{L})(?:tibet\p{L}*|tubo|qiang|lhasa)(?!\p{L})/iu,
    type: 'caravan',
    origin: 'Tibete',
    ribbonHanzi: '蕃使',
    ribbonLabel: 'Caravana do Tibete',
  },
  {
    pattern: /(?<!\p{L})(?:p[áa]rtia|partos?)(?!\p{L})/iu,
    type: 'caravan',
    origin: 'Pártia',
    ribbonHanzi: '安息',
    ribbonLabel: 'Caravana da Pártia',
  },
  {
    pattern: /(?<!\p{L})(?:sogdian\p{L}*)(?!\p{L})/iu,
    type: 'caravan',
    origin: 'Sogdiana',
    ribbonHanzi: '粟特',
    ribbonLabel: 'Caravana de Sogdiana',
  },
  {
    pattern: /(?<!\p{L})(?:veneza|marco\s+polo)(?!\p{L})/iu,
    type: 'caravan',
    origin: 'Veneza',
    ribbonHanzi: '威使',
    ribbonLabel: 'Emissário de Veneza',
  },
  {
    pattern: /(?<!\p{L})(?:daqin)(?!\p{L})/iu,
    type: 'envoy',
    origin: 'Daqin',
    ribbonHanzi: '大秦',
    ribbonLabel: 'Emissários de Daqin',
  },
  {
    pattern: /(?<!\p{L})(?:rota\s+da\s+seda|ferghana|khotan|tangut\p{L}*|jurchen)(?!\p{L})/iu,
    type: 'caravan',
    origin: 'Rota da Seda',
    ribbonHanzi: '絲路',
    ribbonLabel: 'Caravana da Seda',
  },
  {
    pattern: /(?<!\p{L})(?:papa|enviados\s+do\s+ocidente|jesu[ií]ta\p{L}*|astr[ôo]nomo\s+do\s+oeste)(?!\p{L})/iu,
    type: 'envoy',
    origin: 'Ocidente',
    ribbonHanzi: '西使',
    ribbonLabel: 'Enviados do Ocidente',
  },
];

function computeAvgStat(stats) {
  if (!stats || typeof stats !== 'object') return 50;
  const keys = ['ceu', 'povo', 'exercito', 'tesouro'];
  const values = keys
    .map((k) => Number(stats[k]))
    .filter((v) => Number.isFinite(v));
  if (values.length === 0) return 50;
  return values.reduce((sum, v) => sum + v, 0) / values.length;
}

function matchDiplomacyRule(text, fullContext) {
  if (!text) return null;
  for (const rule of DIPLOMACY_RULES) {
    if (!rule.pattern.test(text)) continue;
    // Evita classificar ataques piratas Wokou como diplomacia japonesa
    if (rule.excludeIfOnlyPirate && rule.excludeIfOnlyPirate.test(fullContext)) {
      if (!/(?<!\p{L})(?:jap[ãa]o|wa|kent[oō]shi|hakata|nara|kyoto|xogunato|embaixad|enviado)(?!\p{L})/iu.test(text)) {
        continue;
      }
    }
    let type = rule.type;
    if (rule.landFallbackType && !RE_MARITIME_CONTEXT.test(fullContext)) {
      type = rule.landFallbackType;
    }
    return {
      type,
      origin: rule.origin,
      ribbonHanzi: rule.ribbonHanzi,
      ribbonLabel: rule.ribbonLabel,
    };
  }
  return null;
}

function pickRibbon({ effects, diplomacyMeta, crisisKeys, stats, cardText }) {
  if (effects.fire) {
    return { hanzi: '火災', label: 'Incêndio Urbano', tone: 'fire' };
  }
  if (effects.plague) {
    return { hanzi: '瘟疫', label: 'Praga nos Bairros', tone: 'plague' };
  }
  if (effects.coup) {
    return { hanzi: '兵變', label: 'Sombra de Golpe', tone: 'danger' };
  }
  if (effects.war && crisisKeys.has('exercito_low')) {
    return { hanzi: '邊危', label: 'Fronteira Nua', tone: 'danger' };
  }
  if (effects.war) {
    return { hanzi: '烽火', label: 'Cerco às Muralhas', tone: 'danger' };
  }
  if (effects.famine && effects.locusts) {
    return { hanzi: '蝗旱', label: 'Seca e Gafanhotos', tone: 'famine' };
  }
  if (effects.locusts) {
    return { hanzi: '蝗災', label: 'Nuvem de Gafanhotos', tone: 'famine' };
  }
  if (effects.flood && effects.storm) {
    return { hanzi: '洪暴', label: 'Cheia e Tormenta', tone: 'flood' };
  }
  if (effects.flood) {
    return { hanzi: '水患', label: 'Cheia nos Canais', tone: 'flood' };
  }
  if (effects.storm) {
    return { hanzi: '暴風', label: 'Tormenta Imperial', tone: 'flood' };
  }
  if (effects.comet) {
    return { hanzi: '彗星', label: 'Cometa Presságio', tone: 'omen' };
  }
  if (effects.omen) {
    if (cardText && /(?<!\p{L})(?:terremoto\p{L}*|sismo\p{L}*)(?!\p{L})/iu.test(cardText)) {
      return { hanzi: '地震', label: 'Grande Terremoto', tone: 'omen' };
    }
    return { hanzi: '失象', label: 'Eclipse Celeste', tone: 'omen' };
  }
  if (effects.famine) {
    return { hanzi: '民怨', label: 'Fome e Clamor', tone: 'famine' };
  }
  if (effects.poverty) {
    return { hanzi: '庫竭', label: 'Cofres Exaustos', tone: 'famine' };
  }
  if (effects.diplomacy && diplomacyMeta) {
    return {
      hanzi: diplomacyMeta.ribbonHanzi,
      label: diplomacyMeta.ribbonLabel,
      tone: 'diplomacy',
    };
  }
  if (effects.diplomacy) {
    return { hanzi: '使節', label: 'Embaixada Estrangeira', tone: 'diplomacy' };
  }
  if (effects.festival) {
    if (crisisKeys.has('tesouro_high')) {
      return { hanzi: '金蠹', label: 'Luxo na Corte', tone: 'gold' };
    }
    if (crisisKeys.has('povo_high')) {
      return { hanzi: '眾沸', label: 'Fervor Popular', tone: 'gold' };
    }
    if (crisisKeys.has('ceu_high')) {
      return { hanzi: '祭盛', label: 'Zelo Sagrado', tone: 'gold' };
    }
    const avg = computeAvgStat(stats);
    return {
      hanzi: avg >= 68 ? '盛世' : '慶典',
      label: avg >= 68 ? 'Era de Esplendor' : 'Festival Imperial',
      tone: 'gold',
    };
  }
  return null;
}

/**
 * Analisa o estado atual do império e da carta em exibição para determinar
 * os efeitos visuais da capital, a diplomacia ativa, severidade, faixa e marcos.
 *
 * @param {object} params
 * @param {string} [params.dynastyId='han']
 * @param {number} [params.dynastyYear=1]
 * @param {object} [params.stats={}]
 * @param {string[]} [params.flags=[]]
 * @param {Array<{key: string, severity?: number}>} [params.activeCrises=[]]
 * @param {object|null} [params.currentCard=null]
 */
export function detectCapitalScene({
  dynastyId = 'han',
  dynastyYear = 1,
  stats = {},
  flags = [],
  activeCrises = [],
  currentCard = null,
} = {}) {
  const safeYear = Number.isFinite(Number(dynastyYear)) ? Number(dynastyYear) : 1;
  const flagSet = new Set(Array.isArray(flags) ? flags : []);
  const crisisKeys = new Set(
    Array.isArray(activeCrises)
      ? activeCrises.map((entry) => (typeof entry === 'string' ? entry : entry?.key)).filter(Boolean)
      : []
  );

  const cardTitle = typeof currentCard?.eventTitle === 'string' ? currentCard.eventTitle : '';
  const cardBody =
    typeof currentCard?.prompt === 'string'
      ? currentCard.prompt
      : typeof currentCard?.text === 'string'
        ? currentCard.text
        : '';
  const cardText = `${cardTitle} ${cardBody}`.trim();

  // --- Marcos permanentes derivados das bandeiras ---
  const landmarks = {
    greatWall: flagSet.has('muralha_erguida'),
    dikes: flagSet.has('diques_reforcados'),
    silkRoad: flagSet.has('rota_aberta'),
    treasureFleet: flagSet.has('frota_tesouro'),
    forbiddenGlow: flagSet.has('cidade_proibida'),
    academy: flagSet.has('exames_keju') || flagSet.has('academia_hanlin'),
    observatory: flagSet.has('calendario_reformado'),
    terracotta: flagSet.has('exercito_terracota'),
    jiaoziGuild: flagSet.has('moeda_jiaozi'),
    yamPost: flagSet.has('correio_yam'),
  };

  // --- Detecção de efeitos combinando crises, bandeiras, carta e atributos ---
  const hasLowCeu = crisisKeys.has('ceu_low');
  const hasHighCeu = crisisKeys.has('ceu_high');
  const hasLowPovo = crisisKeys.has('povo_low');
  const hasHighPovo = crisisKeys.has('povo_high');
  const hasLowExercito = crisisKeys.has('exercito_low');
  const hasHighExercito = crisisKeys.has('exercito_high');
  const hasLowTesouro = crisisKeys.has('tesouro_low');
  const hasHighTesouro = crisisKeys.has('tesouro_high');

  const cardFire = Boolean(cardText) && RE_FIRE.test(cardText) && !RE_NEGATED_FIRE.test(cardText);
  const cardLocusts = Boolean(cardText) && RE_LOCUSTS.test(cardText);
  const cardFamine = Boolean(cardText) && RE_FAMINE.test(cardText);
  const cardFlood = Boolean(cardText) && RE_FLOOD.test(cardText);
  const cardStorm = Boolean(cardText) && RE_STORM.test(cardText);
  const cardPlague = Boolean(cardText) && RE_PLAGUE.test(cardText);
  const cardComet = Boolean(cardText) && RE_COMET.test(cardText);
  const cardOmen = Boolean(cardText) && RE_OMEN.test(cardText);
  const cardCoup = Boolean(cardText) && RE_COUP.test(cardText);
  const cardWar = Boolean(cardText) && RE_WAR.test(cardText);
  const cardPoverty = Boolean(cardText) && RE_POVERTY.test(cardText);
  const cardFestival = Boolean(cardText) && RE_FESTIVAL.test(cardText);

  const war = hasLowExercito || flagSet.has('guerra_norte') || cardWar;
  const coup =
    hasHighExercito ||
    flagSet.has('seita_ativa') ||
    (flagSet.has('eunucos_fortes') && (hasLowCeu || hasLowTesouro)) ||
    cardCoup;
  const locusts = cardLocusts;
  const famine = hasLowPovo || flagSet.has('fome_ativa') || cardFamine || locusts;
  const flood = cardFlood;
  const storm = cardStorm;
  const fire = cardFire;
  const plague = cardPlague;
  const comet = cardComet;
  const omen = hasLowCeu || comet || cardOmen;
  const poverty = hasLowTesouro || cardPoverty;

  // --- Diplomacia e origem das nações vizinhas ---
  // Prioriza o título do evento para evitar que menções secundárias troquem a origem principal
  const titleMatch = matchDiplomacyRule(cardTitle, cardText);
  const bodyMatch = !titleMatch ? matchDiplomacyRule(cardText, cardText) : null;
  let diplomacyMeta = titleMatch || bodyMatch;

  // Fallback para embaixadas genéricas mencionadas na carta (exceto cartas de guerra pura)
  const genericDiplomacy =
    !diplomacyMeta && Boolean(cardText) && RE_GENERIC_DIPLOMACY.test(cardText) && !cardWar;

  const diplomacy = Boolean(diplomacyMeta) || genericDiplomacy;

  if (genericDiplomacy && !diplomacyMeta) {
    const defaultOriginByDynasty = {
      han: 'Rota da Seda',
      tang: 'Rota da Seda',
      song: 'Mares do Sul',
      ming: 'Além-Mar',
      qin: 'Fronteira',
      yuan: 'Estepes',
    };
    const isMaritime = RE_MARITIME_CONTEXT.test(cardText);
    diplomacyMeta = {
      type: isMaritime ? 'junk' : 'envoy',
      origin: defaultOriginByDynasty[dynastyId] || null,
      ribbonHanzi: '使節',
      ribbonLabel: 'Embaixada Imperial',
    };
  }

  const avgStat = computeAvgStat(stats);
  const hasAnyHazard =
    war || coup || famine || locusts || flood || storm || fire || plague || omen || comet || poverty;

  const festival =
    !fire &&
    !plague &&
    !war &&
    !coup &&
    (cardFestival ||
      hasHighPovo ||
      hasHighCeu ||
      hasHighTesouro ||
      (!hasAnyHazard && avgStat >= 62));

  const effects = {
    war,
    coup,
    famine,
    locusts,
    flood,
    storm,
    fire,
    plague,
    omen,
    comet,
    poverty,
    festival,
    diplomacy,
  };

  // --- Severidade geral da cena ---
  let hasCriticalCrisis = false;
  let hasHighTenseCrisis = false;
  for (const key of crisisKeys) {
    if (LOW_CRITICAL_CRISIS_KEYS.has(key)) hasCriticalCrisis = true;
    else if (HIGH_TENSE_CRISIS_KEYS.has(key)) hasHighTenseCrisis = true;
  }

  let severity = 'calm';
  if (
    hasCriticalCrisis ||
    fire ||
    plague ||
    (famine && locusts) ||
    (flood && storm) ||
    (war && coup)
  ) {
    severity = 'critical';
  } else if (hasHighTenseCrisis || hasAnyHazard) {
    severity = 'tense';
  } else if (festival || diplomacy || avgStat >= 58 || (safeYear >= 166 && avgStat >= 50)) {
    severity = 'lively';
  }

  const ribbon = pickRibbon({ effects, diplomacyMeta, crisisKeys, stats, cardText });

  return {
    effects,
    diplomacyType: diplomacy && diplomacyMeta ? diplomacyMeta.type : null,
    diplomacyOrigin: diplomacy && diplomacyMeta ? diplomacyMeta.origin : null,
    severity,
    ribbon,
    landmarks,
  };
}
