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
  // === CÉU (Colapso — 5 fins) ===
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
  ceu_low_2: {
    key: 'ceu_low_2',
    pillar: 'ceu',
    extreme: 'low',
    title: 'O Sino Partido do Solstício',
    subtitle: 'Um mau presságio diante de toda a corte',
    description:
      'Na madrugada do solstício de inverno, o grande sino de bronze rachou ao primeiro toque. Os ritos calaram-se em pavor, e os mandarins abandonaram o salão certo de que o favor ancestral havia morrido.',
    sealText: '鐘裂',
  },
  ceu_low_3: {
    key: 'ceu_low_3',
    pillar: 'ceu',
    extreme: 'low',
    title: 'Cinzas no Altar da Lua',
    subtitle: 'O fogo sagrado extinguiu-se na vigília',
    description:
      'Uma ventania súbita apagou as tochas cerimoniais no momento da oferenda de jade. Sacerdotes rasgaram as vestes proclamando a ruptura do pacto entre a Terra e o Céu, e o trono ficou vazio antes do crepúsculo.',
    sealText: '壇滅',
  },
  ceu_low_4: {
    key: 'ceu_low_4',
    pillar: 'ceu',
    extreme: 'low',
    title: 'A Maldição do Cometa Escarlate',
    subtitle: 'Uma estrela errante partiu o firmamento',
    description:
      'Por nove noites um cometa vermelho rasgou o zênite sobre os telhados amarelos. Profetas das montanhas cantaram o fim da era e centenas de mosteiros fecharam os portões ao seu selo imperial.',
    sealText: '星災',
  },
  ceu_low_5: {
    key: 'ceu_low_5',
    pillar: 'ceu',
    extreme: 'low',
    title: 'O Silêncio dos Oráculos',
    subtitle: 'Nenhum ancestral respondeu ao trono',
    description:
      'Os ossos oraculares partiram-se sem sinal e os monges silenciaram em luto por quarenta dias. Sem a bênção das estrelas nem a voz dos antepassados, o império curvou-se a um novo pretendente.',
    sealText: '卜絕',
  },

  // === CÉU (Excesso — 5 fins) ===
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
  ceu_high_2: {
    key: 'ceu_high_2',
    pillar: 'ceu',
    extreme: 'high',
    title: 'A Ascensão ao Pavilhão de Jade',
    subtitle: 'Proclamado divino demais para governar',
    description:
      'Convencidos de que sua presença mortal já se elevara aos céus, os monges trancaram você em um santuário dourado cercado de incenso. Enquanto o povo vivia sem soberano, os templos assumiram todos os decretos.',
    sealText: '神囚',
  },
  ceu_high_3: {
    key: 'ceu_high_3',
    pillar: 'ceu',
    extreme: 'high',
    title: 'O Império dos Sinos e Preces',
    subtitle: 'Os monges substituíram os ministros',
    description:
      'Cada lei fiscal e movimento de tropa passou a exigir leitura de astros e aprovações litúrgicas. No fim, um concílio de abades dispensou o imperador como figura redundante sob o Céu.',
    sealText: '僧政',
  },
  ceu_high_4: {
    key: 'ceu_high_4',
    pillar: 'ceu',
    extreme: 'high',
    title: 'Jejum Perpétuo do Sol',
    subtitle: 'A devoção cega consumiu o corpo real',
    description:
      'Para manter a pureza exigida pelo sumo rito, você passou estações inteiras sem descanso, vinho ou carne, rezando ao relento. Seu espírito encontrou a serenidade eterna — e o trono ficou à mercê dos templos.',
    sealText: '齋隕',
  },
  ceu_high_5: {
    key: 'ceu_high_5',
    pillar: 'ceu',
    extreme: 'high',
    title: 'O Elixir da Imortalidade Fatal',
    subtitle: 'Alquimistas prometeram o céu cedo demais',
    description:
      'Em busca de comunhão eterna com as constelações, os sábios serviram uma taça de cinábrio purificado e mercúrio brilhante. Ao entardecer, a corte ajoelhou-se diante de uma lenda — e de um trono vazio.',
    sealText: '丹亡',
  },

  // === POVO (Colapso — 5 fins) ===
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
  povo_low_2: {
    key: 'povo_low_2',
    pillar: 'povo',
    extreme: 'low',
    title: 'Noite das Lanternas Quebradas',
    subtitle: 'As ruas arderam sob mil tochas',
    description:
      'Um rumor de novo imposto acendeu o rastilho em todos os bairros da capital. Ao cair da noite, as lanternas foram atiradas contra os palácios de madeira e nenhuma porta resistiu à maré humana.',
    sealText: '燈焚',
  },
  povo_low_3: {
    key: 'povo_low_3',
    pillar: 'povo',
    extreme: 'low',
    title: 'O Clamor dos Barqueiros Famintos',
    subtitle: 'O Grande Canal silenciou em greve',
    description:
      'Os barqueiros afundaram as próprias balsas na entrada do canal, isolando a capital por duas luas. Sem trigo nem água, a corte capitulou diante da multidão exausta às margens do rio.',
    sealText: '漕斷',
  },
  povo_low_4: {
    key: 'povo_low_4',
    pillar: 'povo',
    extreme: 'low',
    title: 'Os Lenços da Vingança',
    subtitle: 'Mil aldeias uniram-se sob um único grito',
    description:
      'Mensageiros rurais percorreram montanhas e arrozais atando panos de guerra nos portões. Quando as colunas alcançaram a capital, nem os sinos de alerta ousaram soar.',
    sealText: '巾起',
  },
  povo_low_5: {
    key: 'povo_low_5',
    pillar: 'povo',
    extreme: 'low',
    title: 'O Último Julgamento da Praça',
    subtitle: 'O tribunal do povo substituiu o trono',
    description:
      'As famílias que perderam terras e colheitas marcharam desarmadas em silêncio até a guarda depor as lanças. No pátio central, um edito popular encerrou o seu mandato para sempre.',
    sealText: '民審',
  },

  // === POVO (Excesso — 5 fins) ===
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
  povo_high_2: {
    key: 'povo_high_2',
    pillar: 'povo',
    extreme: 'high',
    title: 'O Conselho das Mil Aldeias',
    subtitle: 'As comunas tornaram-se soberanas',
    description:
      'As associações de lavradores e guildas de bairro assumiram impostos, estradas e tribunais. Com serenidade e respeito, convidaram você a descer do trono e viver como cidadão comum.',
    sealText: '村議',
  },
  povo_high_3: {
    key: 'povo_high_3',
    pillar: 'povo',
    extreme: 'high',
    title: 'Sufocado pela Adoração',
    subtitle: 'Um cortejo festivo levou o palácio ao caos',
    description:
      'O amor do povo tornou-se febril: milhares invadiram a Cidade Proibida para tocar suas vestes e pedir bênçãos diárias. No tumulto incessante das festas, a autoridade imperial dissolveu-se por completo.',
    sealText: '眾沸',
  },
  povo_high_4: {
    key: 'povo_high_4',
    pillar: 'povo',
    extreme: 'high',
    title: 'A Era Sem Imperadores',
    subtitle: 'Os artesãos ergueram a Carta da Igualdade',
    description:
      'Tecelões, oleiros e barqueiros proclamaram que toda autoridade nasce do trabalho das mãos. Em cerimônia pacífica, guardaram o selo imperial no museu da cidade e abriram uma nova era.',
    sealText: '平權',
  },
  povo_high_5: {
    key: 'povo_high_5',
    pillar: 'povo',
    extreme: 'high',
    title: 'O Banquete Eterno da Praça',
    subtitle: 'A generosidade apagou os limites da coroa',
    description:
      'Tantas festas, anistias e assembleias esvaziaram a solenidade do palácio. Ao amanhecer de um festival sem fim, um magistrado popular sentou-se na cadeira do Dragão com aplausos unânimes.',
    sealText: '宴亡',
  },

  // === EXÉRCITO (Colapso — 5 fins) ===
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
  exercito_low_2: {
    key: 'exercito_low_2',
    pillar: 'exercito',
    extreme: 'low',
    title: 'Silêncio na Grande Muralha',
    subtitle: 'As torres de vigia apagaram-se juntas',
    description:
      'Abandonadas sem soldo nem flechas, as fortalezas da serra ficaram mudas sob a nevasca. Quando o inimigo desceu o desfiladeiro ao amanhecer, não restava um único arqueiro para acender o sinal.',
    sealText: '壁空',
  },
  exercito_low_3: {
    key: 'exercito_low_3',
    pillar: 'exercito',
    extreme: 'low',
    title: 'Os Juncos em Chamas',
    subtitle: 'Corsários tomaram a foz do grande rio',
    description:
      'Sem frota costeira para conter as incursões, os piratas subiram o rio até as docas da capital. Os armazéns arderam em silêncio enquanto o trono perdia o último escudo naval.',
    sealText: '艦燼',
  },
  exercito_low_4: {
    key: 'exercito_low_4',
    pillar: 'exercito',
    extreme: 'low',
    title: 'A Deserção das Guarnições',
    subtitle: 'Os soldados voltaram para casa sem lutar',
    description:
      'Cansados de promessas vazias e armaduras quebradas, os batalhões penduraram seus elmos nos portões e regressaram às lavouras. O trono descobriu-se indefeso diante da primeira sombra de guerra.',
    sealText: '師散',
  },
  exercito_low_5: {
    key: 'exercito_low_5',
    pillar: 'exercito',
    extreme: 'low',
    title: 'O Passo Traído na Neblina',
    subtitle: 'As portas do norte abriram-se sem luta',
    description:
      'Um comandante desiludido ergueu bandeira branca na garganta de pedra. A cavalaria rival marchou intacta até a Cidade Proibida, encerrando seu reinado sem disparar uma flecha.',
    sealText: '關失',
  },

  // === EXÉRCITO (Excesso — 5 fins) ===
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
  exercito_high_2: {
    key: 'exercito_high_2',
    pillar: 'exercito',
    extreme: 'high',
    title: 'O Manto Amarelo dos Acampamentos',
    subtitle: 'As tropas aclamaram um novo imperador',
    description:
      'À luz das fogueiras de campanha, oficiais jogaram um manto imperial sobre os ombros de seu marechal favorito. Ao retornar à capital, a própria guarda abriu-lhe os portões em continência.',
    sealText: '袍加',
  },
  exercito_high_3: {
    key: 'exercito_high_3',
    pillar: 'exercito',
    extreme: 'high',
    title: 'A Corte de Ferro e Tambores',
    subtitle: 'Os conselheiros civis foram depostos',
    description:
      'Cada ministério passou a ser chefiado por um coronel veterano. Com educação marcial e disciplina seca, o Conselho de Guerra assumiu o selo e arquivou sua assinatura nos anais.',
    sealText: '鐵政',
  },
  exercito_high_4: {
    key: 'exercito_high_4',
    pillar: 'exercito',
    extreme: 'high',
    title: 'O Motim da Guarda Imperial',
    subtitle: 'As lâminas mais próximas voltaram-se contra si',
    description:
      'Acostumados a decidir os rumos de cada audiência, os capitães do pátio interno exigiram que você assinasse a própria abdicação antes do amanhecer. O silêncio dos corredores falou mais alto.',
    sealText: '衛叛',
  },
  exercito_high_5: {
    key: 'exercito_high_5',
    pillar: 'exercito',
    extreme: 'high',
    title: 'A Marcha dos Oito Estandartes',
    subtitle: 'Senhores regionais dividiram o império',
    description:
      'Exércitos demais tornaram cada general um rei em sua própria província. Oito bandeiras cercaram o horizonte ao mesmo tempo, rasgando o mapa sob o som implacável dos tambores.',
    sealText: '藩割',
  },

  // === TESOURO (Colapso — 5 fins) ===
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
  tesouro_low_2: {
    key: 'tesouro_low_2',
    pillar: 'tesouro',
    extreme: 'low',
    title: 'Papel Sem Valor no Mercado',
    subtitle: 'As notas imperiais viraram lenha fria',
    description:
      'Os bancos fecharam as portas de uma vez só e nenhum mercador aceitou o carimbo vermelho da coroa. Com o comércio paralisado, a capital desfaleceu antes do final da estação.',
    sealText: '鈔廢',
  },
  tesouro_low_3: {
    key: 'tesouro_low_3',
    pillar: 'tesouro',
    extreme: 'low',
    title: 'O Leilão do Palácio Vermelho',
    subtitle: 'As últimas relíquias pagaram dívidas antigas',
    description:
      'Os próprios tesoureiros venderam vasos celadon, sinos e tapeçarias para quitar juros externos. Quando restou apenas o assento nu de madeira, os credores exigiram o próprio selo.',
    sealText: '器賣',
  },
  tesouro_low_4: {
    key: 'tesouro_low_4',
    pillar: 'tesouro',
    extreme: 'low',
    title: 'A Greve dos Escribas Imperiais',
    subtitle: 'Sem salários, o império ficou mudo',
    description:
      'Milhares de funcionários largaram pincéis e livros fiscais diante dos portões fechados. Sem registros, impostos ou cartas, a máquina imperial desmoronou em poucos meses.',
    sealText: '吏罷',
  },
  tesouro_low_5: {
    key: 'tesouro_low_5',
    pillar: 'tesouro',
    extreme: 'low',
    title: 'A Fuga dos Mercadores',
    subtitle: 'Caravanas abandonaram as rotas reais',
    description:
      'Sem segurança nem prata estável, as guildas da seda desviaram todas as caravanas para reinos vizinhos. As feiras da capital esvaziaram-se e o trono apagou-se na penúria.',
    sealText: '商散',
  },

  // === TESOURO (Excesso — 5 fins) ===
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
  tesouro_high_2: {
    key: 'tesouro_high_2',
    pillar: 'tesouro',
    extreme: 'high',
    title: 'O Banquete das Mil Pérolas',
    subtitle: 'A decadência apodreceu os pilares reais',
    description:
      'Em meio a fontes de vinho e pavilhões revestidos de folha de ouro, ninguém mais lia os relatórios das fronteiras. Um rival sóbrio aproveitou o sono da corte para assumir o trono.',
    sealText: '奢亡',
  },
  tesouro_high_3: {
    key: 'tesouro_high_3',
    pillar: 'tesouro',
    extreme: 'high',
    title: 'A Conspiração das Guildas Douradas',
    subtitle: 'Os grandes banqueiros compraram o selo',
    description:
      'Tão ricos quanto províncias inteiras, os mercadores compraram guardas, censores e até editos. Em uma audiência silenciosa, provaram que a prata agora governava acima da linhagem imperial.',
    sealText: '賈篡',
  },
  tesouro_high_4: {
    key: 'tesouro_high_4',
    pillar: 'tesouro',
    extreme: 'high',
    title: 'A Chave dos Cofres de Jade',
    subtitle: 'Os eunucos tomaram a fortuna e a coroa',
    description:
      'Atrás das portas pesadas do tesouro secreto, uma teia de favores e ouro tornou os eunucos donos absolutos do palácio. Ao amanhecer, apenas eles ainda possuíam a chave do trono.',
    sealText: '庫篡',
  },
  tesouro_high_5: {
    key: 'tesouro_high_5',
    pillar: 'tesouro',
    extreme: 'high',
    title: 'A Guerra pelo Espólio Real',
    subtitle: 'A riqueza extrema atraiu todos os lobos',
    description:
      'Os relatos sobre montanhas de ouro nos porões da capital atravessaram oceanos e estepes. Nobres rivais e reinos vizinhos uniram-se em uma única noite para partir o tesouro — e a coroa.',
    sealText: '財亂',
  },
};

export const DYNASTY_FALL_KEYS = new Set([
  'ceu_low',
  'ceu_high_3',
  'povo_low',
  'povo_high_4',
  'exercito_low',
  'exercito_high_5',
  'tesouro_low_5',
  'tesouro_high_5',
]);

export const DEPOSITION_KEYS = new Set([
  'ceu_low_2',
  'ceu_low_5',
  'ceu_high_2',
  'ceu_high_5',
  'povo_low_2',
  'povo_low_4',
  'povo_high_2',
  'povo_high_3',
  'exercito_low_3',
  'exercito_high',
  'exercito_high_2',
  'exercito_high_4',
  'tesouro_low_2',
  'tesouro_low_4',
  'tesouro_high_3',
  'tesouro_high_4',
]);

export function getDeathType(scenario) {
  if (!scenario) return 'morte';
  if (scenario.deathType) return scenario.deathType;
  if (scenario.isDynastyFall || DYNASTY_FALL_KEYS.has(scenario.key)) {
    return 'queda_dinastia';
  }
  if (DEPOSITION_KEYS.has(scenario.key)) {
    return 'deposicao';
  }
  return 'morte';
}

export const DYNASTY_FALL_CONSPIRACY = {
  key: 'queda_conspiracao',
  pillar: 'exercito',
  extreme: 'high',
  deathType: 'queda_dinastia',
  isDynastyFall: true,
  title: 'A Queda da Linhagem',
  subtitle: 'Conspiradores da corte extinguiram a dinastia',
  description:
    'Ignorados por tempo demais, os conspiradores abriram os portões interiores ao amanhecer. Todos os príncipes foram detidos, os selos de jade partidos e a dinastia apagada do trono. Um novo ciclo precisará recomeçar do Ano I.',
  sealText: '亡朝',
};

export const DYNASTY_FALL_COLLAPSE = {
  key: 'queda_colapso',
  pillar: 'ceu',
  extreme: 'low',
  deathType: 'queda_dinastia',
  isDynastyFall: true,
  title: 'O Colapso Total da Dinastia',
  subtitle: 'O império ruiu em múltiplas frentes',
  description:
    'Quando dois pilares do reino desmoronam no mesmo instante, nenhum edito salva o trono. Com a corte dividida e as províncias em chamas, a casa imperial foi varrida da história. Recomece a dinastia do Ano I.',
  sealText: '朝亡',
};

export function getDeathScenariosFor(pillar, extreme) {
  return Object.values(DEATH_SCENARIOS)
    .filter((scenario) => scenario.pillar === pillar && scenario.extreme === extreme)
    .map((scenario) => {
      const deathType = getDeathType(scenario);
      return {
        ...scenario,
        deathType,
        isDynastyFall: deathType === 'queda_dinastia',
      };
    });
}

export function getDynastyByIndex(index = 0) {
  const len = DYNASTIES.length;
  const numeric = Number.isFinite(index) ? Math.floor(index) : 0;
  const normalized = ((numeric % len) + len) % len;
  return DYNASTIES[normalized];
}

export function generateEmperor(
  reignNumber,
  dynastyIndex = 0,
  previousEmperor = null,
  customName = ''
) {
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
  const cleanedName = typeof customName === 'string' ? customName.trim().slice(0, 32) : '';
  const finalName = cleanedName || chosen.title;

  return {
    name: finalName,
    title: `${finalName} de ${dynasty.name}`,
    dynasty: dynasty.name,
    dynastyId: dynasty.id,
    dynastyHanzi: dynasty.hanzi,
    eraName: chosen.eraName,
    reignNumber: safeReign,
  };
}
