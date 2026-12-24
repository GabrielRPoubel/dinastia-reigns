// =============================================================================
// EXPANSÃO DO BARALHO — CARTAS DINÁSTICAS, REATIVAS, MEMÓRIAS & TRANSIÇÃO
// =============================================================================

export const DYNASTY_CARDS = [
  // =====================================
  // DINASTIA HAN (漢) — 8 cartas
  // =====================================
  {
    id: 'han_zhang_qian_1',
    dynasties: ['han'],
    unique: true,
    weight: 1.5,
    characterId: 'emissario',
    prompt:
      'Zhang Qian propõe cruzar as dunas do oeste em busca de alianças contra os Xiongnu. A viagem pode durar uma década.',
    left: {
      label: 'Manter foco nas fronteiras',
      effects: { exercito: 10, tesouro: 8, ceu: -6 },
    },
    right: {
      label: 'Despachar Zhang Qian',
      effects: { tesouro: -14, exercito: -6, ceu: 10 },
      queueCard: { id: 'han_zhang_qian_2', delay: 2 },
    },
  },
  {
    id: 'han_zhang_qian_2',
    dynasties: ['han'],
    isFollowUpOnly: true,
    characterId: 'emissario',
    prompt:
      'Um mensageiro extenuado chega do deserto: Zhang Qian foi aprisionado pelas tribos nômades, mas soube de reinos prósperos adiante.',
    left: {
      label: 'Ordenar seu retorno imediato',
      effects: { exercito: 8, tesouro: -6, ceu: -8 },
      queueCard: { id: 'han_zhang_qian_3', delay: 2 },
    },
    right: {
      label: 'Enviar resgate em seda',
      effects: { tesouro: -12, ceu: 10, povo: 6 },
      queueCard: { id: 'han_zhang_qian_3', delay: 2 },
    },
  },
  {
    id: 'han_zhang_qian_3',
    dynasties: ['han'],
    isFollowUpOnly: true,
    characterId: 'mercador',
    prompt:
      'Zhang Qian regressa vivo trazendo mapas de Bactria, uvas, alfafa e a notícia de rotas seguras até o mar ocidental.',
    left: {
      label: 'Reservar rotas aos cofres',
      effects: { tesouro: 20, povo: -6, exercito: 8 },
      addFlags: ['rota_aberta'],
    },
    right: {
      label: 'Abrir o caminho às caravanas',
      effects: { tesouro: 14, povo: 12, ceu: 10 },
      addFlags: ['rota_aberta'],
    },
  },
  {
    id: 'han_papel_cai_lun',
    dynasties: ['han'],
    unique: true,
    characterId: 'eunuco',
    prompt:
      'Cai Lun prensou casca de amoreira, cânhamo e redes velhas em folhas leves de escrita. Promete substituir o bambu pesado.',
    left: {
      label: 'Manter tábuas de bambu',
      effects: { ceu: 8, tesouro: 6, povo: -6 },
    },
    right: {
      label: 'Financiar oficinas de papel',
      effects: { ceu: 14, povo: 10, tesouro: -12 },
    },
  },
  {
    id: 'han_alianca_heqin',
    dynasties: ['han'],
    characterId: 'chanceler',
    prompt:
      'O chefe Xiongnu exige o tratado Heqin: uma princesa imperial, seda e grãos em troca de trégua ao longo do Passo.',
    left: {
      label: 'Responder com cavalaria',
      effects: { exercito: 14, tesouro: -10, povo: -10 },
      addFlags: ['guerra_norte'],
    },
    right: {
      label: 'Selar a paz diplomática',
      effects: { povo: 12, tesouro: -14, ceu: -8 },
    },
  },
  {
    id: 'han_sima_qian',
    dynasties: ['han'],
    unique: true,
    characterId: 'chanceler',
    prompt:
      'O historiador Sima Qian ousa registrar até os erros de seus ancestrais nos Anais do Grande Escriba. Devemos tolerar a verdade?',
    left: {
      label: 'Censurar os trechos duros',
      effects: { exercito: 8, ceu: -12, povo: -6 },
    },
    right: {
      label: 'Preservar a crônica fiel',
      effects: { ceu: 16, povo: 8, tesouro: -6 },
    },
  },
  {
    id: 'han_sal_ferro',
    dynasties: ['han'],
    characterId: 'mercador',
    prompt:
      'Os ministros propõem estatizar as minas de ferro e as salinas para custear as campanhas no norte.',
    left: {
      label: 'Manter guildas privadas',
      effects: { povo: 12, tesouro: -10 },
    },
    right: {
      label: 'Estatizar sal e ferro',
      effects: { tesouro: 18, exercito: 8, povo: -14 },
    },
  },
  {
    id: 'han_cavalos_ferghana',
    dynasties: ['han'],
    characterId: 'general',
    prompt:
      'Rumores falam dos cavalos celestes que suam sangue em Dayuan. Uma expedição custaria ouro, mas daria asas à nossa cavalaria.',
    left: {
      label: 'Criar potros nas estepes',
      effects: { tesouro: 8, exercito: -6 },
    },
    right: {
      label: 'Marchar pelos corcéis',
      effects: { exercito: 18, tesouro: -14, ceu: -6 },
    },
  },

  // =====================================
  // DINASTIA TANG (唐) — 8 cartas
  // =====================================
  {
    id: 'tang_an_lushan_1',
    dynasties: ['tang'],
    unique: true,
    weight: 1.5,
    characterId: 'general',
    prompt:
      'O carismático governador An Lushan comanda três exércitos nas fronteiras do nordeste e conquista o favor das tavernas.',
    left: {
      label: 'Reconduzi-lo à capital',
      effects: { ceu: 10, exercito: -10, tesouro: -6 },
      queueCard: { id: 'tang_an_lushan_2', delay: 2 },
    },
    right: {
      label: 'Conceder-lhe mais tributos',
      effects: { exercito: 12, tesouro: -12, ceu: -8 },
      queueCard: { id: 'tang_an_lushan_2', delay: 2 },
    },
  },
  {
    id: 'tang_an_lushan_2',
    dynasties: ['tang'],
    isFollowUpOnly: true,
    characterId: 'imperatriz',
    prompt:
      'Tambores de guerra sacodem Hebei: An Lushan marchou para o sul com estandartes rebeldes e já toma a passagem de Tongguan.',
    left: {
      label: 'Defesa firme em Chang\'an',
      effects: { exercito: -14, povo: 8, tesouro: -10 },
      queueCard: { id: 'tang_an_lushan_3', delay: 2 },
    },
    right: {
      label: 'Pedir ajuda aos nômades',
      effects: { exercito: 16, tesouro: -16, ceu: -10 },
      queueCard: { id: 'tang_an_lushan_3', delay: 2 },
    },
  },
  {
    id: 'tang_an_lushan_3',
    dynasties: ['tang'],
    isFollowUpOnly: true,
    characterId: 'general',
    prompt:
      'Após inverno amargo e cidades em cinzas, a rebelião cede. Cabe decidir como pacificar os oficiais que hesitaram.',
    left: {
      label: 'Anistia para curar o reino',
      effects: { povo: 16, ceu: 10, exercito: -12 },
    },
    right: {
      label: 'Julgar todos os traidores',
      effects: { exercito: 14, ceu: -6, povo: -14 },
    },
  },
  {
    id: 'tang_academia_hanlin',
    dynasties: ['tang'],
    unique: true,
    characterId: 'chanceler',
    prompt:
      'Poetas e eruditos reúnem-se às portas do palácio. Instituir a Academia Hanlin honrará as letras e orientará seus decretos.',
    left: {
      label: 'Priorizar escolas militares',
      effects: { exercito: 12, ceu: -8 },
    },
    right: {
      label: 'Fundar a Academia Hanlin',
      effects: { ceu: 16, povo: 8, tesouro: -12 },
      addFlags: ['academia_hanlin'],
    },
  },
  {
    id: 'tang_mercado_changan',
    dynasties: ['tang'],
    characterId: 'mercador',
    prompt:
      'No Mercado Ocidental de Chang\'an, mercadores persas, coreanos e monges negociam especiarias até depois do toque de recolher.',
    left: {
      label: 'Restringir estrangeiros',
      effects: { ceu: 8, tesouro: -10, povo: -6 },
    },
    right: {
      label: 'Estender as feiras noturnas',
      effects: { tesouro: 18, povo: 10, ceu: -8 },
    },
  },
  {
    id: 'tang_corte_luoyang',
    dynasties: ['tang'],
    characterId: 'imperatriz',
    prompt:
      'A nobreza oriental insiste em transferir a corte sazonal para Luoyang, enquanto a guarda prefere a segurança de Chang\'an.',
    left: {
      label: 'Permanecer em Chang\'an',
      effects: { exercito: 10, tesouro: 8, ceu: -6 },
    },
    right: {
      label: 'Partir em cortejo a Luoyang',
      effects: { ceu: 14, povo: 8, tesouro: -16 },
    },
  },
  {
    id: 'tang_xuanzang',
    dynasties: ['tang'],
    unique: true,
    characterId: 'astrologo',
    prompt:
      'O monge Xuanzang retornou da Índia com centenas de sutras e pede um pagode de pedra para traduzi-los em paz.',
    left: {
      label: 'Favorecer apenas ritos antigos',
      effects: { ceu: 6, povo: -10, tesouro: 8 },
    },
    right: {
      label: 'Erguer o Pagode do Ganso',
      effects: { ceu: 16, povo: 10, tesouro: -14 },
    },
  },
  {
    id: 'tang_peonias',
    dynasties: ['tang'],
    characterId: 'imperatriz',
    prompt:
      'Os jardins de peônias florescem sob o ouro da primavera. Os bardos aguardam o convite para declamar diante do trono.',
    left: {
      label: 'Poupar para os celeiros',
      effects: { povo: 10, tesouro: 10, ceu: -8 },
    },
    right: {
      label: 'Celebrar a grande florada',
      effects: { ceu: 14, tesouro: -12, povo: 6 },
    },
  },

  // =====================================
  // DINASTIA SONG (宋) — 8 cartas
  // =====================================
  {
    id: 'song_jurchen_1',
    dynasties: ['song'],
    unique: true,
    weight: 1.5,
    characterId: 'emissario',
    prompt:
      'Os guerreiros Jurchen avançam pelas planícies do norte e propõem aliança contra antigos rivais — exigindo prata anual.',
    left: {
      label: 'Fortificar rios ao sul',
      effects: { exercito: 12, tesouro: -10, ceu: -6 },
      queueCard: { id: 'song_jurchen_2', delay: 2 },
    },
    right: {
      label: 'Firmar aliança com prata',
      effects: { tesouro: -14, povo: 8, exercito: -6 },
      queueCard: { id: 'song_jurchen_2', delay: 2 },
    },
  },
  {
    id: 'song_jurchen_2',
    dynasties: ['song'],
    isFollowUpOnly: true,
    characterId: 'general',
    prompt:
      'Os Jurchen romperam a trégua e cercam Kaifeng! A muralha externa aguenta, mas as barcas de trigo foram barradas.',
    left: {
      label: 'Pagar tributo por trégua',
      effects: { tesouro: -18, povo: 10, exercito: -10 },
      queueCard: { id: 'song_jurchen_3', delay: 2 },
    },
    right: {
      label: 'Resistir com balistas e fogo',
      effects: { exercito: -10, povo: -10, ceu: 10 },
      queueCard: { id: 'song_jurchen_3', delay: 2 },
    },
  },
  {
    id: 'song_jurchen_3',
    dynasties: ['song'],
    isFollowUpOnly: true,
    characterId: 'chanceler',
    prompt:
      'O inverno forçou o recuo inimigo. Os generais querem retomar o norte; os ministros preferem consolidar o comércio marítimo.',
    left: {
      label: 'Consolidar a paz ao sul',
      effects: { tesouro: 18, povo: 12, exercito: -10 },
    },
    right: {
      label: 'Preparar contraofensiva',
      effects: { exercito: 16, ceu: 10, tesouro: -14 },
    },
  },
  {
    id: 'song_jiaozi',
    dynasties: ['song'],
    unique: true,
    characterId: 'mercador',
    prompt:
      'As moedas de ferro pesam demais para longas viagens. Os mercadores de Sichuan já confiam no papel-moeda Jiaozi.',
    left: {
      label: 'Exigir apenas metal cunhado',
      effects: { ceu: 8, tesouro: -8, povo: 4 },
    },
    right: {
      label: 'Oficializar notas Jiaozi',
      effects: { tesouro: 18, povo: 8, ceu: -6 },
      addFlags: ['moeda_jiaozi'],
    },
  },
  {
    id: 'song_polvora',
    dynasties: ['song'],
    unique: true,
    characterId: 'general',
    prompt:
      'Alquimistas que buscavam longevidade criaram um pó negro que explode em chamas. Nossos engenheiros querem usá-lo nas muralhas.',
    left: {
      label: 'Restringir aos fogos rituais',
      effects: { ceu: 10, exercito: -8 },
    },
    right: {
      label: 'Equipar o exército com fogo',
      effects: { exercito: 16, tesouro: -14, ceu: -6 },
      addFlags: ['polvora_imperial'],
    },
  },
  {
    id: 'song_bussola',
    dynasties: ['song'],
    characterId: 'mercador',
    prompt:
      'A agulha magnética guia juncos através da neblina espessa. Os capitães pedem cartas náuticas para negociar além do estreito.',
    left: {
      label: 'Controlar os portos de perto',
      effects: { ceu: 8, tesouro: -6 },
    },
    right: {
      label: 'Incentivar frotas mercantes',
      effects: { tesouro: 16, povo: 8, exercito: -6 },
    },
  },
  {
    id: 'song_tipografia',
    dynasties: ['song'],
    characterId: 'chanceler',
    prompt:
      'Bi Sheng moldou caracteres móveis em argila cozida. Agora tratados agrícolas e clássicos podem ser impressos em dias.',
    left: {
      label: 'Reservar à Chancelaria',
      effects: { ceu: -6, tesouro: 10 },
    },
    right: {
      label: 'Difundir pelas províncias',
      effects: { povo: 14, ceu: 12, tesouro: -12 },
    },
  },
  {
    id: 'song_neoconfucionismo',
    dynasties: ['song'],
    characterId: 'astrologo',
    prompt:
      'Mestres de celadon e bambu propõem renovar os ritos pela contemplação e disciplina moral em todas as escolas.',
    left: {
      label: 'Atenuar o rigor dos ritos',
      effects: { povo: 12, ceu: -10 },
    },
    right: {
      label: 'Apoiar a nova filosofia',
      effects: { ceu: 16, tesouro: -8, povo: -6 },
    },
  },

  // =====================================
  // DINASTIA MING (明) — 8 cartas
  // =====================================
  {
    id: 'ming_zheng_he_1',
    dynasties: ['ming'],
    unique: true,
    weight: 1.5,
    characterId: 'eunuco',
    prompt:
      'O almirante Zheng He apresenta planos de navios-tesouro de nove mastros para levar o nome Ming até a África e a Arábia.',
    left: {
      label: 'Guardar a prata nos cofres',
      effects: { tesouro: 12, ceu: -8, exercito: 6 },
      queueCard: { id: 'ming_zheng_he_2', delay: 2 },
    },
    right: {
      label: 'Lançar a Frota do Tesouro',
      effects: { tesouro: -18, ceu: 12, exercito: 10 },
      queueCard: { id: 'ming_zheng_he_2', delay: 2 },
    },
  },
  {
    id: 'ming_zheng_he_2',
    dynasties: ['ming'],
    isFollowUpOnly: true,
    characterId: 'mercador',
    prompt:
      'Chegam cartas de Calecute e Ormuz: a esquadra impressionou sultões e comerciantes, mas uma tormenta danificou três galeões.',
    left: {
      label: 'Ordenar regresso cauteloso',
      effects: { tesouro: -6, povo: 8, ceu: -6 },
      queueCard: { id: 'ming_zheng_he_3', delay: 2 },
    },
    right: {
      label: 'Autorizar reparos e seguir',
      effects: { tesouro: -14, ceu: 10, exercito: 8 },
      queueCard: { id: 'ming_zheng_he_3', delay: 2 },
    },
  },
  {
    id: 'ming_zheng_he_3',
    dynasties: ['ming'],
    isFollowUpOnly: true,
    characterId: 'eunuco',
    prompt:
      'A frota ancora sob aclamação trazendo marfim, âmbar, mapas celestes e embaixadores de trinta reinos distantes.',
    left: {
      label: 'Encerrar viagens no auge',
      effects: { tesouro: 18, povo: 8, ceu: 8 },
      addFlags: ['frota_tesouro'],
    },
    right: {
      label: 'Consagrar rotas oceânicas',
      effects: { tesouro: 14, ceu: 16, exercito: 8 },
      addFlags: ['frota_tesouro'],
    },
  },
  {
    id: 'ming_cidade_proibida',
    dynasties: ['ming'],
    unique: true,
    characterId: 'chanceler',
    prompt:
      'Arquitetos propõem erguer um complexo palaciano em laca vermelha e mármore branco, alinhado exatamente à Estrela Polar.',
    left: {
      label: 'Reformar o palácio antigo',
      effects: { povo: 10, tesouro: 10, ceu: -8 },
    },
    right: {
      label: 'Erguer a Cidade Proibida',
      effects: { ceu: 18, tesouro: -18, povo: -8 },
      addFlags: ['cidade_proibida'],
    },
  },
  {
    id: 'ming_piratas_wokou',
    dynasties: ['ming'],
    characterId: 'general',
    prompt:
      'Corsários Wokou saqueiam aldeias costeiras de Fujian e Zhejiang durante as noites sem lua.',
    left: {
      label: 'Proibir o comércio marítimo',
      effects: { tesouro: -14, povo: -8, exercito: 10 },
    },
    right: {
      label: 'Armar patrulhas navais',
      effects: { exercito: 14, povo: 10, tesouro: -14 },
    },
  },
  {
    id: 'ming_dongchang',
    dynasties: ['ming'],
    characterId: 'eunuco',
    prompt:
      'O Depósito Oriental oferece vigiar secretamente magistrados suspeitos de desviar impostos da porcelana e da seda.',
    left: {
      label: 'Confiar nos censores reais',
      effects: { ceu: 12, tesouro: -8 },
    },
    right: {
      label: 'Expandir o tribunal Dongchang',
      effects: { tesouro: 16, povo: -12, ceu: -10 },
      addFlags: ['eunucos_fortes'],
    },
  },
  {
    id: 'ming_jingdezhen',
    dynasties: ['ming'],
    characterId: 'mercador',
    prompt:
      'Os fornos de Jingdezhen dominaram o azul-cobalto Qinghua. Mercadores estrangeiros pagam o dobro por cada vaso intacto.',
    left: {
      label: 'Guardar peças na corte',
      effects: { ceu: 12, tesouro: -6 },
    },
    right: {
      label: 'Exportar lotes ao ocidente',
      effects: { tesouro: 20, povo: 6, ceu: -8 },
    },
  },
  {
    id: 'ming_yongle_enciclopedia',
    dynasties: ['ming'],
    characterId: 'astrologo',
    prompt:
      'Dois mil sábios propõem compilar todo o conhecimento conhecido em uma enciclopédia de onze mil volumes.',
    left: {
      label: 'Copiar apenas os clássicos',
      effects: { tesouro: 10, ceu: -6 },
    },
    right: {
      label: 'Encomendar a grande obra',
      effects: { ceu: 16, povo: 8, tesouro: -14 },
    },
  },

  // =====================================
  // DINASTIA QIN (秦) — 8 cartas
  // =====================================
  {
    id: 'qin_elixir_1',
    dynasties: ['qin'],
    unique: true,
    weight: 1.5,
    characterId: 'astrologo',
    prompt:
      'O alquimista Xu Fu jura conhecer a ilha onde brota a erva da vida eterna e pede uma frota com jovens e sementes.',
    left: {
      label: 'Desconfiar dos alquimistas',
      effects: { tesouro: 10, povo: 8, ceu: -8 },
      queueCard: { id: 'qin_elixir_2', delay: 2 },
    },
    right: {
      label: 'Financiar a busca do elixir',
      effects: { tesouro: -16, ceu: 14, povo: -8 },
      queueCard: { id: 'qin_elixir_2', delay: 2 },
    },
  },
  {
    id: 'qin_elixir_2',
    dynasties: ['qin'],
    isFollowUpOnly: true,
    characterId: 'eunuco',
    prompt:
      'Os navios não retornaram, mas mestres taoistas oferecem pílulas de cinábrio e mercúrio que prometem preservar o espírito.',
    left: {
      label: 'Recusar as pílulas escuras',
      effects: { ceu: -6, povo: 10, exercito: 6 },
      queueCard: { id: 'qin_elixir_3', delay: 2 },
    },
    right: {
      label: 'Provar uma pequena dose',
      effects: { ceu: 16, povo: -10, tesouro: -8 },
      queueCard: { id: 'qin_elixir_3', delay: 2 },
    },
  },
  {
    id: 'qin_elixir_3',
    dynasties: ['qin'],
    isFollowUpOnly: true,
    characterId: 'astrologo',
    prompt:
      'O horizonte permanece silencioso. Sábios murmúram que a verdadeira imortalidade está na ordem das leis, não em poções.',
    left: {
      label: 'Gravar o nome em bronze',
      effects: { ceu: 12, exercito: 10, tesouro: -10 },
    },
    right: {
      label: 'Cuidar das terras e do povo',
      effects: { povo: 16, tesouro: 8, ceu: -6 },
    },
  },
  {
    id: 'qin_terracota',
    dynasties: ['qin'],
    unique: true,
    characterId: 'general',
    prompt:
      'Milhares de escultores oferecem moldar um exército inteiro em terracota, com rostos únicos, para guardar o mausoléu imperial.',
    left: {
      label: 'Poupar artesãos e cofres',
      effects: { povo: 12, tesouro: 10, ceu: -10 },
    },
    right: {
      label: 'Moldar o Exército de Terracota',
      effects: { ceu: 16, exercito: 12, tesouro: -18 },
      addFlags: ['exercito_terracota'],
    },
  },
  {
    id: 'qin_unificacao_escrita',
    dynasties: ['qin'],
    unique: true,
    characterId: 'chanceler',
    prompt:
      'Os reinos conquistados usam escritas, pesos e eixos de carroça distintos. Um único padrão unirá o império sob sua voz.',
    left: {
      label: 'Respeitar os costumes locais',
      effects: { povo: 12, exercito: -10, ceu: -6 },
    },
    right: {
      label: 'Unificar escrita e medidas',
      effects: { ceu: 14, tesouro: 12, povo: -14 },
    },
  },
  {
    id: 'qin_edito_legalista',
    dynasties: ['qin'],
    characterId: 'chanceler',
    prompt:
      'O chanceler Li Si aconselha recolher velhos tratados que incitam saudade dos reinos divididos e manter só textos úteis.',
    left: {
      label: 'Poupar as antigas escolas',
      effects: { povo: 10, ceu: 10, exercito: -10 },
    },
    right: {
      label: 'Promulgar rigor legalista',
      effects: { exercito: 16, tesouro: 8, ceu: -16 },
    },
  },
  {
    id: 'qin_canal_lingqu',
    dynasties: ['qin'],
    characterId: 'general',
    prompt:
      'Um canal ligando dois grandes rios permitiria suprir nossas guarnições no sul durante todo o ano.',
    left: {
      label: 'Transportar por trilhas',
      effects: { povo: 8, exercito: -10 },
    },
    right: {
      label: 'Escavar o Canal Lingqu',
      effects: { exercito: 14, tesouro: -14, povo: -8 },
    },
  },
  {
    id: 'qin_leis_bronze',
    dynasties: ['qin'],
    characterId: 'campones',
    prompt:
      'As penalidades escritas no bronze são severas até para atrasos em estradas lamacentas. As aldeias tremem de medo.',
    left: {
      label: 'Abrandar em caso de chuva',
      effects: { povo: 16, exercito: -8, tesouro: -6 },
    },
    right: {
      label: 'Manter a lei inflexível',
      effects: { exercito: 14, tesouro: 10, povo: -16 },
    },
  },

  // =====================================
  // DINASTIA YUAN (元) — 8 cartas
  // =====================================
  {
    id: 'yuan_turbantes_1',
    dynasties: ['yuan'],
    unique: true,
    weight: 1.5,
    characterId: 'campones',
    prompt:
      'Após enchentes e tributos pesados no canal, lavradores atam panos vermelhos na testa cantando a queda dos senhores da estepe.',
    left: {
      label: 'Aliviar impostos do trigo',
      effects: { povo: 14, tesouro: -14, ceu: 6 },
      queueCard: { id: 'yuan_turbantes_2', delay: 2 },
    },
    right: {
      label: 'Enviar cavalaria às aldeias',
      effects: { exercito: 10, povo: -16, tesouro: -6 },
      queueCard: { id: 'yuan_turbantes_2', delay: 2 },
    },
  },
  {
    id: 'yuan_turbantes_2',
    dynasties: ['yuan'],
    isFollowUpOnly: true,
    characterId: 'general',
    prompt:
      'Os Turbantes Vermelhos bloquearam as barcas de arroz no sul. A capital sente a falta dos grãos antes do solstício.',
    left: {
      label: 'Negociar passagem livre',
      effects: { tesouro: -14, povo: 10, exercito: -10 },
      queueCard: { id: 'yuan_turbantes_3', delay: 2 },
    },
    right: {
      label: 'Romper o bloqueio pela força',
      effects: { exercito: -12, tesouro: 10, ceu: -6 },
      queueCard: { id: 'yuan_turbantes_3', delay: 2 },
    },
  },
  {
    id: 'yuan_turbantes_3',
    dynasties: ['yuan'],
    isFollowUpOnly: true,
    characterId: 'chanceler',
    prompt:
      'A rebelião se espalhou em múltiplos condados. Só a união entre generais das estepes e magistrados Han salvará a paz.',
    left: {
      label: 'Nomear governadores locais',
      effects: { povo: 16, ceu: 10, exercito: -12 },
    },
    right: {
      label: 'Concentrar tropas na capital',
      effects: { exercito: 16, povo: -14, tesouro: -10 },
    },
  },
  {
    id: 'yuan_correio_yam',
    dynasties: ['yuan'],
    unique: true,
    characterId: 'emissario',
    prompt:
      'A rede postal Yam une o deserto ao mar com cavalos descansados em cada estalagem. Uma ordem cruza o império em poucos dias.',
    left: {
      label: 'Manter estalagens regionais',
      effects: { tesouro: 10, povo: 6, exercito: -8 },
    },
    right: {
      label: 'Expandir a Rede Yam',
      effects: { exercito: 12, povo: 8, tesouro: -14 },
      addFlags: ['correio_yam'],
    },
  },
  {
    id: 'yuan_marco_polo',
    dynasties: ['yuan'],
    unique: true,
    characterId: 'mercador',
    prompt:
      'Um jovem viajante vindo de Veneza encanta a corte com mapas do ocidente e pede um selo dourado para percorrer as províncias.',
    left: {
      label: 'Agradecer e dispensá-lo',
      effects: { ceu: 6, tesouro: 6 },
    },
    right: {
      label: 'Conceder-lhe passe imperial',
      effects: { tesouro: 14, ceu: 10, exercito: -8 },
    },
  },
  {
    id: 'yuan_estepes_mandarins',
    dynasties: ['yuan'],
    characterId: 'chanceler',
    prompt:
      'Príncipes mongóis exigem preferência nos cargos altos, enquanto eruditos chineses reclamam o retorno do mérito nos exames.',
    left: {
      label: 'Favorecer os príncipes da estepe',
      effects: { exercito: 14, povo: -12, ceu: -6 },
    },
    right: {
      label: 'Equilibrar cargos com letrados',
      effects: { ceu: 12, povo: 12, exercito: -12 },
    },
  },
  {
    id: 'yuan_armada_leste',
    dynasties: ['yuan'],
    characterId: 'general',
    prompt:
      'Os comandantes pedem uma grande armada para exigir tributos das ilhas do mar oriental antes dos ventos de outono.',
    left: {
      label: 'Adiar a expedição naval',
      effects: { tesouro: 12, povo: 8, exercito: -10 },
    },
    right: {
      label: 'Zarpar contra as ilhas',
      effects: { exercito: 14, tesouro: -18, ceu: -6 },
    },
  },
  {
    id: 'yuan_observatorio',
    dynasties: ['yuan'],
    characterId: 'astrologo',
    prompt:
      'Guo Shoujing projetou novos instrumentos de bronze para medir os solstícios com precisão nunca vista na Ásia.',
    left: {
      label: 'Manter tábuas antigas',
      effects: { tesouro: 8, ceu: -6 },
    },
    right: {
      label: 'Erguer o observatório real',
      effects: { ceu: 16, povo: 8, tesouro: -12 },
    },
  },
];

// =============================================================================
// CARTAS REATIVAS A DECRETOS / FLAGS ATIVOS — 8 cartas
// =============================================================================
export const FLAG_REACTIVE_CARDS = [
  {
    id: 'reativa_muralha',
    characterId: 'general',
    weight: 1.45,
    condition: (state) => state.flags.includes('muralha_erguida'),
    prompt:
      'As torres da Grande Muralha avisaram fumaça ao longe horas antes da invasão! Podemos cobrar pedágio nas portas ou reforçar os baluartes.',
    left: {
      label: 'Cobrar pedágio de passagem',
      effects: { tesouro: 16, exercito: -6, povo: -6 },
    },
    right: {
      label: 'Reforçar a guarnição norte',
      effects: { exercito: 14, povo: 8, tesouro: -10 },
    },
  },
  {
    id: 'reativa_keju',
    characterId: 'chanceler',
    weight: 1.4,
    condition: (state) => state.flags.includes('exames_keju'),
    prompt:
      'Um jovem aprovado nos Exames Imperiais descobriu fraudes em três celeiros fiscais. Premiar seu zelo ou poupar os nobres envolvidos?',
    left: {
      label: 'Acalmar a nobreza local',
      effects: { ceu: -8, tesouro: 10, exercito: 6 },
    },
    right: {
      label: 'Promover o jovem letrado',
      effects: { ceu: 14, povo: 12, tesouro: 6 },
    },
  },
  {
    id: 'reativa_calendario',
    characterId: 'astrologo',
    weight: 1.35,
    condition: (state) => state.flags.includes('calendario_reformado'),
    prompt:
      'Graças ao novo calendário, o plantio coincidiu exatamente com as chuvas da primavera. As aldeias celebram o prodígio.',
    left: {
      label: 'Consagrar colheita ao Altar',
      effects: { ceu: 16, tesouro: -6, povo: 6 },
    },
    right: {
      label: 'Armazenar o excedente real',
      effects: { povo: 12, tesouro: 14 },
    },
  },
  {
    id: 'reativa_diques',
    characterId: 'campones',
    weight: 1.35,
    condition: (state) => state.flags.includes('diques_reforcados'),
    prompt:
      'As águas do Rio Amarelo subiram de novo, mas os diques reforçados seguraram a enchente! Os lavradores agradecem de joelhos.',
    left: {
      label: 'Inspecionar e poupar prata',
      effects: { tesouro: 12, povo: 6 },
    },
    right: {
      label: 'Erguer comportas extras',
      effects: { povo: 16, ceu: 8, tesouro: -10 },
    },
  },
  {
    id: 'reativa_rota',
    characterId: 'mercador',
    weight: 1.45,
    condition: (state) => state.flags.includes('rota_aberta'),
    prompt:
      'Uma caravana da Rota da Seda trouxe vidro colorido, açafrão e sedas raras. As feiras da capital transbordam de ouro.',
    left: {
      label: 'Taxar o luxo estrangeiro',
      effects: { tesouro: 18, ceu: -6, povo: -4 },
    },
    right: {
      label: 'Isentar e atrair mais rotas',
      effects: { tesouro: 12, povo: 12, ceu: 6 },
    },
  },
  {
    id: 'reativa_eunucos',
    characterId: 'eunuco',
    weight: 1.5,
    condition: (state) => state.flags.includes('eunucos_fortes'),
    prompt:
      'Meus agentes ouviram ministros murmurando sobre o preço do chá e do sal. Um aviso firme manterá o silêncio nos corredores.',
    left: {
      label: 'Frear o zelo dos eunucos',
      effects: { ceu: 12, povo: 8, tesouro: -8 },
      removeFlags: ['eunucos_fortes'],
    },
    right: {
      label: 'Confiscar bens dos suspeitos',
      effects: { tesouro: 18, ceu: -14, povo: -8 },
    },
  },
  {
    id: 'reativa_fome',
    characterId: 'campones',
    weight: 1.7,
    condition: (state) => state.flags.includes('fome_ativa'),
    prompt:
      'A fome ainda ronda as aldeias do vale. Famílias trocam móveis de família por uma tigela de painço.',
    left: {
      label: 'Aguardar a próxima colheita',
      effects: { povo: -14, tesouro: 10, ceu: -8 },
    },
    right: {
      label: 'Importar grãos do sul',
      effects: { povo: 18, tesouro: -16 },
      removeFlags: ['fome_ativa'],
    },
  },
  {
    id: 'reativa_seita',
    characterId: 'astrologo',
    weight: 1.65,
    condition: (state) => state.flags.includes('seita_ativa'),
    prompt:
      'Pregadores com lenços amarelos erguem altares improvisados nas encruzilhadas dizendo que o Céu pede mudança.',
    left: {
      label: 'Debater com mestres letrados',
      effects: { ceu: 14, povo: 8, tesouro: -8 },
      removeFlags: ['seita_ativa'],
    },
    right: {
      label: 'Dispersar os altares à força',
      effects: { exercito: 10, povo: -14, ceu: -6 },
      removeFlags: ['seita_ativa'],
    },
  },
];

// =============================================================================
// CARTAS DE MEMÓRIA DO PREDECESSOR — 8 cartas (abertura pós-morte)
// =============================================================================
export const PREDECESSOR_MEMORY_CARDS = [
  {
    id: 'mem_ceu_low',
    isFollowUpOnly: true,
    characterId: 'astrologo',
    prompt:
      'Os presságios sombrios que encerraram o reinado anterior ainda inquietam o palácio. Como Vossa Majestade inaugurará seu mandato?',
    left: {
      label: 'Governar com pragmatismo',
      effects: { tesouro: 10, exercito: 6, ceu: -6 },
    },
    right: {
      label: 'Oferecer sacrifício ao Céu',
      effects: { ceu: 14, tesouro: -10 },
    },
  },
  {
    id: 'mem_ceu_high',
    isFollowUpOnly: true,
    characterId: 'chanceler',
    prompt:
      'Após anos de teocracia rígida, o trono enfim volta a ouvir vozes humanas. Os sacerdotes testam se você também se curvará.',
    left: {
      label: 'Reduzir o poder dos templos',
      effects: { ceu: -10, tesouro: 10, povo: 8 },
    },
    right: {
      label: 'Respeitar os antigos ritos',
      effects: { ceu: 10, povo: -6 },
    },
  },
  {
    id: 'mem_povo_low',
    isFollowUpOnly: true,
    characterId: 'campones',
    prompt:
      'As aldeias ainda lembram a fome do último soberano. Um gesto de clemência na coroação pode evitar novas foices erguidas.',
    left: {
      label: 'Reforçar a guarda da cidade',
      effects: { exercito: 10, povo: -8 },
    },
    right: {
      label: 'Abrir celeiros de coroação',
      effects: { povo: 14, tesouro: -10 },
    },
  },
  {
    id: 'mem_povo_high',
    isFollowUpOnly: true,
    characterId: 'chanceler',
    prompt:
      'As assembleias populares acreditam mandar mais que a própria coroa. O império observa quem realmente segura o selo de jade.',
    left: {
      label: 'Reafirmar o rito imperial',
      effects: { ceu: 10, povo: -10, exercito: 6 },
    },
    right: {
      label: 'Ouvir conselhos das aldeias',
      effects: { povo: 10, tesouro: -8 },
    },
  },
  {
    id: 'mem_exercito_low',
    isFollowUpOnly: true,
    characterId: 'general',
    prompt:
      'O antigo trono caiu com fronteiras despidas. Precisamos reconstruir muralhas e treinar arqueiros antes que a poeira suba de novo.',
    left: {
      label: 'Negociar paz com os vizinhos',
      effects: { povo: 8, tesouro: -8, exercito: -6 },
    },
    right: {
      label: 'Convocar novos lanceiros',
      effects: { exercito: 14, tesouro: -10 },
    },
  },
  {
    id: 'mem_exercito_high',
    isFollowUpOnly: true,
    characterId: 'imperatriz',
    prompt:
      'Ainda ressoa o golpe militar que derrubou seu antecessor. Os generais juram lealdade com as mãos perto do punho da espada.',
    left: {
      label: 'Afastar comandantes ousados',
      effects: { exercito: -10, ceu: 10, tesouro: 6 },
    },
    right: {
      label: 'Conquistar seu respeito',
      effects: { exercito: 10, tesouro: -10 },
    },
  },
  {
    id: 'mem_tesouro_low',
    isFollowUpOnly: true,
    characterId: 'mercador',
    prompt:
      'Herdamos cofres quase vazios e credores impacientes. A primeira decisão deve restaurar a confiança na prata imperial.',
    left: {
      label: 'Reduzir gastos do palácio',
      effects: { tesouro: 12, ceu: -6 },
    },
    right: {
      label: 'Estimular feiras e estradas',
      effects: { tesouro: 10, povo: 8, exercito: -6 },
    },
  },
  {
    id: 'mem_tesouro_high',
    isFollowUpOnly: true,
    characterId: 'eunuco',
    prompt:
      'O veneno na taça de ouro do antigo imperador ainda assombra a cozinha real. A corte inteira vigia o destino da riqueza.',
    left: {
      label: 'Partilhar prata em obras',
      effects: { tesouro: -10, povo: 12, ceu: 6 },
    },
    right: {
      label: 'Manter estrita guarda fiscal',
      effects: { tesouro: 8, exercito: 6, povo: -6 },
    },
  },
];

// =============================================================================
// CARTA CERIMONIAL DE TRANSIÇÃO DE DINASTIA (Ano 400)
// =============================================================================
export const DYNASTY_TRANSITION_CARD = {
  id: 'transicao_dinastica',
  isFollowUpOnly: true,
  isDynastyTransition: true,
  characterId: 'astrologo',
  prompt:
    'Quatro séculos se cumpriram e o ciclo celestial chega ao fim. Um novo fundador prepara-se para receber o Mandato do Céu.',
  left: {
    label: 'Abdicar em paz celestial',
    effects: { ceu: 12, povo: 10 },
  },
  right: {
    label: 'Refundar o império pela força',
    effects: { exercito: 14, ceu: -6 },
  },
};
