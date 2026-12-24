import {
  DYNASTY_CARDS,
  DYNASTY_TRANSITION_CARD,
  FLAG_REACTIVE_CARDS,
  PREDECESSOR_MEMORY_CARDS,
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

export const CARDS = [
  // ========================
  // CARTAS COMUNS DO IMPÉRIO
  // ========================
  {
    id: 'impostos_sal',
    characterId: 'chanceler',
    prompt:
      'Majestade, os cofres precisam de prata. Podemos elevar a taxa do sal neste outono, mas as aldeias já reclamam do peso dos tributos.',
    left: {
      label: 'Manter a taxa atual',
      effects: { povo: 12, tesouro: -12 },
    },
    right: {
      label: 'Aumentar o tributo do sal',
      effects: { povo: -15, tesouro: 18 },
    },
  },
  {
    id: 'exames_keju',
    characterId: 'chanceler',
    unique: true,
    prompt:
      'Proponho abrir os Exames Imperiais (Keju) a filhos de camponeses letrados. A nobreza ficará furiosa, mas o império ganhará administradores sábios.',
    left: {
      label: 'Restringir aos nobres',
      effects: { ceu: -8, povo: -10, tesouro: 10 },
    },
    right: {
      label: 'Abrir a todos os talentos',
      effects: { ceu: 14, povo: 14, tesouro: -12 },
      addFlags: ['exames_keju'],
    },
  },
  {
    id: 'reparo_templo_ceu',
    characterId: 'astrologo',
    prompt:
      'Uma tempestade partiu o telhado dourado do Altar do Céu. Se não celebrarmos o solstício em esplendor, o povo duvidará do seu Mandato.',
    left: {
      label: 'Adiar os reparos',
      effects: { ceu: -16, tesouro: 10 },
    },
    right: {
      label: 'Reconstruir com ouro e jade',
      effects: { ceu: 18, tesouro: -16 },
    },
  },
  {
    id: 'reforma_calendario',
    characterId: 'astrologo',
    unique: true,
    prompt:
      'Meus cálculos solares mostram que o calendário real atrasa três dias por década. Uma reforma alinharia as colheitas às estrelas.',
    left: {
      label: 'Preservar o antigo rito',
      effects: { ceu: 8, povo: -8 },
    },
    right: {
      label: 'Promulgar novo calendário',
      effects: { ceu: 12, povo: 12, tesouro: -8 },
      addFlags: ['calendario_reformado'],
    },
  },
  {
    id: 'soldo_fronteira',
    characterId: 'general',
    prompt:
      'O inverno chegou às guarnições do norte e o pagamento dos arqueiros atrasou uma lua. Sem prata e casacos, a moral vai ruir.',
    left: {
      label: 'Exigir sacrifício patriótico',
      effects: { exercito: -16, tesouro: 10 },
    },
    right: {
      label: 'Enviar prata e peles',
      effects: { exercito: 16, tesouro: -14 },
    },
  },
  {
    id: 'recrutamento_campones',
    characterId: 'general',
    prompt:
      'As fileiras precisam de cinco mil novos lanceiros antes da primavera. Podemos convocar os jovens das lavouras ou pagar mercenários.',
    left: {
      label: 'Contratar mercenários',
      effects: { exercito: 10, tesouro: -16 },
    },
    right: {
      label: 'Convocar camponeses',
      effects: { exercito: 16, povo: -16 },
    },
  },
  {
    id: 'banquete_lanterna',
    characterId: 'imperatriz',
    prompt:
      'O Festival das Lanternas se aproxima. Um banquete grandioso encantaria os diplomatas e os sábios, mas custará uma pequena fortuna.',
    left: {
      label: 'Celebrar com modéstia',
      effects: { povo: 10, tesouro: 8, ceu: -8 },
    },
    right: {
      label: 'Iluminar toda a capital',
      effects: { ceu: 14, povo: 8, tesouro: -18 },
    },
  },
  {
    id: 'escola_seda',
    characterId: 'imperatriz',
    prompt:
      'As tecelãs do palácio querem ensinar o segredo da seda imperial a guildas de fora para multiplicar a produção e os lucros.',
    left: {
      label: 'Guardar o segredo real',
      effects: { ceu: 10, tesouro: -6 },
    },
    right: {
      label: 'Expandir as manufaturas',
      effects: { povo: 10, tesouro: 16, ceu: -8 },
    },
  },
  {
    id: 'precos_arroz',
    characterId: 'campones',
    prompt:
      'A safra de arroz foi escassa nas colinas do sul. Os mercadores da cidade estocam grãos esperando que o preço dobre.',
    left: {
      label: 'Respeitar o mercado',
      effects: { povo: -14, tesouro: 14 },
    },
    right: {
      label: 'Abrir os celeiros imperiais',
      effects: { povo: 16, tesouro: -12 },
    },
  },
  {
    id: 'bandidos_rio',
    characterId: 'campones',
    prompt:
      'Salteadores escondidos nos juncos do Grande Canal saqueiam os barcos de trigo. Os aldeões pedem a proteção do exército.',
    left: {
      label: 'Negociar anistia local',
      effects: { povo: 8, exercito: -12, tesouro: -6 },
    },
    right: {
      label: 'Enviar patrulhas imperiais',
      effects: { exercito: 10, povo: 8, tesouro: -10 },
    },
  },
  {
    id: 'monopolio_cha',
    characterId: 'mercador',
    prompt:
      'Senhor, o chá das montanhas vale mais que prata entre os cavaleiros estrangeiros. Se o trono assumir o monopólio, encheremos os cofres.',
    left: {
      label: 'Deixar o comércio livre',
      effects: { povo: 12, tesouro: -8 },
    },
    right: {
      label: 'Decretar monopólio real',
      effects: { povo: -12, tesouro: 18 },
    },
  },
  {
    id: 'porcelana_azul',
    characterId: 'mercador',
    prompt:
      'Um mestre oleiro trouxe porcelana azul e branca de beleza inédita. Podemos vendê-la a príncipes distantes ou oferecê-la aos templos.',
    left: {
      label: 'Vender às caravanas',
      effects: { tesouro: 16, ceu: -6 },
    },
    right: {
      label: 'Doar aos templos sagrados',
      effects: { ceu: 14, tesouro: -10 },
    },
  },
  {
    id: 'tributo_estepes',
    characterId: 'emissario',
    prompt:
      'O Grande Khan oferece paz por mais três luas se Vossa Majestade enviar seda, chá e duzentas barras de prata como presente de amizade.',
    left: {
      label: 'Recusar e erguer estandartes',
      effects: { exercito: 14, tesouro: 6, povo: -10 },
      addFlags: ['guerra_norte'],
    },
    right: {
      label: 'Pagar o tributo de paz',
      effects: { tesouro: -16, exercito: -10, povo: 10 },
    },
  },
  {
    id: 'cavalos_ferghana',
    characterId: 'emissario',
    prompt:
      'Trouxe garanhões velozes do oeste para a cavalaria imperial. Em troca, queremos permissão para comercializar nas feiras da fronteira.',
    left: {
      label: 'Fechar a fronteira',
      effects: { ceu: 6, exercito: -10 },
    },
    right: {
      label: 'Aceitar os cavalos e o comércio',
      effects: { exercito: 16, tesouro: 8, ceu: -10 },
    },
  },
  {
    id: 'xilografia_livros',
    characterId: 'chanceler',
    prompt:
      'Escribas aperfeiçoaram a impressão em blocos de madeira. Podemos espalhar clássicos confucionistas pelo povo ou restringir o saber à corte.',
    left: {
      label: 'Controlar na Cidade Proibida',
      effects: { ceu: -8, exercito: 8, tesouro: 6 },
    },
    right: {
      label: 'Financiar bibliotecas públicas',
      effects: { ceu: 14, povo: 12, tesouro: -12 },
    },
  },
  {
    id: 'favor_eunucos',
    characterId: 'eunuco',
    prompt:
      'Os ministros falam demais em suas costas, Majestade. Se permitir que meus guardas vigiem a corte, revelarei quem esconde ouro do trono.',
    left: {
      label: 'Recusar a espionagem',
      effects: { ceu: 10, tesouro: -8 },
    },
    right: {
      label: 'Autorizar a polícia secreta',
      effects: { tesouro: 14, povo: -10, ceu: -12 },
      addFlags: ['eunucos_fortes'],
      queueCard: { id: 'conspiracao_eunucos_pista', delay: 2 },
    },
  },
  {
    id: 'curandeiros_peste',
    characterId: 'campones',
    prompt:
      'Uma febre estranha ronda os bairros ribeirinhos. Os monges pedem incenso e preces; os médicos pedem prata para ervas amargas.',
    left: {
      label: 'Apenas ritos nos templos',
      effects: { ceu: 14, povo: -16 },
    },
    right: {
      label: 'Pagar médicos e quarentena',
      effects: { povo: 16, tesouro: -14 },
    },
  },
  {
    id: 'duelo_generais',
    characterId: 'general',
    prompt:
      'Dois comandantes disputam o comando da vanguarda e dividem o acampamento. Um é brilhante mas rebelde; o outro, leal mas cauteloso.',
    left: {
      label: 'Nomear o general cauteloso',
      effects: { ceu: 10, exercito: -10 },
    },
    right: {
      label: 'Confiar no general ambicioso',
      effects: { exercito: 18, ceu: -12 },
    },
  },

  // =====================================
  // CADEIA 1: CONSTRUÇÃO DA GRANDE MURALHA
  // =====================================
  {
    id: 'muralha_inicio',
    characterId: 'general',
    unique: true,
    weight: 1.4,
    prompt:
      'Os nômades rondam o Passo de Jade. Proponho erguer um novo trecho da Grande Muralha em pedra. Custará ouro e suor, mas protegerá o império.',
    left: {
      label: 'Manter apenas torres de vigia',
      effects: { povo: 8, tesouro: 8, exercito: -10 },
    },
    right: {
      label: 'Erguer a Grande Muralha',
      effects: { exercito: 14, tesouro: -16, povo: -10 },
      queueCard: { id: 'muralha_operarios', delay: 2 },
    },
  },
  {
    id: 'muralha_operarios',
    characterId: 'campones',
    isFollowUpOnly: true,
    prompt:
      'Os trabalhadores da Muralha desmaiam de frio e sede nas montanhas. As famílias imploram por descansos e rações duplas.',
    left: {
      label: 'Forçar o ritmo até o fim',
      effects: { povo: -18, exercito: 12, ceu: -10 },
      addFlags: ['muralha_erguida'],
      queueCard: { id: 'muralha_ataque', delay: 2 },
    },
    right: {
      label: 'Enviar abrigo e rações',
      effects: { povo: 12, tesouro: -16 },
      addFlags: ['muralha_erguida'],
      queueCard: { id: 'muralha_ataque', delay: 3 },
    },
  },
  {
    id: 'muralha_ataque',
    characterId: 'general',
    isFollowUpOnly: true,
    prompt:
      'Três mil cavaleiros atacaram o Passo de Jade ao amanhecer! As novas muralhas seguram o impacto — devemos contra-atacar ou defender?',
    left: {
      label: 'Defender atrás das pedras',
      effects: { exercito: 10, povo: 8, tesouro: -6 },
      removeFlags: ['guerra_norte'],
    },
    right: {
      label: 'Lançar contra-ataque fulminante',
      effects: { exercito: 16, tesouro: 12, povo: -14 },
      removeFlags: ['guerra_norte'],
    },
  },

  // =============================
  // CADEIA 2: A ROTA DA SEDA
  // =============================
  {
    id: 'rota_seda_inicio',
    characterId: 'mercador',
    unique: true,
    weight: 1.4,
    prompt:
      'As estradas para Samarcanda e o oeste estão livres de neve. Financie uma grande caravana imperial de seda e especiarias!',
    left: {
      label: 'É arriscado demais agora',
      effects: { ceu: 6, tesouro: -4 },
    },
    right: {
      label: 'Financiar a grande caravana',
      effects: { tesouro: -14, povo: 6 },
      addFlags: ['rota_aberta'],
      queueCard: { id: 'rota_seda_bandidos', delay: 2 },
    },
  },
  {
    id: 'rota_seda_bandidos',
    characterId: 'mercador',
    isFollowUpOnly: true,
    prompt:
      'Salteadores do deserto de Taklamakan cercaram nossa caravana e exigem um pedágio de prata para liberar os camelos carregados.',
    left: {
      label: 'Pagar o pedágio exigido',
      effects: { tesouro: -10, ceu: -6 },
      queueCard: { id: 'rota_seda_retorno', delay: 2 },
    },
    right: {
      label: 'Enviar escolta de arqueiros',
      effects: { exercito: -12, tesouro: 6 },
      queueCard: { id: 'rota_seda_retorno', delay: 1 },
    },
  },
  {
    id: 'rota_seda_retorno',
    characterId: 'mercador',
    isFollowUpOnly: true,
    prompt:
      'A caravana voltou ao amanhecer trazendo ouro, vidro romano, incenso e mapas do mundo ocidental! Como repartir a glória?',
    left: {
      label: 'Guardar tudo no Tesouro',
      effects: { tesouro: 24, povo: -10, ceu: -6 },
    },
    right: {
      label: 'Dividir com feiras e templos',
      effects: { tesouro: 12, povo: 14, ceu: 10 },
    },
  },

  // =====================================
  // CADEIA 3: INUNDAÇÃO DO RIO AMARELO
  // =====================================
  {
    id: 'rio_amarelo_cheia',
    characterId: 'campones',
    unique: true,
    weight: 1.4,
    prompt:
      'As águas do Rio Amarelo sobem rápido com o degelo! As barragens de terra ameaçam ceder e engolir três províncias inteiras.',
    left: {
      label: 'Orar ao Dragão das Águas',
      effects: { ceu: 12, povo: -14 },
      addFlags: ['fome_ativa'],
      queueCard: { id: 'rio_amarelo_rescaldo', delay: 2 },
    },
    right: {
      label: 'Reforçar os diques com tropa',
      effects: { tesouro: -16, exercito: -10, povo: 14 },
      addFlags: ['diques_reforcados'],
      queueCard: { id: 'rio_amarelo_rescaldo', delay: 2 },
    },
  },
  {
    id: 'rio_amarelo_rescaldo',
    characterId: 'astrologo',
    isFollowUpOnly: true,
    prompt:
      'O rio finalmente baixou e deixou lama fértil nas margens. O povo vê o sinal como prova do humor celestial sobre o seu reinado.',
    left: {
      label: 'Cobrar tributo sobre a nova terra',
      effects: { tesouro: 16, povo: -14, ceu: -8 },
      removeFlags: ['fome_ativa'],
    },
    right: {
      label: 'Distribuir sementes gratuitamente',
      effects: { povo: 18, ceu: 12, tesouro: -14 },
      removeFlags: ['fome_ativa'],
    },
  },

  // =====================================
  // CADEIA 4: CONSPIRAÇÃO DOS EUNUCOS
  // =====================================
  {
    id: 'conspiracao_eunucos_pista',
    characterId: 'imperatriz',
    isFollowUpOnly: true,
    prompt:
      'Encontrei um pergaminho selado em cera vermelha: o Chefe dos Eunucos falsificou editos para desviar impostos de três províncias.',
    left: {
      label: 'Confrontá-lo em segredo',
      effects: { tesouro: 10, ceu: -10 },
      queueCard: { id: 'conspiracao_eunucos_climax', delay: 1 },
    },
    right: {
      label: 'Prendê-lo diante da corte',
      effects: { ceu: 16, exercito: 8, tesouro: -8 },
      removeFlags: ['eunucos_fortes'],
    },
  },
  {
    id: 'conspiracao_eunucos_climax',
    characterId: 'eunuco',
    isFollowUpOnly: true,
    prompt:
      'Majestade, o senhor me subestima. Metade da guarda do pátio interno deve favores a mim. Deixe-me servir em paz e ambos prosperaremos.',
    left: {
      label: 'Ceder e dividir o controle',
      effects: { tesouro: 16, ceu: -18, exercito: -12 },
    },
    right: {
      label: 'Ordenar expurgo imediato',
      effects: { ceu: 14, exercito: 10, tesouro: -16 },
      removeFlags: ['eunucos_fortes'],
    },
  },

  // =====================================
  // CADEIA 5: TURBANTES AMARELOS
  // =====================================
  {
    id: 'turbantes_inicio',
    characterId: 'astrologo',
    unique: true,
    weight: 1.3,
    prompt:
      'Um curandeiro místico reúne milhares sob lenços amarelos anunciando: "O Céu Azul morreu, o Céu Amarelo deve se erguer!"',
    left: {
      label: 'Tolerar a seita pacífica',
      effects: { povo: 12, ceu: -16 },
      addFlags: ['seita_ativa'],
      queueCard: { id: 'turbantes_climax', delay: 2 },
    },
    right: {
      label: 'Proibir e prender os líderes',
      effects: { ceu: 12, exercito: -8, povo: -14 },
      addFlags: ['seita_ativa'],
      queueCard: { id: 'turbantes_climax', delay: 2 },
    },
  },
  {
    id: 'turbantes_climax',
    characterId: 'general',
    isFollowUpOnly: true,
    prompt:
      'Os Turbantes Amarelos tomaram uma província inteira! Se marcharmos agora, será sangrento; se negociarmos anistia, perderemos autoridade.',
    left: {
      label: 'Oferecer anistia e terras',
      effects: { povo: 16, exercito: -14, tesouro: -10 },
      removeFlags: ['seita_ativa'],
    },
    right: {
      label: 'Esmagar a rebelião',
      effects: { exercito: 16, ceu: 10, povo: -18 },
      removeFlags: ['seita_ativa'],
    },
  },

  // =============================
  // CARTAS CONDICIONAIS DE CRISE
  // =============================
  {
    id: 'crise_tesouro_baixo',
    characterId: 'eunuco',
    weight: 2.2,
    condition: (state) => state.stats.tesouro <= 25,
    prompt:
      'Os cofres ecoam vazios, Majestade. Posso derreter estátuas antigas de bronze para cunhar moedas — ou penhorar as joias do palácio.',
    left: {
      label: 'Penhorar as joias reais',
      effects: { tesouro: 18, ceu: -12 },
    },
    right: {
      label: 'Derreter bronzes sagrados',
      effects: { tesouro: 22, ceu: -16, povo: -8 },
    },
  },
  {
    id: 'crise_tesouro_alto',
    characterId: 'eunuco',
    weight: 2.0,
    condition: (state) => state.stats.tesouro >= 75,
    prompt:
      'Há tanta prata nos porões que os ministros sonham em gastar tudo. Proponho um pavilhão de mármore ou reduzir os impostos pela metade.',
    left: {
      label: 'Perdoar impostos do ano',
      effects: { tesouro: -22, povo: 16, ceu: 8 },
    },
    right: {
      label: 'Erguer pavilhão de mármore',
      effects: { tesouro: -16, ceu: 10, povo: -10 },
    },
  },
  {
    id: 'crise_povo_baixo',
    characterId: 'campones',
    weight: 2.2,
    condition: (state) => state.stats.povo <= 25,
    prompt:
      'A fúria ferve nas tabernas e mercados. Panfletos acusam o palácio de comer carne enquanto o povo mastiga casca de árvore.',
    left: {
      label: 'Distribuir o banquete real',
      effects: { povo: 20, tesouro: -14 },
    },
    right: {
      label: 'Enviar soldados às praças',
      effects: { exercito: -8, povo: -14, ceu: 6 },
    },
  },
  {
    id: 'crise_exercito_baixo',
    characterId: 'general',
    weight: 2.2,
    condition: (state) => state.stats.exercito <= 25,
    prompt:
      'Batedores inimigos já avistam a poeira da nossa capital! Sem reforços imediatos, não seguraremos o próximo assalto.',
    left: {
      label: 'Conceder terras a veteranos',
      effects: { exercito: 20, tesouro: -14 },
    },
    right: {
      label: 'Convocar monges e guardas',
      effects: { exercito: 16, ceu: -14 },
    },
  },
  {
    id: 'crise_exercito_alto',
    characterId: 'chanceler',
    weight: 2.0,
    condition: (state) => state.stats.exercito >= 75,
    prompt:
      'Majestade, os generais brindam mais alto que o senhor nos salões. Devemos dividir o comando em três províncias antes de um golpe.',
    left: {
      label: 'Manter o exército unido',
      effects: { exercito: 10, ceu: -14 },
    },
    right: {
      label: 'Descentralizar os comandos',
      effects: { exercito: -20, ceu: 12, tesouro: 8 },
    },
  },
  {
    id: 'crise_ceu_baixo',
    characterId: 'astrologo',
    weight: 2.2,
    condition: (state) => state.stats.ceu <= 25,
    prompt:
      'Um cometa cruzou o céu da meia-noite e os aldeões sussurram que o Mandato Celestial se esvaiu. Um grande sacrifício é urgente.',
    left: {
      label: 'Emitir decreto de penitência',
      effects: { ceu: 18, povo: 8, exercito: -10 },
    },
    right: {
      label: 'Financiar procissão solene',
      effects: { ceu: 22, tesouro: -16 },
    },
  },
  {
    id: 'crise_ceu_alto',
    characterId: 'chanceler',
    weight: 2.0,
    condition: (state) => state.stats.ceu >= 75,
    prompt:
      'Os sacerdotes exigem que o senhor jejue por trinta dias e entregue os editos fiscais aos templos. Isso tirará sua voz sobre o império.',
    left: {
      label: 'Obedecer aos sumos ritos',
      effects: { ceu: 10, tesouro: -14, exercito: -10 },
    },
    right: {
      label: 'Reafirmar poder secular',
      effects: { ceu: -20, tesouro: 12, povo: 8 },
    },
  },
  {
    id: 'crise_guerra_norte',
    characterId: 'emissario',
    weight: 2.0,
    condition: (state) => state.flags.includes('guerra_norte'),
    prompt:
      'A guerra nas estepes sangra ambos os lados. O Khan propõe um casamento diplomático para selar a paz entre os povos.',
    left: {
      label: 'Manter o combate até a vitória',
      effects: { exercito: -12, ceu: 10, tesouro: -10 },
    },
    right: {
      label: 'Selar a paz por casamento',
      effects: { ceu: -10, povo: 14, tesouro: 12 },
      removeFlags: ['guerra_norte'],
    },
  },
  ...DYNASTY_CARDS,
  ...FLAG_REACTIVE_CARDS,
  ...PREDECESSOR_MEMORY_CARDS,
  DYNASTY_TRANSITION_CARD,
];
