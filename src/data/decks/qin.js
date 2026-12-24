import { buildDynastyDeck } from './builder.js';

const QIN_EVENTS = [
  // 1. O Elixir da Imortalidade de Xu Fu
  {
    id: 'elixir',
    title: 'O Elixir de Xu Fu',
    weight: 1.5,
    stages: {
      intro: {
        id: 'qin_elixir_1',
        char: 'astrologo',
        prompt: 'O alquimista Xu Fu jura conhecer a ilha onde brota a erva da vida eterna e pede uma frota com jovens e sementes.',
        l: ['Desconfiar dos alquimistas', { tesouro: 8, povo: 8, ceu: -6 }],
        r: ['Financiar a busca do elixir', { tesouro: -14, ceu: 12, povo: -6 }],
      },
      branchLeft: {
        id: 'qin_elixir_2',
        char: 'chanceler',
        prompt: 'Apesar da recusa, magos itinerantes oferecem fórmulas de longa vida em troca de ouro nos corredores do palácio.',
        l: ['Expulsar os magos charlatães', { ceu: -4, povo: 10, tesouro: 6 }],
        r: ['Testar ervas com médicos reais', { ceu: 10, tesouro: -8 }],
      },
      branchRight: {
        id: 'qin_elixir_2b',
        char: 'eunuco',
        prompt: 'Os navios de Xu Fu não voltaram, mas mestres taoistas oferecem pílulas de cinábrio prometendo preservar o espírito.',
        l: ['Recusar as pílulas escuras', { ceu: -4, povo: 10, exercito: 4 }],
        r: ['Provar uma pequena dose', { ceu: 14, povo: -8, tesouro: -6 }],
      },
      climax: {
        id: 'qin_elixir_3',
        char: 'astrologo',
        prompt: 'O horizonte permanece silencioso. Sábios sussurram que a verdadeira imortalidade está nas leis justas, não em poções.',
        l: ['Gravar o nome em bronze', { ceu: 12, exercito: 8, tesouro: -8 }],
        r: ['Cuidar das terras e do povo', { povo: 14, tesouro: 6, ceu: -4 }],
      },
      epilogue: {
        char: 'chanceler',
        prompt: 'As lendas sobre a frota perdida atravessam os mares orientais enquanto o império volta os olhos à terra firme.',
        l: ['Proibir viagens sem selo', { exercito: 10, tesouro: 6 }],
        r: ['Preservar receitas botânicas', { povo: 10, ceu: 6 }],
      },
    },
  },
  // 2. O Exército de Terracota
  {
    id: 'terracota',
    title: 'O Exército de Terracota',
    stages: {
      intro: {
        char: 'general',
        prompt: 'Milhares de escultores oferecem moldar um exército inteiro em terracota, com rostos únicos, para guardar o mausoléu imperial.',
        l: ['Poupar artesãos e cofres', { povo: 12, tesouro: 8, ceu: -8 }],
        r: ['Moldar Exército de Terracota', { ceu: 14, exercito: 10, tesouro: -16 }, { addFlags: ['exercito_terracota'] }],
      },
      branchLeft: {
        char: 'astrologo',
        prompt: 'Os sacerdotes lembram que a grandeza do fundador precisa de uma guarda eterna digna do mundo celeste.',
        l: ['Erguer apenas muralha externa', { tesouro: 6, ceu: 4 }],
        r: ['Esculpir ao menos uma falange', { ceu: 12, exercito: 8, tesouro: -10 }, { addFlags: ['exercito_terracota'] }],
      },
      branchRight: {
        char: 'campones',
        prompt: 'Cada guerreiro recebe bigode, armadura e penteado distintos; os oleiros exigem selo de autoria e melhores refeições.',
        l: ['Cobrar metas severas', { exercito: 8, povo: -10 }],
        r: ['Aprovar selos e boas rações', { povo: 12, ceu: 6, tesouro: -8 }],
      },
      climax: {
        char: 'general',
        prompt: 'Oito mil guerreiros e cavalos em cores vivas perfilam-se em silêncio absoluto prontos para o além.',
        l: ['Pintar com cinábrio e laca', { ceu: 14, tesouro: -8 }],
        r: ['Armar com lanças reais', { exercito: 14, tesouro: -6 }],
      },
      epilogue: {
        char: 'chanceler',
        prompt: 'Quando a câmara for selada, a memória desta legião permanecerá intacta por milênios.',
        l: ['Manter segredo absoluto', { ceu: 10, exercito: 6 }],
        r: ['Homenagear os mestres oleiros', { povo: 12, ceu: 6 }],
      },
    },
  },
  // 3. A Unificação da Escrita e dos Eixos
  {
    id: 'unificacao_escrita',
    title: 'Unificação da Escrita e Eixos',
    stages: {
      intro: {
        char: 'chanceler',
        prompt: 'Os antigos reinos usam escritas, pesos e eixos de carroça distintos. Um único padrão unirá todo o império.',
        l: ['Respeitar costumes locais', { povo: 10, exercito: -8, ceu: -4 }],
        r: ['Unificar escrita e medidas', { ceu: 12, tesouro: 10, povo: -10 }],
      },
      branchLeft: {
        char: 'mercador',
        prompt: 'Carroças de províncias diferentes travam nas trilhas e pesos falsos geram brigas nas feiras.',
        l: ['Manter balanças regionais', { tesouro: -4, povo: 4 }],
        r: ['Padronizar ao menos os eixos', { tesouro: 10, exercito: 6 }],
      },
      branchRight: {
        char: 'chanceler',
        prompt: 'Escribas gravam os novos caracteres selo-pequeno em tábuas e pedras para instruir todos os condados.',
        l: ['Punir erros com rigor', { exercito: 8, povo: -8 }],
        r: ['Enviar mestres às vilas', { ceu: 12, povo: 10, tesouro: -6 }],
      },
      climax: {
        char: 'mercador',
        prompt: 'As carroças agora deslizam nos mesmos sulcos do mar às montanhas, dobrando a velocidade dos negócios.',
        l: ['Cobrar pequeno pedágio viário', { tesouro: 14, povo: -4 }],
        r: ['Manter estradas desimpedidas', { povo: 12, tesouro: 8 }],
      },
      epilogue: {
        char: 'astrologo',
        prompt: 'Uma única língua escrita ligará gerações chinesas mesmo quando impérios nascerem e caírem.',
        l: ['Preservar moldes de bronze', { ceu: 12, tesouro: 4 }],
        r: ['Instruir filhos de camponeses', { povo: 12, ceu: 6 }],
      },
    },
  },
  // 4. O Édito Legalista dos Livros
  {
    id: 'edito_legalista',
    title: 'O Édito Legalista',
    stages: {
      intro: {
        char: 'chanceler',
        prompt: 'O chanceler Li Si aconselha recolher velhos livros que incitam saudade dos reinos divididos e guardar só manuais úteis.',
        l: ['Poupar as antigas escolas', { povo: 10, ceu: 10, exercito: -8 }],
        r: ['Promulgar rigor legalista', { exercito: 14, tesouro: 6, ceu: -14 }],
      },
      branchLeft: {
        char: 'general',
        prompt: 'Sábios nostálgicos declamam canções dos antigos reinos em banquetes, questionando as novas leis unificadas.',
        l: ['Tolerar o debate poético', { povo: 8, ceu: 6, exercito: -6 }],
        r: ['Advertir chefes regionais', { exercito: 8, ceu: -4 }],
      },
      branchRight: {
        char: 'campones',
        prompt: 'Os livros de medicina, agricultura e adivinhação são poupados, mas eruditos escondem rolos sob os assoalhos.',
        l: ['Vasculhar todas as casas', { exercito: 10, povo: -12, ceu: -8 }],
        r: ['Recolher só na biblioteca real', { ceu: 8, tesouro: 6 }],
      },
      climax: {
        char: 'chanceler',
        prompt: 'Um mestre alega que quem esquece a história perde o espelho que evita repetir os erros do passado.',
        l: ['Ignorar e impor silêncio', { exercito: 10, ceu: -8 }],
        r: ['Guardar cópias no arquivo real', { ceu: 12, povo: 8 }],
      },
      epilogue: {
        char: 'chanceler',
        prompt: 'As leis escritas no ferro mantêm disciplina severa, mas o coração dos eruditos aguarda tempos mais brandos.',
        l: ['Equilibrar lei e clemência', { povo: 12, ceu: 8 }],
        r: ['Manter pulso firme legalista', { exercito: 12, tesouro: 6 }],
      },
    },
  },
  // 5. O Canal Lingqu
  {
    id: 'canal_lingqu',
    title: 'O Canal Lingqu',
    stages: {
      intro: {
        char: 'general',
        prompt: 'Um canal ligando dois grandes rios permitirá levar arroz e armas ao sul durante todo o ano sem subir serras.',
        l: ['Transportar por trilhas', { povo: 8, exercito: -8 }],
        r: ['Escavar o Canal Lingqu', { exercito: 12, tesouro: -12, povo: -6 }],
      },
      branchLeft: {
        char: 'general',
        prompt: 'As mulas de carga atrasam nas passagens úmidas e as tropas meridionais enfrentam falta de farinha.',
        l: ['Reduzir o efetivo no sul', { exercito: -8, tesouro: 6 }],
        r: ['Aprovar a obra do canal', { exercito: 10, tesouro: -10 }],
      },
      branchRight: {
        char: 'campones',
        prompt: 'Com um grande dique em forma de relha de arado, engenheiros dividem a correnteza em dois rios navegáveis!',
        l: ['Forçar inauguração imediata', { exercito: 8, povo: -8 }],
        r: ['Reforçar margens de pedra', { povo: 10, tesouro: -6 }, { addFlags: ['diques_reforcados'] }],
      },
      climax: {
        char: 'mercador',
        prompt: 'Barcas carregadas atravessam facilmente as comportas de pedra, ligando o norte e o extremo sul pela água.',
        l: ['Cobrar taxa comercial', { tesouro: 14, povo: -4 }],
        r: ['Manter trânsito livre', { povo: 12, exercito: 6 }],
      },
      epilogue: {
        char: 'chanceler',
        prompt: 'O Canal Lingqu serve ao império como obra-prima de engenharia hidráulica por séculos.',
        l: ['Erguer marco aos construtores', { ceu: 10, povo: 6 }],
        r: ['Manter guarda de comporta', { exercito: 10, tesouro: 4 }],
      },
    },
  },
  // 6. As Leis de Bronze de Shang Yang
  {
    id: 'leis_bronze',
    title: 'As Leis de Bronze',
    stages: {
      intro: {
        char: 'campones',
        prompt: 'As penas gravadas no bronze são severas até para atrasos em estradas lamacentas. As aldeias vivem em sobressalto.',
        l: ['Abrandar em caso de chuva', { povo: 14, exercito: -6, tesouro: -4 }],
        r: ['Manter a lei inflexível', { exercito: 12, tesouro: 8, povo: -14 }],
      },
      branchLeft: {
        char: 'chanceler',
        prompt: 'Os magistrados agradecem a flexibilidade que evita motins durante o inverno severo.',
        l: ['Tornar permanentes as exceções', { povo: 10, ceu: 6 }],
        r: ['Aplicar só com prova clara', { ceu: 10, tesouro: 6 }],
      },
      branchRight: {
        char: 'general',
        prompt: 'A disciplina férrea mantém os comboios pontuais, mas lavradores fogem para as florestas temendo punições.',
        l: ['Caçar desertores nas matas', { exercito: 8, povo: -10 }],
        r: ['Perdoar quem voltar à lavoura', { povo: 12, tesouro: 4 }],
      },
      climax: {
        char: 'chanceler',
        prompt: 'Nobres também cometem infrações — a verdadeira força da lei está em aplicá-la até aos poderosos.',
        l: ['Poupar famílias antigas', { tesouro: 8, ceu: -10 }],
        r: ['Julgar nobres como comuns', { ceu: 14, povo: 12 }],
      },
      epilogue: {
        char: 'chanceler',
        prompt: 'Recompensas claras e punições justas sustentam a paz sem precisar de chicotes diários.',
        l: ['Publicar tábuas em praça', { povo: 10, ceu: 6 }],
        r: ['Premiar vilas ordeiras', { tesouro: 10, povo: 6 }],
      },
    },
  },
  // 7. A Moeda Banliang de Cobre
  {
    id: 'moeda_banliang',
    title: 'A Moeda Banliang',
    stages: {
      intro: {
        char: 'mercador',
        prompt: 'As velhas moedas em forma de faca e concha confundem as feiras. Propõe-se cunhar a moeda redonda Banliang com furo quadrado.',
        l: ['Permitir moedas antigas ainda', { povo: 6, tesouro: -6 }],
        r: ['Unificar com a moeda Banliang', { tesouro: 14, ceu: 8, povo: -6 }],
      },
      branchLeft: {
        char: 'mercador',
        prompt: 'Viajantes perdem prata trocando moedas de formatos distintos em cada ponte do império.',
        l: ['Criar cambistas nos portos', { tesouro: 8, povo: -4 }],
        r: ['Substituir todas gradualmente', { tesouro: 12, povo: 6 }],
      },
      branchRight: {
        char: 'campones',
        prompt: 'O desenho redondo representa o Céu e o centro quadrado a Terra — fácil de enfiar em cordões de mil.',
        l: ['Controlar fundição só no trono', { tesouro: 14, exercito: 4 }],
        r: ['Abrir casas em províncias', { povo: 10, tesouro: 8 }],
      },
      climax: {
        char: 'eunuco',
        prompt: 'Contrabandistas fundem moedas finas demais para lucrar com o cobre economizado.',
        l: ['Ignorar desvios pequenos', { tesouro: -6, ceu: -6 }],
        r: ['Padronizar peso com balanças', { ceu: 12, tesouro: 10 }],
      },
      epilogue: {
        char: 'mercador',
        prompt: 'O formato redondo de furo quadrado reinará nas mãos do povo chinês por dois mil anos!',
        l: ['Guardar matrizes de bronze', { ceu: 10, tesouro: 4 }],
        r: ['Facilitar comércio inter-reinos', { povo: 10, tesouro: 8 }],
      },
    },
  },
  // 8. A Estrada Reta Imperial
  {
    id: 'estrada_reta',
    title: 'A Estrada Reta Imperial',
    stages: {
      intro: {
        char: 'general',
        prompt: 'Atravessando colinas e vales em linha reta, uma grande estrada militar levará nossos carros até o norte em três dias.',
        l: ['Consertar trilhas já feitas', { tesouro: 8, povo: 6, exercito: -6 }],
        r: ['Abrir a Estrada Reta', { exercito: 14, tesouro: -14, povo: -6 }],
      },
      branchLeft: {
        char: 'general',
        prompt: 'Cavaleiros velozes contornam desfiladeiros antigos com facilidade e testam nossas barreiras.',
        l: ['Dobrar torres de alarme', { exercito: 8, tesouro: -6 }],
        r: ['Abrir ao menos trecho central', { exercito: 12, tesouro: -8 }],
      },
      branchRight: {
        char: 'campones',
        prompt: 'Caminhos planos e largos com fileiras de pinheiros impressionam os viajantes e levam cartas mais depressa.',
        l: ['Reservar apenas ao exército', { exercito: 12, povo: -6 }],
        r: ['Abrir também a carroças civis', { povo: 12, tesouro: 8 }],
      },
      climax: {
        char: 'emissario',
        prompt: 'A estrada acelera o correio real entre a capital e as fronteiras secas do norte.',
        l: ['Criar pousadas de cavalos', { exercito: 10, tesouro: -6 }, { addFlags: ['correio_yam'] }],
        r: ['Fixar pedágio para mercadores', { tesouro: 12, povo: -2 }],
      },
      epilogue: {
        char: 'chanceler',
        prompt: 'Os marcos de pedra da Estrada Reta guiam o império sob neve ou sol escaldante.',
        l: ['Conservar com patrulhas', { exercito: 10, tesouro: -4 }],
        r: ['Plantar árvores nas margens', { povo: 10, ceu: 6 }],
      },
    },
  },
  // 9. A Campanha do General Meng Tian no Ordos
  {
    id: 'meng_tian',
    title: 'A Campanha de Meng Tian',
    stages: {
      intro: {
        char: 'general',
        prompt: 'O general Meng Tian pede comando de trezentos mil homens para empurrar os Xiongnu além da curva do Rio Amarelo.',
        l: ['Manter linha defensiva atual', { tesouro: 8, exercito: -6 }],
        r: ['Avançar sobre o Ordos', { exercito: 14, tesouro: -14, povo: -6 }],
      },
      branchLeft: {
        char: 'campones',
        prompt: 'As pastagens fronteiriças seguem vulneráveis a saques antes do inverno; pastores pedem proteção firme.',
        l: ['Compensar perdas com grãos', { povo: 8, tesouro: -8 }],
        r: ['Enviar vanguarda de Meng Tian', { exercito: 10, tesouro: -8 }],
      },
      branchRight: {
        char: 'general',
        prompt: 'As tropas recuperam o vale fértil do Ordos e começam a ligar antigos trechos da Muralha do norte.',
        l: ['Estabelecer colônias militares', { exercito: 12, povo: -6 }],
        r: ['Assentar famílias de lavradores', { povo: 10, tesouro: -8 }],
      },
      climax: {
        char: 'emissario',
        prompt: 'Os Xiongnu recuam para além do deserto, deixando silêncio nas gargantas nevadas por anos.',
        l: ['Erguer fortes permanentes', { exercito: 12, tesouro: -6 }, { addFlags: ['muralha_erguida'] }],
        r: ['Abrir troca de sal e peles', { tesouro: 12, povo: 8 }],
      },
      epilogue: {
        char: 'general',
        prompt: 'Meng Tian regressa coberto de poeira e glória, sendo celebrado como escudo inabalável do norte.',
        l: ['Conceder terras de repouso', { exercito: 10, ceu: 6 }],
        r: ['Mantê-lo na guarda do rio', { exercito: 12, tesouro: 2 }],
      },
    },
  },
  // 10. O Palácio Epang
  {
    id: 'palacio_epang',
    title: 'O Palácio Epang',
    stages: {
      intro: {
        char: 'eunuco',
        prompt: 'Arquitetos propõem erguer o colossal Palácio Epang, cujo salão frontal abrigaria dez mil dignitários sentados.',
        l: ['Ampliar só o palácio atual', { povo: 10, tesouro: 10, ceu: -4 }],
        r: ['Construir o Palácio Epang', { ceu: 14, tesouro: -16, povo: -10 }],
      },
      branchLeft: {
        char: 'chanceler',
        prompt: 'O dinheiro poupado permite reparar diques e aliviar o trabalho braçal em três comendas.',
        l: ['Usar em estradas e pontes', { povo: 12, tesouro: -4 }],
        r: ['Guardar no tesouro real', { tesouro: 14, exercito: 4 }],
      },
      branchRight: {
        char: 'campones',
        prompt: 'Os impostos de madeira e pedra esgotam famílias camponesas que clamam por pausa nas obras.',
        l: ['Reduzir o projeto à metade', { povo: 10, tesouro: 4 }],
        r: ['Concluir com força total', { ceu: 12, povo: -12, tesouro: -8 }],
      },
      climax: {
        char: 'astrologo',
        prompt: 'O complexo monumental reflete as constelações celestes e simboliza a unidade recém-conquistada.',
        l: ['Consagrar aos antepassados', { ceu: 14, povo: 2 }],
        r: ['Usar para grandes tratados', { ceu: 10, exercito: 8 }],
      },
      epilogue: {
        char: 'chanceler',
        prompt: 'Os escribas ponderam se a grandeza de pedra supera o cansaço dos que a ergueram.',
        l: ['Isentar operários por um ano', { povo: 14, tesouro: -6 }],
        r: ['Preservar com manutenção leve', { tesouro: 10, ceu: 4 }],
      },
    },
  },
  // 11. O Desarmamento dos Antigos Reinos
  {
    id: 'desarmamento_reinos',
    title: 'O Desarmamento dos Reinos',
    stages: {
      intro: {
        char: 'chanceler',
        prompt: 'Para impedir novas guerras civis, propõe-se recolher todas as espadas e lanças privadas dos antigos reinos.',
        l: ['Permitir armas de caça locais', { povo: 8, exercito: -6 }],
        r: ['Recolher todas as armas', { exercito: 12, ceu: 8, povo: -10 }],
      },
      branchLeft: {
        char: 'general',
        prompt: 'Velhos clãs nobres ainda escondem arsenais em celeiros rurais esperando momento de revolta.',
        l: ['Vigiar apenas nobres suspeitos', { exercito: 6, tesouro: 4 }],
        r: ['Fazer buscas nas províncias', { exercito: 12, povo: -8 }],
      },
      branchRight: {
        char: 'campones',
        prompt: 'Sem lanças para caçar javalis ou defender rebanhos de lobos, vilas remotas pedem auxílio da guarda.',
        l: ['Permitir arcos de madeira', { povo: 10, exercito: -2 }],
        r: ['Enviar patrulhas contra feras', { povo: 10, tesouro: -6 }],
      },
      climax: {
        char: 'chanceler',
        prompt: 'Todo o bronze recolhido chega à capital pronto para ser derretido em sinos ou estátuas monumentais.',
        l: ['Forjar sinos para os templos', { ceu: 12, povo: 6 }],
        r: ['Cunhar moedas para o comércio', { tesouro: 14, povo: 4 }],
      },
      epilogue: {
        char: 'general',
        prompt: 'A paz unificada traz silêncio às estradas onde outrora chocavam-se sete exércitos rivais.',
        l: ['Honrar veteranos fiéis', { exercito: 10, povo: 6 }],
        r: ['Manter arsenais bem trancados', { exercito: 12, ceu: 4 }],
      },
    },
  },
  // 12. As Trinta e Seis Comendas
  {
    id: 'trinta_seis_comendas',
    title: 'As Trinta e Seis Comendas',
    stages: {
      intro: {
        char: 'chanceler',
        prompt: 'Devemos entregar províncias aos seus príncipes como feudos ou dividi-las em 36 comendas governadas por mérito?',
        l: ['Conceder feudos aos parentes', { ceu: 6, tesouro: 6, exercito: -8 }],
        r: ['Instituir as 36 comendas', { ceu: 12, exercito: 10, tesouro: -6 }],
      },
      branchLeft: {
        char: 'eunuco',
        prompt: 'Príncipes distantes já contratam conselheiros particulares e atrasam o envio de impostos à capital.',
        l: ['Tolerar laços de sangue', { tesouro: -6, ceu: 4 }],
        r: ['Converter em comendas reais', { exercito: 10, ceu: 8 }],
      },
      branchRight: {
        char: 'chanceler',
        prompt: 'Cada comenda tem governador civil, chefe militar e inspetor independente que presta contas ao trono.',
        l: ['Fortalecer os inspetores', { ceu: 12, tesouro: 6 }],
        r: ['Dar mais rapidez aos civis', { povo: 12, tesouro: 6 }],
      },
      climax: {
        char: 'general',
        prompt: 'O novo sistema permite recolher tributos e recrutar tropas com eficiência jamais vista em todo o continente.',
        l: ['Equilibrar cargos com rodízio', { ceu: 12, povo: 8 }],
        r: ['Recompensar recordes fiscais', { tesouro: 14, povo: -4 }],
      },
      epilogue: {
        char: 'chanceler',
        prompt: 'O modelo das comendas tornará a China unida por mérito administrativo por dois milênios.',
        l: ['Treinar novos governadores', { ceu: 10, povo: 8 }],
        r: ['Garantir selos padronizados', { tesouro: 10, exercito: 4 }],
      },
    },
  },
  // 13. O Atentado no Salão de Xianyang
  {
    id: 'atentado_xianyang',
    title: 'O Atentado em Xianyang',
    stages: {
      intro: {
        char: 'emissario',
        prompt: 'Um enviado do norte traz um mapa enrolado e pede audiência a sós alegando render uma província inteira.',
        l: ['Revistar antes e pôr guardas', { exercito: 10, ceu: 6 }],
        r: ['Confiar e receber no trono', { exercito: -8, ceu: 4, povo: 4 }],
      },
      branchLeft: {
        char: 'general',
        prompt: 'Os guardas acham uma adaga envenenada oculta no rolo! A conspiração é desarmada antes de começar.',
        l: ['Julgar o emissário em público', { ceu: 10, exercito: 6 }],
        r: ['Interrogar para achar mandantes', { exercito: 12, tesouro: 4 }],
      },
      branchRight: {
        char: 'general',
        prompt: 'Ao desenrolar o mapa brilha uma adaga! O médico real arremessa uma bolsa e a guarda domina o invasor!',
        l: ['Premiar o médico com ouro', { povo: 10, tesouro: -8, ceu: 8 }],
        r: ['Dobrar guarda pessoal real', { exercito: 12, tesouro: -8 }],
      },
      climax: {
        char: 'chanceler',
        prompt: 'A corte debate endurecer as punições contra qualquer um que se aproxime armado dos salões reais.',
        l: ['Permitir armas só a capitães', { exercito: 12, ceu: 6 }],
        r: ['Manter justiça equilibrada', { povo: 10, ceu: 10 }],
      },
      epilogue: {
        char: 'imperatriz',
        prompt: 'Após o susto em Xianyang, novos protocolos tornam o palácio sereno e inviolável.',
        l: ['Consagrar prece de gratidão', { ceu: 12, povo: 4 }],
        r: ['Reforçar muralhas do pátio', { exercito: 10, tesouro: -4 }],
      },
    },
  },
  // 14. A Inspeção ao Monte Tai
  {
    id: 'monte_tai',
    title: 'Os Ritos do Monte Tai',
    stages: {
      intro: {
        char: 'astrologo',
        prompt: 'Os sábios sugerem subir ao sagrado Monte Tai para celebrar os ritos ancestrais e proclamar a unidade sob o Céu.',
        l: ['Realizar rito na capital', { tesouro: 10, ceu: -4 }],
        r: ['Peregrinar ao Monte Tai', { ceu: 16, tesouro: -12, povo: 6 }],
      },
      branchLeft: {
        char: 'chanceler',
        prompt: 'Os nobres provinciais lamentam não ver o soberano pessoalmente e pedem ao menos um edito solene.',
        l: ['Enviar estela selada em pedra', { ceu: 10, tesouro: -6 }],
        r: ['Agendar viagem para a primavera', { ceu: 12, tesouro: -8 }],
      },
      branchRight: {
        char: 'campones',
        prompt: 'No caminho da montanha, tempestades testam a paciência do cortejo sob os pinheiros seculares.',
        l: ['Abrigar-se e ouvir os locais', { povo: 12, ceu: 6 }],
        r: ['Subir sob chuva ritual', { ceu: 14, exercito: 4 }],
      },
      climax: {
        char: 'astrologo',
        prompt: 'No cume envolto em nuvens douradas, Vossa Majestade oferece jade ao céu diante de todos os ministros.',
        l: ['Conceder indulto às vilas', { povo: 14, ceu: 10 }],
        r: ['Gravar édito no rochedo', { ceu: 14, exercito: 6 }],
      },
      epilogue: {
        char: 'chanceler',
        prompt: 'Os ritos do Monte Tai selam espiritualmente a fundação de uma nova era imperial.',
        l: ['Arquivar o ritual em seda', { ceu: 12, tesouro: 2 }],
        r: ['Reduzir taxas na rota sagrada', { povo: 12, tesouro: -4 }],
      },
    },
  },
  // 15. As Estelas de Pedra da Costa
  {
    id: 'estelas_costa',
    title: 'As Estelas da Costa',
    stages: {
      intro: {
        char: 'chanceler',
        prompt: 'Mestres pedreiros oferecem erguer sete grandes estelas nas montanhas orientais louvando a paz e a lei unificada.',
        l: ['Poupar ouro em monumentos', { tesouro: 10, ceu: -4 }],
        r: ['Gravar as estelas de pedra', { ceu: 12, tesouro: -10, povo: 4 }],
      },
      branchLeft: {
        char: 'campones',
        prompt: 'Cidades distantes desconhecem os novos decretos de pesos e medidas. O povo pede marcos visíveis.',
        l: ['Enviar pregoeiros a cavalo', { povo: 6, tesouro: -4 }],
        r: ['Erguer marcos simples', { povo: 10, ceu: 6 }],
      },
      branchRight: {
        char: 'astrologo',
        prompt: 'As inscrições em caracteres selo-pequeno brilham com simetria perfeita diante do oceano azul.',
        l: ['Destacar a força do trono', { exercito: 10, ceu: 6 }],
        r: ['Destacar a justiça às lavouras', { povo: 12, ceu: 10 }],
      },
      climax: {
        char: 'mercador',
        prompt: 'As estelas viram referência de viagens e também ensinam oficiais locais a escrever no traço imperial.',
        l: ['Cobrar tributo de passagem', { tesouro: 10, povo: -2 }],
        r: ['Preservar como marco livre', { ceu: 10, povo: 10 }],
      },
      epilogue: {
        char: 'astrologo',
        prompt: 'Mesmo com o vento salgado do mar, a pedra firme preserva as palavras desta era.',
        l: ['Manter guardiões nas encostas', { exercito: 8, ceu: 4 }],
        r: ['Tirar cópias em tinta no papel', { povo: 10, ceu: 8 }],
      },
    },
  },
  // 16. A Fundição dos Doze Colossos de Bronze
  {
    id: 'doze_colossos',
    title: 'Os Doze Colossos de Bronze',
    stages: {
      intro: {
        char: 'general',
        prompt: 'Com o bronze das antigas armas, fundidores propõem moldar doze estátuas gigantes para guardar os portões de Xianyang.',
        l: ['Transformar metal em arados', { povo: 14, tesouro: 8, ceu: -6 }],
        r: ['Fundir os doze colossos', { ceu: 14, exercito: 8, tesouro: -12 }],
      },
      branchLeft: {
        char: 'campones',
        prompt: 'Milhares de arados e enxadas de bronze e ferro renovam as terras agrícolas em cinco províncias.',
        l: ['Vender com lucro estatal', { tesouro: 12, povo: 4 }],
        r: ['Distribuir às vilas pobres', { povo: 16, tesouro: -4 }],
      },
      branchRight: {
        char: 'astrologo',
        prompt: 'As doze figuras imponentes refletem a luz do alvorecer e enchem emissários de temor reverente.',
        l: ['Expor no pátio militar', { exercito: 12, ceu: 6 }],
        r: ['Consagrar ao equilíbrio celeste', { ceu: 14, povo: 4 }],
      },
      climax: {
        char: 'chanceler',
        prompt: 'Resta metal suficiente para fundir novos sinos ou cunhar reservas extras de moedas.',
        l: ['Cunhar moedas Banliang', { tesouro: 14, povo: 4 }],
        r: ['Forjar sinos cerimoniais', { ceu: 12, povo: 6 }],
      },
      epilogue: {
        char: 'chanceler',
        prompt: 'As espadas do passado repousam agora como arte, música e lavoura próspera.',
        l: ['Registrar nos anais imperiais', { ceu: 10, povo: 4 }],
        r: ['Vigiar fundições provinciais', { exercito: 10, tesouro: 4 }],
      },
    },
  },
  // 17. A Conquista dos Povos Yue ao Sul
  {
    id: 'povos_yue',
    title: 'As Florestas do Sul',
    stages: {
      intro: {
        char: 'general',
        prompt: 'No sul distante vivem os povos Yue entre rios e bambuzais. Devemos anexar os portos pela espada ou pelo comércio?',
        l: ['Comércio de seda e pérolas', { tesouro: 12, povo: 8, exercito: -4 }],
        r: ['Marchar até o mar do sul', { exercito: 12, tesouro: -12 }],
      },
      branchLeft: {
        char: 'mercador',
        prompt: 'As trocas trazem marfim, plumas raras e madeira aromática sem gastar vidas nem ouro militar.',
        l: ['Taxar mercadores do estuário', { tesouro: 14, povo: -2 }],
        r: ['Abrir posto comercial fixo', { tesouro: 10, povo: 12 }],
      },
      branchRight: {
        char: 'general',
        prompt: 'Nas florestas chuvosas, doenças e emboscadas testam nossos lanceiros acostumados às planícies secas.',
        l: ['Recuar para os vales secos', { exercito: -6, povo: 6 }],
        r: ['Contratar guias locais Yue', { exercito: 12, tesouro: -8 }],
      },
      climax: {
        char: 'chanceler',
        prompt: 'As novas prefeituras do sul tornam-se ponte natural para o oceano aberto.',
        l: ['Respeitar costumes Yue', { povo: 14, ceu: 8 }],
        r: ['Impor administração unificada', { exercito: 10, tesouro: 8 }],
      },
      epilogue: {
        char: 'mercador',
        prompt: 'Especiarias e pérolas meridionais chegam agora sem barreiras à capital imperial.',
        l: ['Proteger comboios fluviais', { exercito: 10, tesouro: 4 }],
        r: ['Reduzir taxas das docas', { povo: 12, tesouro: 4 }],
      },
    },
  },
  // 18. O Rio de Mercúrio no Mausoléu
  {
    id: 'rio_mercurio',
    title: 'Os Rios do Mausoléu',
    stages: {
      intro: {
        char: 'astrologo',
        prompt: 'Os engenheiros do mausoléu querem esculpir todo o mapa da China com rios de mercúrio movidos por rodas mecânicas.',
        l: ['Usar apenas água e jade', { povo: 10, tesouro: 8, ceu: -4 }],
        r: ['Construir os rios de mercúrio', { ceu: 14, tesouro: -14, povo: -8 }],
      },
      branchLeft: {
        char: 'eunuco',
        prompt: 'Um artesão sugere ao menos pintar o teto da câmara com pérolas representando as constelações do inverno.',
        l: ['Poupar as pérolas do tesouro', { tesouro: 10, ceu: 2 }],
        r: ['Decorar a abóbada celeste', { ceu: 12, tesouro: -8 }],
      },
      branchRight: {
        char: 'campones',
        prompt: 'Os vapores de mercúrio adoecem trabalhadores nos túneis. Médicos exigem pausas e máscaras de seda úmida.',
        l: ['Manter ritmo sem interrupção', { ceu: 8, povo: -12 }],
        r: ['Garantir proteção e descanso', { povo: 12, tesouro: -8 }],
      },
      climax: {
        char: 'astrologo',
        prompt: 'À luz das tochas de óleo de peixe, os rios prateados refletem a abóbada estrelada em majestoso silêncio.',
        l: ['Instalar bestas automáticas', { exercito: 10, ceu: 6 }],
        r: ['Selar em paz sem armadilhas', { ceu: 12, povo: 6 }],
      },
      epilogue: {
        char: 'chanceler',
        prompt: 'Encerrada a câmara subterrânea, os anais guardam o respeito solene pelos segredos ali encerrados.',
        l: ['Plantar pinheiros sobre a colina', { ceu: 12, povo: 6 }],
        r: ['Reduzir gastos nos templos', { tesouro: 12, povo: 4 }],
      },
    },
  },
  // 19. A Disputa entre Li Si e Zhao Gao
  {
    id: 'li_si_zhao_gao',
    title: 'Li Si e Zhao Gao',
    stages: {
      intro: {
        char: 'chanceler',
        prompt: 'O chanceler Li Si e o chefe eunuco Zhao Gao disputam o controle do selo imperial e acusam-se em segredo.',
        l: ['Apoiar a lei de Li Si', { ceu: 12, exercito: 6, tesouro: 4 }],
        r: ['Ouvir os sussurros de Zhao Gao', { tesouro: 10, ceu: -12 }, { addFlags: ['eunucos_fortes'] }],
      },
      branchLeft: {
        char: 'eunuco',
        prompt: 'Afastado das finanças, Zhao Gao tenta aliar-se a comandantes insatisfeitos nos portões internos.',
        l: ['Vigiá-lo com a guarda fiel', { exercito: 10, ceu: 4 }],
        r: ['Destituí-lo por inteiro', { ceu: 12, povo: 8 }],
      },
      branchRight: {
        char: 'chanceler',
        prompt: 'Ministros leais temem falar na presença de Zhao Gao, que passou a reter cartas enviadas das fronteiras.',
        l: ['Tolerar o filtro do palácio', { tesouro: 8, ceu: -10 }],
        r: ['Exigir todas as cartas à vista', { ceu: 12, povo: 8 }, { removeFlags: ['eunucos_fortes'] }],
      },
      climax: {
        char: 'imperatriz',
        prompt: 'Numa reunião de inverno, dois documentos idênticos com ordens opostas surgem sobre a mesa do trono.',
        l: ['Investigar a caligrafia', { ceu: 14, exercito: 6 }],
        r: ['Anular ambos e refazer a lei', { povo: 12, ceu: 10 }],
      },
      epilogue: {
        char: 'chanceler',
        prompt: 'A clareza do selo impede que sombras palacianas destruam o império conquistado com tanto suor.',
        l: ['Separar cargos civis e internos', { ceu: 12, povo: 6 }],
        r: ['Auditar a chancelaria anual', { tesouro: 12, ceu: 4 }],
      },
    },
  },
  // 20. O Engano do Cervo e do Cavalo
  {
    id: 'cervo_cavalo',
    title: 'O Cervo e o Cavalo',
    stages: {
      intro: {
        char: 'eunuco',
        prompt: 'Para testar a obediência cega da corte, um valido traz um cervo diante de todos e o chama de esplêndido cavalo!',
        l: ['Rir e repetir que é um cavalo', { exercito: 6, ceu: -14, povo: -8 }],
        r: ['Dizer a verdade: é um cervo', { ceu: 14, povo: 10, tesouro: -4 }],
      },
      branchLeft: {
        char: 'chanceler',
        prompt: 'Os ministros honestos emudecem de vergonha enquanto bajuladores disputam cargos com elogios falsos.',
        l: ['Premiar os bajuladores fiéis', { tesouro: 8, ceu: -12 }],
        r: ['Recuar e pedir perdão à verdade', { ceu: 12, povo: 8 }],
      },
      branchRight: {
        char: 'general',
        prompt: 'O salão suspira aliviado: os oficiais recuperam coragem para dizer a verdade mesmo sobre más colheitas.',
        l: ['Apenas repreender o valido', { ceu: 8, tesouro: 4 }],
        r: ['Afastar quem mente ao trono', { ceu: 14, exercito: 8 }],
      },
      climax: {
        char: 'chanceler',
        prompt: 'O episódio mostra que um império cai mais depressa pela mentira lisonjeira do que pela derrota em batalha.',
        l: ['Criar conselho de conselheiros', { ceu: 12, povo: 8 }],
        r: ['Proteger cronistas sinceros', { ceu: 14, tesouro: -2 }],
      },
      epilogue: {
        char: 'astrologo',
        prompt: 'A fábula do cervo e do cavalo atravessa os séculos como alerta eterno a todo governante.',
        l: ['Gravar nas paredes da aula', { ceu: 12, povo: 4 }],
        r: ['Rever os relatórios fiscais', { tesouro: 12, ceu: 4 }],
      },
    },
  },
  // 21. Os Trabalhadores Forçados da Muralha
  {
    id: 'operarios_muralha',
    title: 'Os Homens da Muralha',
    stages: {
      intro: {
        char: 'campones',
        prompt: 'Nas nevascas das serras do norte, milhares de recrutas carregam pedra sem casacos grossos. A mortalidade cresce.',
        l: ['Exigir o prazo original', { exercito: 10, povo: -14, ceu: -6 }],
        r: ['Enviar peles, sal e folgas', { povo: 14, tesouro: -12 }],
      },
      branchLeft: {
        char: 'campones',
        prompt: 'As viúvas cantam lamentos tristes pelas estradas e jovens fogem da convocação anual.',
        l: ['Punir famílias de desertores', { exercito: 8, povo: -12 }],
        r: ['Reduzir o turno para seis luas', { povo: 12, tesouro: -6 }],
      },
      branchRight: {
        char: 'general',
        prompt: 'Aquecidos e alimentados, os trabalhadores erguem muros mais retos e sólidos antes da primavera.',
        l: ['Concluir só os passos vitais', { tesouro: 8, exercito: 6 }],
        r: ['Fortificar todas as torres', { exercito: 12, tesouro: -8 }],
      },
      climax: {
        char: 'imperatriz',
        prompt: 'Cartas enviadas às famílias com moedas de prata trazem alívio e diminuem o rancor contra o trono.',
        l: ['Pagar pensão aos acidentados', { povo: 14, tesouro: -8 }],
        r: ['Isentar aldeias das taxas', { povo: 12, ceu: 6, tesouro: -4 }],
      },
      epilogue: {
        char: 'general',
        prompt: 'A muralha protege tanto contra o inimigo fora quanto contra a revolta dentro.',
        l: ['Manter revezamento justo', { povo: 12, exercito: 6 }],
        r: ['Reforçar reservas de trigo', { povo: 10, tesouro: 4 }],
      },
    },
  },
  // 22. O Decreto das Armas de Besta
  {
    id: 'armas_besta',
    title: 'Os Arsenais de Besta',
    stages: {
      intro: {
        char: 'general',
        prompt: 'Mestres ferreiros inventaram gatilhos de bronze padronizados para bestas: qualquer peça quebrada se troca em minutos!',
        l: ['Manter arco artesanal comum', { tesouro: 8, exercito: -4 }],
        r: ['Padronizar bestas de bronze', { exercito: 14, tesouro: -10 }],
      },
      branchLeft: {
        char: 'general',
        prompt: 'Durante combates longos, arcos quebrados demoram semanas para reposição enquanto o inimigo avança.',
        l: ['Contratar armeiros locais', { tesouro: -6, exercito: 6 }],
        r: ['Adotar moldes padronizados', { exercito: 12, tesouro: -8 }],
      },
      branchRight: {
        char: 'mercador',
        prompt: 'As oficinas trabalham em linha de montagem e gravam o nome do mestre em cada peça de bronze.',
        l: ['Reservar só ao exército real', { exercito: 12, ceu: 4 }],
        r: ['Armar também as escoltas', { tesouro: 10, exercito: 8 }],
      },
      climax: {
        char: 'general',
        prompt: 'Uma chuva precisa de virotes rompe qualquer carga de cavalaria antes que alcance nossas lanças.',
        l: ['Criar corpo de atiradores', { exercito: 14, tesouro: -4 }],
        r: ['Estocar gatilhos nas fronteiras', { exercito: 12, povo: 4 }],
      },
      epilogue: {
        char: 'chanceler',
        prompt: 'A padronização industrial Qin antecipa em milênios a precisão das grandes oficinas.',
        l: ['Controlar acesso aos moldes', { exercito: 10, ceu: 4 }],
        r: ['Aplicar técnica a arados', { povo: 12, tesouro: 6 }],
      },
    },
  },
  // 23. Os Celeiros Militares de Guanzhong
  {
    id: 'celeiros_guanzhong',
    title: 'Os Celeiros de Guanzhong',
    stages: {
      intro: {
        char: 'chanceler',
        prompt: 'Com a terra fértil protegida por serras, podemos construir celeiros subterrâneos capazes de alimentar o reino por três anos.',
        l: ['Manter silos simples locais', { tesouro: 8, povo: -4 }],
        r: ['Erguer celeiros subterrâneos', { povo: 12, exercito: 8, tesouro: -10 }],
      },
      branchLeft: {
        char: 'campones',
        prompt: 'Ratos e umidade estragaram parte do painço guardado em palheiros abertos durante o outono chuvoso.',
        l: ['Distribuir antes que estrague', { povo: 8, tesouro: -4 }],
        r: ['Abrir escavações secas', { povo: 10, tesouro: -8 }],
      },
      branchRight: {
        char: 'mercador',
        prompt: 'A grande reserva de grãos estabiliza os preços nas feiras e impede lucros abusivos em tempos ruins.',
        l: ['Vender excedente caro', { tesouro: 14, povo: -6 }],
        r: ['Manter preço fixo justo', { povo: 14, ceu: 6 }],
      },
      climax: {
        char: 'general',
        prompt: 'Nosso exército pode marchar em qualquer estação sabendo que o pão do vale nunca falta.',
        l: ['Ampliar cota militar', { exercito: 12, tesouro: 2 }],
        r: ['Partilhar com províncias secas', { povo: 14, ceu: 6 }],
      },
      epilogue: {
        char: 'chanceler',
        prompt: 'Guanzhong torna-se cofre verde inabalável de todo o império Qin.',
        l: ['Reforçar guardas nos silos', { exercito: 10, tesouro: 4 }],
        r: ['Isentar parte da próxima safra', { povo: 12, tesouro: -2 }],
      },
    },
  },
  // 24. A Ponte sobre o Rio Wei
  {
    id: 'ponte_rio_wei',
    title: 'A Ponte do Rio Wei',
    stages: {
      intro: {
        char: 'campones',
        prompt: 'Barcas lotadas viram frequentemente na correnteza do Rio Wei. Uma grande ponte de madeira unirá a capital ao sul.',
        l: ['Manter balsas estatais', { tesouro: 8, povo: -6 }],
        r: ['Erguer a ponte do Rio Wei', { povo: 12, tesouro: -10, exercito: 6 }],
      },
      branchLeft: {
        char: 'mercador',
        prompt: 'Mercadores atrasam dias esperando maré calma para cruzar com carroças carregadas de ferro e sal.',
        l: ['Cobrar balsa prioritária', { tesouro: 10, povo: -4 }],
        r: ['Iniciar fundações da ponte', { povo: 10, tesouro: -8 }],
      },
      branchRight: {
        char: 'general',
        prompt: 'Com dezenas de arcos sólidos, quatro carroças passam lado a lado sem parar a travessia.',
        l: ['Cobrar pedágio de conservação', { tesouro: 12, povo: -4 }],
        r: ['Travessia gratuita imperial', { povo: 14, ceu: 6 }],
      },
      climax: {
        char: 'imperatriz',
        prompt: 'Na noite da inauguração, mil tochas refletem-se no rio enquanto músicos tocam flautas sobre a ponte.',
        l: ['Abrir ao cortejo do povo', { povo: 12, ceu: 8 }],
        r: ['Consagrar ao deus das águas', { ceu: 12, povo: 4 }],
      },
      epilogue: {
        char: 'mercador',
        prompt: 'A nova travessia duplica o comércio entre as margens do Wei em uma única estação.',
        l: ['Abrir feiras nas cabeceiras', { tesouro: 12, povo: 6 }],
        r: ['Manter vigia contra incêndio', { exercito: 8, povo: 6 }],
      },
    },
  },
  // 25. O Exílio dos Eruditos de Qi
  {
    id: 'eruditos_qi',
    title: 'Os Eruditos de Qi',
    stages: {
      intro: {
        char: 'astrologo',
        prompt: 'Sábios vindos da costa de Qi criticam a pressa das reformas e pedem retorno às cerimônias serenas do passado.',
        l: ['Exilar os críticos da capital', { exercito: 10, ceu: -10 }],
        r: ['Ouvir e debater com calma', { ceu: 12, povo: 8 }],
      },
      branchLeft: {
        char: 'chanceler',
        prompt: 'O exílio afasta vozes incômodas, mas interrompe o estudo de astronomia e música nas academias costeiras.',
        l: ['Manter a proibição', { exercito: 8, ceu: -6 }],
        r: ['Permitir só estudos neutros', { ceu: 8, povo: 6 }],
      },
      branchRight: {
        char: 'imperatriz',
        prompt: 'Muitos sábios percebem que a paz trazida pela unidade vale mais que a saudade dos antigos feudos.',
        l: ['Contratar como conselheiros', { ceu: 12, tesouro: -6 }],
        r: ['Pedir crônica das antigas leis', { ceu: 10, povo: 8 }],
      },
      climax: {
        char: 'astrologo',
        prompt: 'Os dois mundos — rigor legalista e ética clássica — ensaiam uma trégua rara sob a lua cheia.',
        l: ['Manter predomínio legalista', { exercito: 12, ceu: 4 }],
        r: ['Semear harmonia nos ritos', { ceu: 14, povo: 10 }],
      },
      epilogue: {
        char: 'chanceler',
        prompt: 'As melhores ideias de Qi fortalecem os salões imperiais sem ameaçar a ordem das leis.',
        l: ['Fixar regras de debate', { ceu: 10, povo: 4 }],
        r: ['Premiar obras úteis', { tesouro: 10, povo: 6 }],
      },
    },
  },
  // 26. A Viagem Imperial às Margens do Mar
  {
    id: 'viagem_mar',
    title: 'A Viagem ao Mar do Leste',
    stages: {
      intro: {
        char: 'emissario',
        prompt: 'Soberano algum havia contemplado o oceano inteiro em seu domínio. Uma viagem costeira mostraria a grandeza Qin.',
        l: ['Permanecer na capital segura', { tesouro: 10, exercito: 6 }],
        r: ['Partir em comitiva ao mar', { ceu: 14, povo: 6, tesouro: -12 }],
      },
      branchLeft: {
        char: 'general',
        prompt: 'A permanência evita riscos e permite inspecionar diretamente as tropas das serras ocidentais.',
        l: ['Premiar as guarnições locais', { exercito: 12, tesouro: -6 }],
        r: ['Enviar emissários à costa', { ceu: 8, tesouro: -4 }],
      },
      branchRight: {
        char: 'mercador',
        prompt: 'As vilas pesqueiras maravilham-se com as carruagens negras e oferecem pérolas e conchas ao soberano.',
        l: ['Cobrar tributo pesqueiro', { tesouro: 10, povo: -6 }],
        r: ['Isentar os barcos por um ano', { povo: 14, ceu: 6 }],
      },
      climax: {
        char: 'astrologo',
        prompt: 'Diante da vastidão azul sem margens, o imperador contempla o tamanho real do mundo sob o céu.',
        l: ['Erguer farol de pedra', { povo: 10, ceu: 10, tesouro: -6 }],
        r: ['Consagrar jade às ondas', { ceu: 14, tesouro: -4 }],
      },
      epilogue: {
        char: 'chanceler',
        prompt: 'As cartas marítimas trazidas no retorno enriquecem os arquivos da capital.',
        l: ['Planejar rotas costeiras', { tesouro: 12, povo: 6 }],
        r: ['Retornar aos assuntos da lei', { exercito: 10, ceu: 4 }],
      },
    },
  },
  // 27. O Levante de Chen Sheng e Wu Guang
  {
    id: 'chen_sheng',
    title: 'Os Recrutas na Chuva',
    stages: {
      intro: {
        char: 'campones',
        prompt: 'Novecentos recrutas atrasaram por causa das chuvas torrenciais. Pela lei rígida, morrerão ao chegar — e ameaçam rebelar-se!',
        l: ['Aplicar a pena máxima', { exercito: 8, povo: -14, ceu: -8 }],
        r: ['Perdoar atraso pelas chuvas', { povo: 14, ceu: 10, exercito: -4 }],
      },
      branchLeft: {
        char: 'general',
        prompt: '"Acaso reis e generais nascem de semente nobre?" O brado dos recrutas incendeia dez aldeias vizinhas!',
        l: ['Esmagar o foco com cavalaria', { exercito: 12, povo: -12 }],
        r: ['Recuar e anistiar os demais', { povo: 12, tesouro: -6 }],
      },
      branchRight: {
        char: 'chanceler',
        prompt: 'O perdão imediato comove os recrutas, que seguem leais até a fronteira sem uma única gota de sangue.',
        l: ['Rever multas por mau tempo', { povo: 12, ceu: 8 }],
        r: ['Apenas registrar exceção', { exercito: 6, tesouro: 4 }],
      },
      climax: {
        char: 'chanceler',
        prompt: 'A crise ensina que leis sem misericórdia empurram cidadãos comuns aos braços da rebelião.',
        l: ['Reformar o código de atrasos', { povo: 14, ceu: 10 }],
        r: ['Manter rigor só em deserção', { exercito: 12, povo: 4 }],
      },
      epilogue: {
        char: 'campones',
        prompt: 'A chuva volta a cair calma sobre os telhados e o povo retorna às estradas em segurança.',
        l: ['Construir abrigos de estrada', { povo: 12, tesouro: -6 }],
        r: ['Recompensar capitães justos', { ceu: 10, exercito: 6 }],
      },
    },
  },
  // 28. A Marcha de Xiang Yu
  {
    id: 'xiang_yu',
    title: 'Os Guerreiros de Chu',
    stages: {
      intro: {
        char: 'general',
        prompt: 'Um jovem nobre de Chu, feroz e carismático, cruza o rio quebrando as panelas e afundando os próprios barcos para vencer!',
        l: ['Negociar divisão de terras', { tesouro: -10, povo: 6, exercito: -6 }],
        r: ['Enfrentar em batalha decisiva', { exercito: 14, tesouro: -12 }],
      },
      branchLeft: {
        char: 'emissario',
        prompt: 'Os guerreiros de Chu recusam ouro fácil e exigem o reconhecimento de sua honra ancestral.',
        l: ['Conceder títulos de honra', { ceu: 6, exercito: -4 }],
        r: ['Preparar defesa firme', { exercito: 12, tesouro: -6 }],
      },
      branchRight: {
        char: 'general',
        prompt: 'O embate ecoa nos morros o dia inteiro; nossas bestas e disciplina seguram o ímpeto furioso do rival.',
        l: ['Cerco paciente por suprimentos', { exercito: 12, povo: -4 }],
        r: ['Ataque de flanco ao poente', { exercito: 14, tesouro: -8 }],
      },
      climax: {
        char: 'chanceler',
        prompt: 'As canções antigas de Chu ressoam à noite na névoa enquanto decidimos o futuro dos vencidos.',
        l: ['Tratar vencidos com respeito', { povo: 12, ceu: 10 }],
        r: ['Desarmar e dispersar tropas', { exercito: 12, tesouro: 4 }],
      },
      epilogue: {
        char: 'general',
        prompt: 'Mesmo os rivais mais ferozes reconhecem a solidez do estandarte negro de Qin.',
        l: ['Fortalecer a guarda central', { exercito: 12, tesouro: -4 }],
        r: ['Curar províncias feridas', { povo: 12, ceu: 4 }],
      },
    },
  },
  // 29. A Entrada de Liu Bang pelo Passo
  {
    id: 'liu_bang',
    title: 'As Três Leis Simples',
    stages: {
      intro: {
        char: 'campones',
        prompt: 'Um líder humilde do leste conquista corações prometendo apenas três leis simples: punir morte, ferimento e roubo.',
        l: ['Reforçar dezenas de decretos', { exercito: 8, povo: -10 }],
        r: ['Simplificar o código imperial', { povo: 14, ceu: 10, tesouro: -4 }],
      },
      branchLeft: {
        char: 'chanceler',
        prompt: 'A complexidade dos regulamentos sobrecarrega os tribunais e atrasa a vida das pequenas aldeias.',
        l: ['Contratar mais juízes', { tesouro: -8, exercito: 4 }],
        r: ['Enxugar penas menores', { povo: 12, ceu: 6 }],
      },
      branchRight: {
        char: 'chanceler',
        prompt: 'Surpreendidos pela clemência do trono, antigos rivais entregam suas fortalezas sem disparar uma flecha.',
        l: ['Exigir tributo de lealdade', { tesouro: 12, povo: 2 }],
        r: ['Aceitar juramento simples', { ceu: 12, povo: 12 }],
      },
      climax: {
        char: 'campones',
        prompt: 'Os mercados reabrem e camponeses celebram que a justiça agora cabe na palma da mão.',
        l: ['Gravar o código resumido', { ceu: 12, povo: 8 }],
        r: ['Ampliar perdão a dívidas', { povo: 14, tesouro: -6 }],
      },
      epilogue: {
        char: 'chanceler',
        prompt: 'A força da simplicidade conquista o que o terror nunca pôde segurar por muito tempo.',
        l: ['Treinar juízes sensatos', { ceu: 10, povo: 8 }],
        r: ['Preservar tesouro estável', { tesouro: 12, povo: 4 }],
      },
    },
  },
  // 30. A Queda da Guarda de Xianyang
  {
    id: 'guarda_xianyang',
    title: 'A Guarda de Xianyang',
    stages: {
      intro: {
        char: 'general',
        prompt: 'Com tropas divididas no norte e no sul, a própria capital Xianyang está com menos sentinelas do que deveria.',
        l: ['Confiar nos muros altos', { tesouro: 8, exercito: -8 }],
        r: ['Chamar legiões do Passo', { exercito: 14, tesouro: -10 }],
      },
      branchLeft: {
        char: 'eunuco',
        prompt: 'Ladrões ousam roubar cavalos nos estábulos externos durante noites sem lua.',
        l: ['Silenciar o incidente', { ceu: -6, exercito: -2 }],
        r: ['Criar patrulha noturna', { exercito: 10, tesouro: -6 }],
      },
      branchRight: {
        char: 'general',
        prompt: 'Os soldados retornam em marcha forçada; as tochas sobre os muros afastam qualquer conspiração.',
        l: ['Manter em estado de alerta', { exercito: 12, tesouro: -6 }],
        r: ['Organizar parada de paz', { ceu: 8, povo: 10 }],
      },
      climax: {
        char: 'chanceler',
        prompt: 'É preciso equilibrar defesa da capital sem desguarnecer as estradas que trazem arroz e ferro.',
        l: ['Alternar turnos trimestrais', { exercito: 12, povo: 6 }],
        r: ['Concentrar arsenais aqui', { exercito: 14, tesouro: -4 }],
      },
      epilogue: {
        char: 'general',
        prompt: 'Xianyang volta a dormir segura atrás de suas portas negras de bronze.',
        l: ['Reduzir taxa militar urbana', { povo: 12, tesouro: -2 }],
        r: ['Premiar a guarda leal', { exercito: 12, ceu: 4 }],
      },
    },
  },
  // 31. As Chamas dos Arquivos Imperiais
  {
    id: 'chamas_arquivos',
    title: 'Os Arquivos de Xianyang',
    stages: {
      intro: {
        char: 'chanceler',
        prompt: 'O risco de incêndio ronda os arquivos de madeira repletos de mapas, censos e registros dos sete reinos.',
        l: ['Guardar tudo junto em economia', { tesouro: 8, ceu: -6 }],
        r: ['Erguer câmaras de pedra', { ceu: 14, povo: 6, tesouro: -10 }],
      },
      branchLeft: {
        char: 'astrologo',
        prompt: 'Um braseiro tombado por pouco não consumiu os mapas fluviais do império inteiro!',
        l: ['Proibir velas à noite', { ceu: 4, povo: -2 }],
        r: ['Copiar mapas em lugar seguro', { ceu: 12, tesouro: -8 }],
      },
      branchRight: {
        char: 'chanceler',
        prompt: 'As novas prateleiras de pedra e estanho guardam a memória fiscal e geográfica imune às chamas.',
        l: ['Restringir acesso a ministros', { exercito: 8, ceu: 6 }],
        r: ['Permitir consulta a escribas', { ceu: 12, povo: 8 }],
      },
      climax: {
        char: 'chanceler',
        prompt: 'Ao olhar os registros intactos, sábios lembram que vencer uma guerra é fácil; governar exige memória.',
        l: ['Treinar guardas dos arquivos', { exercito: 10, ceu: 6 }],
        r: ['Distribuir resumos às comendas', { povo: 12, ceu: 8 }],
      },
      epilogue: {
        char: 'astrologo',
        prompt: 'Mapas, leis e estradas descansam em segurança para o benefício de futuras dinastias.',
        l: ['Consagrar à sabedoria', { ceu: 12, povo: 4 }],
        r: ['Manter cópia em bronze', { tesouro: 8, ceu: 6 }],
      },
    },
  },
  // 32. O Selo de Jade Heshibi
  {
    id: 'selo_heshibi',
    title: 'O Selo de Jade Heshibi',
    stages: {
      intro: {
        char: 'astrologo',
        prompt: 'Lapidado no mítico jade Heshibi, o Selo Imperial recebe oito caracteres: "Tendo o Mandato do Céu, viva longo e próspero."',
        l: ['Exibir em cerimônia militar', { exercito: 12, ceu: 6 }],
        r: ['Consagrar no altar celeste', { ceu: 14, povo: 8 }],
      },
      branchLeft: {
        char: 'general',
        prompt: 'Os estandartes negros saúdam o selo com batidas graves de tambores de bronze ressoando pelo vale.',
        l: ['Juramento eterno das tropas', { exercito: 12, ceu: 6 }],
        r: ['Anunciar paz às fronteiras', { povo: 12, ceu: 6 }],
      },
      branchRight: {
        char: 'imperatriz',
        prompt: 'A luz branca do jade ilumina o salão enquanto os sábios cantam o primeiro ciclo imperial da história.',
        l: ['Selar o decreto de unidade', { ceu: 14, tesouro: 4 }],
        r: ['Selar o indulto às vilas', { povo: 14, ceu: 8 }],
      },
      climax: {
        char: 'chanceler',
        prompt: 'Este selo de jade passará de dinastia em dinastia como prova tangível do Mandato Celestial.',
        l: ['Guardar em cofre de ferro', { exercito: 10, ceu: 8 }],
        r: ['Honrá-lo pela virtude diária', { ceu: 14, povo: 10 }],
      },
      epilogue: {
        char: 'astrologo',
        prompt: 'Sob a marca do bronze e da pedra, o império unificado inicia seu longo caminhar pelos séculos.',
        l: ['Preservar a força da lei', { exercito: 10, ceu: 6 }],
        r: ['Proteger a paz das lavouras', { povo: 12, ceu: 6 }],
      },
    },
  },
  // 33. Os Reinos Baiyue e Au Lac
  {
    id: 'baiyue_vietna',
    title: 'Os Reinos Baiyue e Au Lac',
    weight: 1.4,
    stages: {
      intro: {
        char: 'general',
        prompt: 'As tribos Baiyue e o reino de Au Lac, no Delta do Rio Vermelho, resistem às nossas legiões nas selvas úmidas do sul.',
        l: ['Enviar expedição pelo sul', { exercito: 8, tesouro: -10, povo: -6 }],
        r: ['Oferecer comércio de bronze', { tesouro: 8, povo: 6, exercito: -4 }],
      },
      branchLeft: {
        char: 'general',
        prompt: 'Besteiros vietnamitas atacam à noite a partir dos pântanos, e a febre tropical abate metade dos recrutas de Guanzhong.',
        l: ['Forçar avanço pelo rio', { exercito: -8, tesouro: -8, ceu: 4 }],
        r: ['Fortificar acampamentos altos', { tesouro: -10, exercito: 8, povo: -4 }],
      },
      branchRight: {
        char: 'mercador',
        prompt: 'Chefes de Au Lac trazem pérolas, marfim e cascos de tartaruga, mas recusam submeter-se aos magistrados de Xianyang.',
        l: ['Exigir tributo anual firme', { tesouro: 10, ceu: 6, povo: -6 }],
        r: ['Aceitar trocas sob aliança', { tesouro: 12, povo: 8, exercito: -4 }],
      },
      climax: {
        char: 'chanceler',
        prompt: 'Os senhores do sul aceitam reconhecer a supremacia Qin se puderem manter seus costumes fluviais e o acesso ao mar.',
        l: ['Impor governadores de Xianyang', { exercito: 10, ceu: 8, povo: -8 }],
        r: ['Confirmar chefes vassalos', { povo: 10, tesouro: 10, exercito: -4 }],
      },
      epilogue: {
        char: 'emissario',
        prompt: 'Pelos barcos que sobem o canal Lingqu, o aroma de especiarias do Vietnã antigo alcança os mercados da capital.',
        l: ['Taxar cargas marítimas', { tesouro: 12, povo: -4 }],
        r: ['Estimar os aliados do sul', { ceu: 10, povo: 8 }],
      },
    },
  },
  // 34. A Fronteira de Gojoseon
  {
    id: 'gojoseon_coreia',
    title: 'A Fronteira de Gojoseon',
    weight: 1.35,
    stages: {
      intro: {
        char: 'emissario',
        prompt: 'Emissários do reino coreano de Gojoseon chegam a Liaodong trazendo peles e adagas de bronze para negociar a divisa.',
        l: ['Fechar os passos do leste', { exercito: 8, tesouro: -6, ceu: 4 }],
        r: ['Abrir feira em Liaodong', { tesouro: 10, povo: 6, exercito: -4 }],
      },
      branchLeft: {
        char: 'general',
        prompt: 'Refugiados das guerras de unificação cruzam o rio rumo a Gojoseon, fortalecendo o reino vizinho com ferreiros hábeis.',
        l: ['Interceptar os fugitivos', { exercito: 10, povo: -8, tesouro: -4 }],
        r: ['Conceder anistia aos artesãos', { povo: 8, tesouro: 6, exercito: -4 }],
      },
      branchRight: {
        char: 'mercador',
        prompt: 'Mercadores coreanos pagam bem pelo ferro forjado Qin e oferecem ginseng das montanhas e cavalos resistentes.',
        l: ['Vender apenas armas velhas', { tesouro: 10, exercito: 6, ceu: -4 }],
        r: ['Ampliar a troca de metais', { tesouro: 14, povo: 6, exercito: -6 }],
      },
      climax: {
        char: 'chanceler',
        prompt: 'O rei de Gojoseon propõe um juramento escrito de não agressão ao longo do rio Yalu, selado com estandartes duplos.',
        l: ['Exigir submissão formal', { ceu: 10, exercito: 6, tesouro: -6 }],
        r: ['Assinar o pacto de paz', { povo: 10, tesouro: 8, ceu: 6 }],
      },
      epilogue: {
        char: 'astrologo',
        prompt: 'Nas tábuas de bambu, a fronteira coreana permanece serena, ligando as florestas do nordeste às estradas retas de Qin.',
        l: ['Manter torres de vigia', { exercito: 10, tesouro: -4 }],
        r: ['Preservar o trato de ferro', { tesouro: 10, povo: 6 }],
      },
    },
  },
  // 35. Os Cavaleiros Xiongnu de Ordos
  {
    id: 'xiongnu_ordos',
    title: 'Os Cavaleiros Xiongnu de Ordos',
    weight: 1.45,
    stages: {
      intro: {
        char: 'general',
        prompt: 'Os arqueiros montados Xiongnu cruzam o arco do Rio Amarelo e saqueiam celeiros na curva desprotegida de Ordos.',
        l: ['Mobilizar a cavalaria do norte', { exercito: 10, tesouro: -10, povo: -4 }, { addFlags: ['guerra_norte'] }],
        r: ['Recuar e erguer paliçadas', { povo: 4, tesouro: -8, exercito: -4 }],
      },
      branchLeft: {
        char: 'general',
        prompt: 'Nas estepes varridas pelo vento, os Xiongnu recuam em fuga fingida para atrair nossas carroças ao inverno rigoroso.',
        l: ['Perseguir até o deserto', { exercito: -8, tesouro: -8, ceu: 6 }],
        r: ['Assegurar o vale de Ordos', { exercito: 12, povo: 4, tesouro: -6 }],
      },
      branchRight: {
        char: 'emissario',
        prompt: 'Um chefe Xiongnu oferece cavalos de carga e paz temporária em troca de grãos e tecidos de cânhamo para o inverno.',
        l: ['Recusar barganhar com nômades', { ceu: 8, exercito: 6, povo: -6 }],
        r: ['Conceder seda e trigo', { tesouro: -10, povo: 8, exercito: -2 }],
      },
      climax: {
        char: 'chanceler',
        prompt: 'Com a fronteira norte em alerta, o conselho debate se fortifica a muralha de terra batida ou mantém guarnições móveis.',
        l: ['Ligar as muralhas do norte', { exercito: 14, povo: -8, tesouro: -10 }, { addFlags: ['muralha_erguida'] }],
        r: ['Criar colônias de arqueiros', { exercito: 10, povo: 6, tesouro: -6 }],
      },
      epilogue: {
        char: 'campones',
        prompt: 'Os sinais de fumaça sobre Ordos se apagam ao entardecer. As famílias voltam a semear sob o olhar atento das sentinelas.',
        l: ['Armazenar grãos nas torres', { povo: 8, exercito: 6, tesouro: -6 }],
        r: ['Aliviar os impostos da fronteira', { povo: 12, ceu: 6, tesouro: -4 }],
      },
    },
  },
  // 36. Os Clãs Qiang das Montanhas
  {
    id: 'clas_qiang',
    title: 'Os Clãs Qiang das Montanhas',
    weight: 1.35,
    stages: {
      intro: {
        char: 'emissario',
        prompt: 'Pastores guerreiros Qiang, ancestrais dos povos tibetanos, descem do planalto ocidental oferecendo lã e cavalos por sal.',
        l: ['Vigiá-los como ameaça', { exercito: 8, tesouro: -4, povo: -4 }],
        r: ['Abrir mercados de sal', { tesouro: 10, povo: 6, exercito: -4 }],
      },
      branchLeft: {
        char: 'general',
        prompt: 'Ofendidos pela desconfiança, dois clãs Qiang cortam as trilhas de montanha e tomam um comboio de cobre destinado a Xianyang.',
        l: ['Enviar tropas às gargantas', { exercito: 8, tesouro: -8, povo: -6 }],
        r: ['Propor resgate e negociação', { tesouro: -8, ceu: 6, povo: 4 }],
      },
      branchRight: {
        char: 'mercador',
        prompt: 'Os anciãos Qiang trazem cavalos robustos de altitude, ideais para enfrentar a areia e o frio das fronteiras de Qin.',
        l: ['Comprar todo o rebanho', { exercito: 12, tesouro: -10 }],
        r: ['Estabelecer feiras sazonais', { tesouro: 10, povo: 8, exercito: 4 }],
      },
      climax: {
        char: 'chanceler',
        prompt: 'Os chefes das montanhas pedem um marco de pedra que separe as pastagens sagradas dos campos lavrados pelo império.',
        l: ['Cravar estela de domínio Qin', { ceu: 10, exercito: 6, povo: -6 }],
        r: ['Reconhecer as pastagens livres', { povo: 12, ceu: 8, tesouro: -4 }],
      },
      epilogue: {
        char: 'campones',
        prompt: 'Com a paz no planalto ocidental, caravanas de lã e sal cruzam os passos de montanha sem emboscadas.',
        l: ['Taxar o trânsito dos passos', { tesouro: 10, povo: -4 }],
        r: ['Manter o comércio franco', { povo: 10, ceu: 6, tesouro: 4 }],
      },
    },
  },
];

export const QIN_DECK = buildDynastyDeck('qin', QIN_EVENTS);
