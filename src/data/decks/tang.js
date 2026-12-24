import { buildDynastyDeck } from './builder.js';

const TANG_EVENTS = [
  // 1. A Rebelião de An Lushan
  {
    id: 'an_lushan',
    title: 'A Rebelião de An Lushan',
    weight: 1.5,
    stages: {
      intro: {
        id: 'tang_an_lushan_1',
        char: 'general',
        prompt: 'O governador An Lushan comanda três exércitos nas fronteiras do nordeste e conquista o favor das cortes fronteiriças.',
        l: ['Reconduzi-lo à capital', { ceu: 10, exercito: -8, tesouro: -4 }],
        r: ['Conceder-lhe mais tributos', { exercito: 10, tesouro: -10, ceu: -6 }],
      },
      branchLeft: {
        id: 'tang_an_lushan_2',
        char: 'chanceler',
        prompt: 'Ao sentir desconfiança, An Lushan alega ordens falsas e marcha para o sul com estandartes rebeldes.',
        l: ['Defender o Passo de Tongguan', { exercito: 8, povo: -6 }],
        r: ['Recuar para organizar reforços', { povo: 6, exercito: -8 }],
      },
      branchRight: {
        id: 'tang_an_lushan_2b',
        char: 'imperatriz',
        prompt: 'Os tambores de guerra sacodem Hebei! An Lushan usou o ouro recebido para dobrar sua cavalaria e avança sobre Chang\'an.',
        l: ['Resistir nas muralhas internas', { exercito: -10, povo: 6, tesouro: -8 }],
        r: ['Pedir apoio às estepes aliadas', { exercito: 14, tesouro: -14, ceu: -8 }],
      },
      climax: {
        id: 'tang_an_lushan_3',
        char: 'general',
        prompt: 'Após inverno amargo, a rebelião enfim cede. Resta decidir o destino das guarnições que hesitaram na guerra.',
        l: ['Anistia para curar o império', { povo: 14, ceu: 8, exercito: -10 }],
        r: ['Julgar cada comandante rebelde', { exercito: 12, ceu: -4, povo: -12 }],
      },
      epilogue: {
        char: 'chanceler',
        prompt: 'Os palácios de Chang\'an reabrem entre cinzas e peônias novas. Os poetas cantam o retorno da aurora.',
        l: ['Reconstruir bibliotecas', { ceu: 10, tesouro: -8 }],
        r: ['Reforçar defesas do nordeste', { exercito: 10, tesouro: -8 }],
      },
    },
  },
  // 2. A Academia Hanlin
  {
    id: 'academia_hanlin',
    title: 'A Academia Hanlin',
    stages: {
      intro: {
        char: 'chanceler',
        prompt: 'Poetas e eruditos reúnem-se às portas do palácio. Instituir a Academia Hanlin guiará decretos com saber e poesia.',
        l: ['Priorizar escolas militares', { exercito: 10, ceu: -6 }],
        r: ['Fundar a Academia Hanlin', { ceu: 14, povo: 8, tesouro: -10 }, { addFlags: ['academia_hanlin'] }],
      },
      branchLeft: {
        char: 'astrologo',
        prompt: 'Sem um corpo de letrados na corte, decretos fiscais saem redigidos com pressa e geram discórdia nas cidades.',
        l: ['Aumentar revisão dos ministros', { tesouro: 6, ceu: -4 }],
        r: ['Reunir mestres na Academia', { ceu: 12, tesouro: -8 }, { addFlags: ['academia_hanlin'] }],
      },
      branchRight: {
        char: 'imperatriz',
        prompt: 'Nos salões de Hanlin, pintores, músicos e sábios redigem editos que encantam até embaixadores estrangeiros.',
        l: ['Limitar aos estudos clássicos', { ceu: 8, tesouro: 6 }],
        r: ['Apoiar artes, verso e ciência', { ceu: 12, povo: 8, tesouro: -8 }],
      },
      climax: {
        char: 'chanceler',
        prompt: 'Um mestre da Academia critica em verso elegante os gastos excessivos dos banquetes reais. Como responder?',
        l: ['Advertir o poeta em silêncio', { ceu: -6, tesouro: 8 }],
        r: ['Agradecer a franqueza sábia', { ceu: 14, povo: 8 }],
      },
      epilogue: {
        char: 'astrologo',
        prompt: 'Os graduados de Hanlin tornam-se memória viva do esplendor Tang em todas as províncias.',
        l: ['Conceder selo especial', { ceu: 10, povo: 4 }],
        r: ['Integrar aos exames Keju', { tesouro: 6, ceu: 8 }, { addFlags: ['exames_keju'] }],
      },
    },
  },
  // 3. O Mercado Ocidental de Chang'an
  {
    id: 'mercado_changan',
    title: 'O Mercado de Chang\'an',
    stages: {
      intro: {
        char: 'mercador',
        prompt: 'No Mercado Ocidental, persas, coreanos e monges negociam especiarias e vidro até depois do toque de recolher.',
        l: ['Restringir acesso estrangeiro', { ceu: 6, tesouro: -8 }],
        r: ['Estender feiras noturnas', { tesouro: 14, povo: 8, ceu: -6 }],
      },
      branchLeft: {
        char: 'emissario',
        prompt: 'As caravanas desviam para cidades vizinhas reclamando dos portões fechados cedo demais em Chang\'an.',
        l: ['Manter o toque de recolher', { exercito: 8, tesouro: -6 }],
        r: ['Permitir mercado até a lua alta', { tesouro: 12, povo: 6 }],
      },
      branchRight: {
        char: 'general',
        prompt: 'Tavernas cheias de músicos e vinho exigem patrulhas redobradas para evitar brigas entre marujos e soldados.',
        l: ['Cobrar licença de segurança', { tesouro: 10, povo: -4 }],
        r: ['Dobrar guardas noturnos', { exercito: 8, tesouro: -6, povo: 6 }],
      },
      climax: {
        char: 'mercador',
        prompt: 'Um grande mercador sogdiano oferece financiar a pavimentação de pedra da rua principal em troca de isenção.',
        l: ['Recusar para manter igualdade', { povo: 8, tesouro: -6 }],
        r: ['Aceitar a parceria mercantil', { tesouro: 14, povo: 6 }],
      },
      epilogue: {
        char: 'imperatriz',
        prompt: 'Lanternas vermelhas refletem sobre sedas e prata: Chang\'an é celebrada como o coração luminoso do mundo.',
        l: ['Taxar o brilho das lojas', { tesouro: 12, povo: -4 }],
        r: ['Preservar a hospitalidade', { ceu: 10, povo: 8 }],
      },
    },
  },
  // 4. A Corte Sazonal de Luoyang
  {
    id: 'corte_luoyang',
    title: 'A Corte Sazonal de Luoyang',
    stages: {
      intro: {
        char: 'imperatriz',
        prompt: 'A nobreza oriental insiste em transferir a corte para Luoyang no verão, enquanto a guarda prefere Chang\'an.',
        l: ['Permanecer em Chang\'an', { exercito: 8, tesouro: 8 }],
        r: ['Partir em cortejo a Luoyang', { ceu: 12, povo: 6, tesouro: -12 }],
      },
      branchLeft: {
        char: 'chanceler',
        prompt: 'O atraso dos barcos de arroz no oeste encarece o pão da corte. Em Luoyang, os rios correm cheios e baratos.',
        l: ['Pagar carreteiros extras', { tesouro: -10, povo: 6 }],
        r: ['Rever a ida para o leste', { tesouro: 8, povo: 6 }],
      },
      branchRight: {
        char: 'campones',
        prompt: 'Ao longo da estrada, aldeões oferecem flores e pêssegos ao cortejo, esperando justiça em disputas de terra.',
        l: ['Seguir sem longas pausas', { exercito: 6, povo: -6 }],
        r: ['Ouvir queixas nas paradas', { povo: 12, tesouro: -6 }],
      },
      climax: {
        char: 'chanceler',
        prompt: 'Nos salões de Luoyang, nobres do leste e do oeste disputam precedência na fila de audiências.',
        l: ['Manter antigo protocolo', { ceu: 10, exercito: 4 }],
        r: ['Alternar assentos por mérito', { povo: 10, ceu: 8 }],
      },
      epilogue: {
        char: 'imperatriz',
        prompt: 'As duas capitais equilibram o império como duas asas de garça. Resta definir onde invernar.',
        l: ['Invernar junto aos cofres', { tesouro: 10, exercito: 4 }],
        r: ['Manter o ritmo das estações', { ceu: 10, povo: 6 }],
      },
    },
  },
  // 5. A Peregrinação de Xuanzang
  {
    id: 'xuanzang',
    title: 'A Peregrinação de Xuanzang',
    stages: {
      intro: {
        char: 'astrologo',
        prompt: 'O monge Xuanzang retornou da Índia com centenas de sutras e pede um pagode de pedra para traduzi-los em paz.',
        l: ['Favorecer só ritos antigos', { ceu: 6, tesouro: 8 }],
        r: ['Erguer o Pagode do Ganso', { ceu: 14, povo: 8, tesouro: -12 }],
      },
      branchLeft: {
        char: 'chanceler',
        prompt: 'Monges de todo o reino acorrem para ouvir os relatos sobre desertos e reinos distantes descritos por Xuanzang.',
        l: ['Proibir reuniões grandes', { exercito: 6, povo: -8 }],
        r: ['Pedir um relatório geográfico', { ceu: 10, tesouro: -4 }],
      },
      branchRight: {
        char: 'astrologo',
        prompt: 'Cem escribas trabalham dia e noite vertendo os sutras de sânscrito para caracteres claros do império.',
        l: ['Restringir acesso aos monges', { ceu: 8, tesouro: 4 }],
        r: ['Abrir leitura às famílias', { povo: 12, ceu: 8, tesouro: -6 }],
      },
      climax: {
        char: 'emissario',
        prompt: 'Embaixadores do rei indiano chegam com especiarias e convite para estreitar intercâmbio de médicos e astrônomos.',
        l: ['Apenas agradecer presentes', { ceu: 6, tesouro: 6 }],
        r: ['Aceitar intercâmbio de sábios', { ceu: 12, povo: 8, tesouro: -6 }],
      },
      epilogue: {
        char: 'astrologo',
        prompt: 'As torres do Pagode refletem no lago ao entardecer. A obra de Xuanzang ilumina séculos à frente.',
        l: ['Dotar o mosteiro de terras', { ceu: 10, tesouro: -6 }],
        r: ['Consagrar à paz do reino', { povo: 10, ceu: 8 }],
      },
    },
  },
  // 6. O Festival das Peônias Imperiais
  {
    id: 'peonias',
    title: 'O Festival das Peônias',
    stages: {
      intro: {
        char: 'imperatriz',
        prompt: 'Os jardins de peônias abrem-se sob o sol da primavera. Bardos aguardam seu convite para versar diante do trono.',
        l: ['Poupar para os celeiros', { povo: 10, tesouro: 8 }],
        r: ['Celebrar a grande florada', { ceu: 12, tesouro: -10, povo: 6 }],
      },
      branchLeft: {
        char: 'campones',
        prompt: 'Florescultores da capital que contavam com o festival trazem cestos inteiros aos mercados comuns.',
        l: ['Isentar taxa da feira floral', { povo: 10, tesouro: -4 }],
        r: ['Comprar parte para os templos', { ceu: 8, tesouro: -6 }],
      },
      branchRight: {
        char: 'eunuco',
        prompt: 'Nobres competem exibindo peônias raras de pétalas negras e douradas, gastando somas que espantam os ministros.',
        l: ['Limitar prêmio a um selo simples', { ceu: 10, tesouro: 6 }],
        r: ['Permitir o luxo da festa', { tesouro: -8, ceu: 6, povo: 4 }],
      },
      climax: {
        char: 'chanceler',
        prompt: 'Uma poetisa de família modesta compõe a ode mais bela da noite e comove todos os embaixadores presentes.',
        l: ['Premiar apenas com prata', { tesouro: -6, povo: 6 }],
        r: ['Imprimir seus versos em seda', { ceu: 12, povo: 10, tesouro: -6 }],
      },
      epilogue: {
        char: 'imperatriz',
        prompt: 'As pétalas caem sobre os lagos como neve cor-de-rosa. O festival vira tradição anual da dinastia.',
        l: ['Abrir jardins ao povo no fim', { povo: 12, ceu: 6 }],
        r: ['Reservar à corte e sábios', { ceu: 8, tesouro: 6 }],
      },
    },
  },
  // 7. O Código Jurídico Tang
  {
    id: 'codigo_tang',
    title: 'O Código Jurídico Tang',
    stages: {
      intro: {
        char: 'chanceler',
        prompt: 'Juristas propõem compilar todas as leis em doze livros claros, unindo prudência moral e penas proporcionais.',
        l: ['Manter decretos antigos soltos', { tesouro: 6, ceu: -6 }],
        r: ['Promulgar o Código Tang', { ceu: 14, povo: 10, tesouro: -10 }],
      },
      branchLeft: {
        char: 'general',
        prompt: 'Juízes em fronteiras distintas aplicam punições contraditórias ao mesmo delito, ferindo a confiança dos soldados.',
        l: ['Deixar ao arbítrio local', { exercito: 6, povo: -8 }],
        r: ['Enviar juízes revisores', { ceu: 10, tesouro: -8 }],
      },
      branchRight: {
        char: 'chanceler',
        prompt: 'O novo código garante o direito de apelação à capital antes de qualquer sentença capital.',
        l: ['Exigir fiança para apelar', { tesouro: 10, povo: -6 }],
        r: ['Garantir revisão gratuita', { povo: 14, ceu: 10, tesouro: -6 }],
      },
      climax: {
        char: 'emissario',
        prompt: 'Enviados da Coreia e do Japão admiram os livros e pedem permissão para copiar nossa legislação.',
        l: ['Guardar como tesouro interno', { ceu: 8, exercito: 4 }],
        r: ['Presentear cópias seladas', { ceu: 14, povo: 6 }],
      },
      epilogue: {
        char: 'chanceler',
        prompt: 'Os magistrados elogiam a clareza das penas e o alívio das disputas de terra nos tribunais.',
        l: ['Auditar tribunais todo outono', { ceu: 10, tesouro: 4 }],
        r: ['Treinar jovens escribas legais', { povo: 8, tesouro: -4 }],
      },
    },
  },
  // 8. A Batalha do Rio Talas
  {
    id: 'rio_talas',
    title: 'A Batalha do Rio Talas',
    stages: {
      intro: {
        char: 'general',
        prompt: 'No extremo oeste, nossas tropas enfrentam os exércitos do Califado pelo controle das cidades da rota da seda.',
        l: ['Negociar fronteira diplomática', { tesouro: 8, ceu: 6, exercito: -6 }],
        r: ['Avançar até o Rio Talas', { exercito: 12, tesouro: -12 }],
      },
      branchLeft: {
        char: 'emissario',
        prompt: 'O embaixador ocidental sugere paz duradoura se respeitarmos a autonomia dos mercadores de Samarcanda.',
        l: ['Exigir taxas exclusivas', { tesouro: 10, exercito: -4 }],
        r: ['Selar zona franca de comércio', { tesouro: 12, povo: 8 }],
      },
      branchRight: {
        char: 'general',
        prompt: 'Mercenários aliados hesitam no flanco esquerdo diante da cavalaria do deserto. A batalha pende por um fio.',
        l: ['Ordenar retirada ordenada', { exercito: -8, povo: 6 }],
        r: ['Atacar pelo centro com lanceiros', { exercito: 12, tesouro: -10, ceu: -4 }],
      },
      climax: {
        char: 'mercador',
        prompt: 'Mestres papeleiros levados da fronteira espalham a arte chinesa até terras distantes, criando novo comércio.',
        l: ['Proteger segredos nas cidades', { tesouro: 8, ceu: 6 }],
        r: ['Vender papel fino em troca de prata', { tesouro: 14, povo: 6 }],
      },
      epilogue: {
        char: 'chanceler',
        prompt: 'Os dois grandes impérios reconhecem seus limites e preferem agora trocar livros, cavalos e prata.',
        l: ['Reforçar o Passo Ocidental', { exercito: 10, tesouro: -4 }],
        r: ['Apoiar caravanas da paz', { tesouro: 10, povo: 8 }],
      },
    },
  },
  // 9. Os Embaixadores do Tibete e a Princesa Wencheng
  {
    id: 'princesa_wencheng',
    title: 'A Aliança com o Tibete',
    stages: {
      intro: {
        char: 'emissario',
        prompt: 'O rei do planalto tibetano pede uma princesa imperial em casamento para selar amizade entre as montanhas e a planície.',
        l: ['Recusar o pedido de aliança', { exercito: 10, ceu: -4 }],
        r: ['Enviar a Princesa Wencheng', { ceu: 12, povo: 8, tesouro: -12 }],
      },
      branchLeft: {
        char: 'general',
        prompt: 'Sem acordo, cavaleiros das montanhas descem para saquear passagens e gado nas fronteiras de Sichuan.',
        l: ['Reforçar fortes de pedra', { exercito: 10, tesouro: -8 }],
        r: ['Reabrir negociação de paz', { tesouro: -10, povo: 8 }],
      },
      branchRight: {
        char: 'imperatriz',
        prompt: 'A princesa leva no dote sementes de cevada, seda, livros de medicina e artesãos de música e carpintaria.',
        l: ['Reduzir o séquito ao mínimo', { tesouro: 6, ceu: -4 }],
        r: ['Completar o dote com mestres', { tesouro: -10, ceu: 12, povo: 6 }],
      },
      climax: {
        char: 'emissario',
        prompt: 'Os relatos das montanhas celebram a construção de pontes, hortas e templos onde a paz prospera.',
        l: ['Cobrar imposto de passagem', { tesouro: 10, povo: -4 }],
        r: ['Garantir troca livre de chá e lã', { tesouro: 10, povo: 12 }],
      },
      epilogue: {
        char: 'chanceler',
        prompt: 'Por duas décadas nenhum tambores de guerra ecoam no oeste. Um pilar de pedra celebra a irmandade.',
        l: ['Inscrever votos de amizade', { ceu: 12, povo: 4 }],
        r: ['Manter cavalos prontos no vale', { exercito: 10, tesouro: 4 }],
      },
    },
  },
  // 10. Os Poetas Li Bai e Du Fu
  {
    id: 'li_bai_du_fu',
    title: 'Os Grandes Poetas da Corte',
    stages: {
      intro: {
        char: 'imperatriz',
        prompt: 'Dois bardos brilham como estrelas opostas: um livre e bêbado de lua; outro compassivo e atento à dor dos humildes.',
        l: ['Nomear apenas o bardo cortês', { ceu: 8, povo: -4 }],
        r: ['Acolher ambos no palácio', { ceu: 12, povo: 10, tesouro: -8 }],
      },
      branchLeft: {
        char: 'campones',
        prompt: 'Os poemas sobre a miséria das aldeias correm nas tabernas e chegam aos ouvidos dos ministros preocupados.',
        l: ['Ignorar queixas dos versos', { tesouro: 6, povo: -8 }],
        r: ['Enviar alívio às vilas citadas', { povo: 12, tesouro: -8 }],
      },
      branchRight: {
        char: 'eunuco',
        prompt: 'Numa festa sob as estrelas, o poeta boêmio pede que um alto cortesão descalce suas botas diante de todos.',
        l: ['Repreendê-lo pela ousadia', { ceu: 6, exercito: 4 }],
        r: ['Rir e celebrar a liberdade', { povo: 10, ceu: 8 }],
      },
      climax: {
        char: 'chanceler',
        prompt: 'Os versos tornam-se espelho do reinado e encantam todas as tavernas e academias do império.',
        l: ['Gravar obras nos arquivos', { ceu: 12, tesouro: -4 }],
        r: ['Espalhar coletâneas baratas', { povo: 14, ceu: 6 }],
      },
      epilogue: {
        char: 'imperatriz',
        prompt: 'Séculos depois, ainda recordarão a era Tang pelo som dessas estrofes sob a luz da lua.',
        l: ['Criar prêmio anual de poesia', { ceu: 10, tesouro: -6 }],
        r: ['Honrar os mestres com terras', { povo: 10, ceu: 6 }],
      },
    },
  },
  // 11. O Império das Águas no Grande Canal
  {
    id: 'grande_canal',
    title: 'O Império do Grande Canal',
    stages: {
      intro: {
        char: 'mercador',
        prompt: 'Barcas carregadas de arroz e seda congestionam as comportas do Grande Canal. Precisamos alargar as eclusas.',
        l: ['Cobrar mais para reduzir filas', { tesouro: 12, povo: -8 }],
        r: ['Alargar canais e represas', { tesouro: -14, povo: 12 }],
      },
      branchLeft: {
        char: 'campones',
        prompt: 'Com atraso nos embarques, o trigo apodrece nas docas do sul enquanto o preço sobe nos mercados da capital.',
        l: ['Vender mais caro ao público', { tesouro: 10, povo: -10 }],
        r: ['Requisitar barcas extras', { povo: 8, tesouro: -8 }],
      },
      branchRight: {
        char: 'general',
        prompt: 'As comportas renovadas permitem levar suprimentos ao exército em metade do tempo anterior.',
        l: ['Reservar prioridade militar', { exercito: 10, povo: -6 }],
        r: ['Alternar frotas civis e reais', { povo: 10, exercito: 6 }],
      },
      climax: {
        char: 'mercador',
        prompt: 'Um novo entreposto fluvial nasce no cruzamento dos canais e atrai banqueiros e artesãos de todo o reino.',
        l: ['Taxar armazéns da nova vila', { tesouro: 14, povo: -4 }],
        r: ['Isentar feiras no primeiro ano', { povo: 12, tesouro: 8 }],
      },
      epilogue: {
        char: 'chanceler',
        prompt: 'O Grande Canal pulsa como veia vital do império, unindo o arroz do sul ao trono do norte.',
        l: ['Estabelecer patrulha fluvial', { exercito: 8, tesouro: 6 }],
        r: ['Manter dragagem contínua', { povo: 10, tesouro: -4 }, { addFlags: ['diques_reforcados'] }],
      },
    },
  },
  // 12. O Comércio de Porcelana Tricolor Sancai
  {
    id: 'porcelana_sancai',
    title: 'A Porcelana Sancai',
    stages: {
      intro: {
        char: 'mercador',
        prompt: 'Oleiros aperfeiçoaram esmaltes em verde, âmbar e creme: cavalos e camelos de cerâmica brilham como joias.',
        l: ['Restringir aos ritos da corte', { ceu: 10, tesouro: -4 }],
        r: ['Exportar lotes pela rota oeste', { tesouro: 14, povo: 6 }],
      },
      branchLeft: {
        char: 'eunuco',
        prompt: 'Nobres disputam as peças funerárias Sancai para honrar seus antepassados com pompa sem precedentes.',
        l: ['Limitar tamanho dos túmulos', { ceu: 8, tesouro: 6 }],
        r: ['Cobrar imposto sobre luxo', { tesouro: 12, povo: -4 }],
      },
      branchRight: {
        char: 'emissario',
        prompt: 'Mercadores estrangeiros pagam preços altíssimos por travessas esmaltadas e pedem fornos maiores.',
        l: ['Preservar produção artesanal', { ceu: 10, tesouro: 6 }],
        r: ['Expandir fornos de Henan', { tesouro: 14, povo: 6, ceu: -4 }],
      },
      climax: {
        char: 'campones',
        prompt: 'Os fornos consomem lenha demais das colinas vizinhas e a fumaça inquieta as famílias agrícolas.',
        l: ['Mover fornos para os vales', { povo: 10, tesouro: -8 }],
        r: ['Plantar bosques de reposição', { povo: 10, ceu: 8, tesouro: -6 }],
      },
      epilogue: {
        char: 'mercador',
        prompt: 'As cores Sancai tornam-se marca eterna da alegria e da opulência da era dourada.',
        l: ['Premiar o mestre oleiro', { ceu: 10, povo: 4 }],
        r: ['Criar selo de autenticidade', { tesouro: 12, ceu: 4 }],
      },
    },
  },
  // 13. A Campanha contra os Turcos Orientais
  {
    id: 'turcos_orientais',
    title: 'A Campanha do Norte',
    stages: {
      intro: {
        char: 'general',
        prompt: 'Os bandos nômades do norte aproveitam a nevasca para cercar guarnições avançadas. Podemos avançar enquanto descansam.',
        l: ['Aguardar a primavera em defesa', { exercito: -4, tesouro: 6, povo: 6 }],
        r: ['Atacar de surpresa na neve', { exercito: 14, tesouro: -12, povo: -6 }],
      },
      branchLeft: {
        char: 'emissario',
        prompt: 'A calma permitiu que tribos rivais entre os próprios nômades entrassem em guerra civil.',
        l: ['Apenas observar à distância', { ceu: 6, tesouro: 6 }],
        r: ['Apoiar a facção moderada', { exercito: 10, tesouro: -8 }],
      },
      branchRight: {
        char: 'general',
        prompt: 'Nossa cavalaria rompeu os acampamentos inimigos ao amanhecer e trouxe rebanhos e prisioneiros.',
        l: ['Manter guarnição permanente', { exercito: 12, tesouro: -10 }],
        r: ['Recuar levando apenas armas', { exercito: 8, tesouro: 10 }],
      },
      climax: {
        char: 'chanceler',
        prompt: 'Os líderes vencidos pedem terras de pastagem dentro da fronteira para viver em paz sob seu mandato.',
        l: ['Expulsá-los para além do deserto', { exercito: 10, ceu: -4 }],
        r: ['Acolher em províncias vigiadas', { povo: 10, exercito: 6, ceu: 8 }],
      },
      epilogue: {
        char: 'emissario',
        prompt: 'As tribos proclamam Vossa Majestade o Grande Khan Celestial, unindo estepe e império.',
        l: ['Celebrar grande parada militar', { exercito: 12, ceu: 6 }],
        r: ['Isentar pastores por um ano', { povo: 12, ceu: 6 }],
      },
    },
  },
  // 14. O Chá de Lu Yu
  {
    id: 'cha_lu_yu',
    title: 'O Clássico do Chá',
    stages: {
      intro: {
        char: 'mercador',
        prompt: 'O mestre Lu Yu escreveu o primeiro livro inteiro dedicado à arte de colher, torrar e servir o chá.',
        l: ['Tratar como modismo de monges', { tesouro: 6, ceu: -4 }],
        r: ['Celebrar a cultura do chá', { ceu: 10, povo: 8, tesouro: -6 }],
      },
      branchLeft: {
        char: 'campones',
        prompt: 'Pequenos agricultores das montanhas úmidas começam a plantar arbustos de chá onde antes só crescia mato.',
        l: ['Taxar as novas encostas', { tesouro: 10, povo: -6 }],
        r: ['Incentivar colheitas livres', { povo: 12, tesouro: -4 }],
      },
      branchRight: {
        char: 'mercador',
        prompt: 'Tijolos de chá prensado passam a ser aceitos como prata pelos cavaleiros das fronteiras ocidentais!',
        l: ['Decretar monopólio do chá', { tesouro: 14, povo: -8 }],
        r: ['Vender em troca de cavalos', { exercito: 10, tesouro: 8 }],
      },
      climax: {
        char: 'imperatriz',
        prompt: 'Uma cerimônia silenciosa do chá substitui bebidas pesadas nos salões do palácio, trazendo serenidade à corte.',
        l: ['Reservar à meditação dos sábios', { ceu: 12, povo: 2 }],
        r: ['Popularizar nas casas de chá', { povo: 14, tesouro: 6 }],
      },
      epilogue: {
        char: 'mercador',
        prompt: 'As folhas verdes das montanhas tornam-se tesouro tão valioso quanto a seda e a porcelana.',
        l: ['Garantir estradas para os fardos', { tesouro: 12, povo: 4 }],
        r: ['Homenagear o mestre Lu Yu', { ceu: 12, povo: 6 }],
      },
    },
  },
  // 15. Os Monges Nestorianos de Daqin
  {
    id: 'monges_nestorianos',
    title: 'Os Monges da Luz do Oeste',
    stages: {
      intro: {
        char: 'astrologo',
        prompt: 'Sacerdotes vindos do ocidente trazem escrituras de luz e pedem permissão para erguer uma capela em Chang\'an.',
        l: ['Recusar cultos estrangeiros', { ceu: 8, povo: -4 }],
        r: ['Autorizar a capela e o diálogo', { ceu: 10, povo: 8, tesouro: -6 }],
      },
      branchLeft: {
        char: 'emissario',
        prompt: 'Mercadores persas elogiam a tolerância das cidades abertas e lamentam ver seus monges partir.',
        l: ['Manter a decisão rígida', { exercito: 6, ceu: 4 }],
        r: ['Permitir oração privada', { tesouro: 8, povo: 6 }],
      },
      branchRight: {
        char: 'chanceler',
        prompt: 'Os monges traduzem tratados de astronomia e medicina trazidos da Síria para os estudiosos da capital.',
        l: ['Revisar textos na chancelaria', { ceu: 8, tesouro: 4 }],
        r: ['Guardar nas bibliotecas reais', { ceu: 12, povo: 6 }],
      },
      climax: {
        char: 'astrologo',
        prompt: 'Uma estela de pedra bilingue é oferecida para registrar a convivência pacífica entre crenças diversas.',
        l: ['Erguer dentro do mosteiro', { ceu: 10, povo: 4 }],
        r: ['Expor em jardim aberto', { povo: 12, ceu: 8 }],
      },
      epilogue: {
        char: 'mercador',
        prompt: 'A fama de tolerância de Chang\'an atrai médicos, músicos e mercadores de sete mares.',
        l: ['Manter impostos moderados', { tesouro: 12, povo: 6 }],
        r: ['Reforçar ritos ancestrais juntos', { ceu: 12, povo: 4 }],
      },
    },
  },
  // 16. A Ascensão da Consorte na Corte
  {
    id: 'ascensao_consorte',
    title: 'A Consorte no Trono',
    stages: {
      intro: {
        char: 'imperatriz',
        prompt: 'A consorte mais lúcida do palácio aconselha Vossa Majestade nos decretos mais difíceis, provocando inveja nos velhos ministros.',
        l: ['Afastá-la das reuniões', { exercito: 6, ceu: 4, povo: -4 }],
        r: ['Confiar-lhe assento no conselho', { ceu: 12, tesouro: 6 }],
      },
      branchLeft: {
        char: 'chanceler',
        prompt: 'Sem sua argúcia, os ministros dividiram-se em disputas longas sobre quem deve controlar os exames anuais.',
        l: ['Decidir pessoalmente à pressa', { ceu: -6, exercito: 6 }],
        r: ['Pedir novamente seu parecer', { ceu: 10, povo: 6 }],
      },
      branchRight: {
        char: 'eunuco',
        prompt: 'Sussurra-se que a consorte recruta talentos do sul pelos exames para substituir antigos clãs aristocratas.',
        l: ['Frear novas nomeações', { tesouro: 6, ceu: -4 }],
        r: ['Apoiar o mérito acima do sangue', { povo: 12, ceu: 10 }],
      },
      climax: {
        char: 'imperatriz',
        prompt: 'Um panfleto anônimo critica a presença feminina nas decisões de estado. A corte inteira espera uma reação.',
        l: ['Caçar o autor com guardas', { exercito: 10, povo: -8 }],
        r: ['Responder com novo edito justo', { ceu: 14, povo: 8 }],
      },
      epilogue: {
        char: 'chanceler',
        prompt: 'A administração torna-se mais ágil e os novos ministros devem lealdade direta ao mérito imperial.',
        l: ['Consolidar o corpo letrado', { ceu: 10, tesouro: 6 }],
        r: ['Premiar a lealdade do palácio', { tesouro: 8, ceu: 4 }],
      },
    },
  },
  // 17. A Reforma Fiscal dos Dois Tributos
  {
    id: 'dois_tributos',
    title: 'Os Dois Tributos',
    stages: {
      intro: {
        char: 'chanceler',
        prompt: 'A velha cobrança por cabeça não acompanha mais a migração do campo. Propõe-se cobrar só duas vezes ao ano, sobre terras e bens.',
        l: ['Manter imposto tradicional', { tesouro: -6, ceu: 6 }],
        r: ['Instituir os Dois Tributos', { tesouro: 14, povo: 8, ceu: -4 }],
      },
      branchLeft: {
        char: 'campones',
        prompt: 'Famílias que perderam terras pagam a mesma cota que ricos comerciantes, agravando a fuga das aldeias.',
        l: ['Multar quem abandona a terra', { tesouro: 8, povo: -10 }],
        r: ['Adotar a reforma parcelada', { povo: 10, tesouro: 6 }],
      },
      branchRight: {
        char: 'mercador',
        prompt: 'Ricos proprietários reclamam de pagar proporcionalmente mais prata na colheita de outono.',
        l: ['Conceder descontos parciais', { tesouro: -6, ceu: 6 }],
        r: ['Manter justiça igualitária', { povo: 12, tesouro: 10 }],
      },
      climax: {
        char: 'chanceler',
        prompt: 'Os cofres enchem com previsibilidade inédita e os registros tornam-se mais simples em cada condado.',
        l: ['Direcionar lucro às tropas', { exercito: 12, tesouro: 4 }],
        r: ['Reduzir o peso dos pequenos', { povo: 14, tesouro: -4 }],
      },
      epilogue: {
        char: 'mercador',
        prompt: 'A cobrança em moedas estimula feiras de verão e outono por todo o território Tang.',
        l: ['Cunhar novas moedas de cobre', { tesouro: 12, povo: 4 }],
        r: ['Estabilizar peso da prata', { ceu: 8, tesouro: 8 }],
      },
    },
  },
  // 18. As Frotas Árabes em Cantão
  {
    id: 'frotas_cantao',
    title: 'As Frotas em Cantão',
    stages: {
      intro: {
        char: 'mercador',
        prompt: 'Dezenas de dhows vindos do oeste ancoram em Cantão trazendo âmbar, incenso e pérolas. O porto ferve de riqueza.',
        l: ['Limitar navios por estação', { ceu: 6, tesouro: -6 }],
        r: ['Criar bairro marítimo seguro', { tesouro: 14, povo: 8 }],
      },
      branchLeft: {
        char: 'emissario',
        prompt: 'Capitães reclamam de tarifas arbitrárias cobradas por oficiais corruptos no estuário do rio.',
        l: ['Ignorar queixas dos forasteiros', { tesouro: 6, ceu: -6 }],
        r: ['Estabelecer alfândega clara', { tesouro: 12, ceu: 8 }],
      },
      branchRight: {
        char: 'general',
        prompt: 'O crescimento do porto atrai piratas que rondam as ilhas costeiras esperando navios carregados.',
        l: ['Armar navios mercantes', { tesouro: -6, exercito: 8 }],
        r: ['Estabelecer guarda costeira', { exercito: 12, tesouro: -8, povo: 6 }],
      },
      climax: {
        char: 'mercador',
        prompt: 'Um grande tratado portuário fixa impostos justos e garante metade do lucro das especiarias aos cofres reais.',
        l: ['Taxar em ouro e prata', { tesouro: 16, povo: -4 }],
        r: ['Aceitar parte em livros e remédios', { ceu: 10, povo: 10, tesouro: 8 }],
      },
      epilogue: {
        char: 'chanceler',
        prompt: 'Cantão prospera como farol meridional da dinastia, unindo o Mar da China ao Oceano Índico.',
        l: ['Erguer farol de pedra', { povo: 8, tesouro: -6, ceu: 6 }],
        r: ['Ampliar armazéns imperiais', { tesouro: 12, povo: 2 }],
      },
    },
  },
  // 19. Os Governadores Militares Jiedushi
  {
    id: 'jiedushi',
    title: 'Os Governadores Jiedushi',
    stages: {
      intro: {
        char: 'general',
        prompt: 'Para responder depressa a invasões, os generais fronteiriços pedem plenos poderes fiscais e militares em suas regiões.',
        l: ['Manter controle civil central', { ceu: 10, exercito: -8 }],
        r: ['Ampliar poderes dos Jiedushi', { exercito: 14, tesouro: -6, ceu: -8 }],
      },
      branchLeft: {
        char: 'emissario',
        prompt: 'Incursões rápidas cruzaram o rio antes que as cartas de autorização chegassem da capital.',
        l: ['Melhorar mensageiros a cavalo', { tesouro: -8, exercito: 6 }],
        r: ['Conceder autonomia em crises', { exercito: 10, ceu: -4 }],
      },
      branchRight: {
        char: 'chanceler',
        prompt: 'Um governador poderoso deixou de enviar o tributo anual alegando precisar pagar suas próprias tropas.',
        l: ['Tolerar o atraso deste ano', { exercito: 8, tesouro: -10 }],
        r: ['Mandar inspetor de contas', { ceu: 10, tesouro: 6, exercito: -6 }],
      },
      climax: {
        char: 'general',
        prompt: 'Um sistema de rodízio propõe trocar os comandantes a cada três anos para impedir que criem feudos.',
        l: ['Apenas para novos nomes', { exercito: 6, ceu: 6 }],
        r: ['Aplicar a todos sem exceção', { ceu: 12, exercito: -6, povo: 8 }],
      },
      epilogue: {
        char: 'chanceler',
        prompt: 'O equilíbrio entre escudo de fronteira e obediência à corte define o destino dos próximos séculos.',
        l: ['Fortalecer a guarda do palácio', { exercito: 10, tesouro: -4 }],
        r: ['Premiar generais obedientes', { ceu: 10, povo: 6 }],
      },
    },
  },
  // 20. A Caçada Imperial de Outono
  {
    id: 'cacada_outono',
    title: 'A Caçada Imperial',
    stages: {
      intro: {
        char: 'general',
        prompt: 'No frio de outono, os oficiais organizam a grande caçada anual para treinar cavalaria e honrar os antepassados.',
        l: ['Substituir por desfile modesto', { tesouro: 8, povo: 6, exercito: -6 }],
        r: ['Partir com falcões e arqueiros', { exercito: 12, tesouro: -10 }],
      },
      branchLeft: {
        char: 'campones',
        prompt: 'Aliviados por não terem lavouras pisadas por cavalos, os lavradores oferecem pêssegos secos à guarda.',
        l: ['Isentar pequena taxa local', { povo: 10, tesouro: -4 }],
        r: ['Agradecer com festa na vila', { povo: 10, ceu: 4 }],
      },
      branchRight: {
        char: 'campones',
        prompt: 'A galope, os batedores atravessam cercas de aldeias e espantam o gado antes da colheita tardia.',
        l: ['Pagar indenização em prata', { povo: 10, tesouro: -8 }],
        r: ['Desviar rota para as florestas', { exercito: 6, povo: 8 }],
      },
      climax: {
        char: 'emissario',
        prompt: 'Convidados das estepes ficam impressionados com a precisão dos arqueiros imperiais durante a prova.',
        l: ['Propor duelo amigável', { exercito: 10, ceu: 6 }],
        r: ['Oferecer troféus em seda', { tesouro: -6, ceu: 10, povo: 4 }],
      },
      epilogue: {
        char: 'general',
        prompt: 'A caçada fortalece a disciplina e lembra às cortes vizinhas que o arco imperial segue firme.',
        l: ['Premiar os melhores atiradores', { exercito: 12, tesouro: -4 }],
        r: ['Partilhar a caça com o povo', { povo: 12, ceu: 4 }],
      },
    },
  },
  // 21. O Observatório de Yi Xing
  {
    id: 'yi_xing',
    title: 'O Observatório de Yi Xing',
    stages: {
      intro: {
        char: 'astrologo',
        prompt: 'O monge e astrônomo Yi Xing propõe medir a sombra do sol em treze cidades para calibrar o calendário.',
        l: ['Manter tabelas tradicionais', { tesouro: 8, ceu: -4 }],
        r: ['Patrocinar a grande medição', { ceu: 14, tesouro: -10 }],
      },
      branchLeft: {
        char: 'campones',
        prompt: 'As chuvas de primavera atrasaram a previsão oficial e sementes perderam-se na terra fria.',
        l: ['Enviar grãos de emergência', { povo: 8, tesouro: -8 }],
        r: ['Chamar Yi Xing para revisar', { ceu: 12, tesouro: -6 }],
      },
      branchRight: {
        char: 'astrologo',
        prompt: 'Yi Xing apresenta um relógio de água que faz uma esfera armilar girar em compasso exato com as estrelas.',
        l: ['Expor apenas em cerimônias', { ceu: 8, tesouro: 4 }],
        r: ['Adotar o novo calendário', { ceu: 12, povo: 10 }, { addFlags: ['calendario_reformado'] }],
      },
      climax: {
        char: 'chanceler',
        prompt: 'As medições desmentem antigos mitos sobre eclipses e oferecem previsões mais exatas aos governadores.',
        l: ['Reservar saber ao observatório', { ceu: 10, exercito: 4 }],
        r: ['Publicar tábuas agrícolas', { povo: 14, ceu: 8 }],
      },
      epilogue: {
        char: 'astrologo',
        prompt: 'Com sinos sincronizados à água e ao céu, o império marcha no compasso exato das estações.',
        l: ['Erguer torre de bronze', { ceu: 12, tesouro: -6 }],
        r: ['Ensinar jovens astrônomos', { povo: 8, ceu: 8 }],
      },
    },
  },
  // 22. A Rivalidade entre Facções Niu e Li
  {
    id: 'faccoes_niu_li',
    title: 'A Rivalidade Niu e Li',
    stages: {
      intro: {
        char: 'chanceler',
        prompt: 'Duas facções dividem os salões: velhos aristocratas hereditários contra ministros vindos dos exames imperiais.',
        l: ['Apoiar a antiga aristocracia', { tesouro: 8, exercito: 6, povo: -8 }],
        r: ['Apoiar os letrados de mérito', { povo: 10, ceu: 10, tesouro: -6 }],
      },
      branchLeft: {
        char: 'eunuco',
        prompt: 'As disputas travam a aprovação de leis urgentes sobre estradas e diques. Nenhum lado cede.',
        l: ['Forçar silêncio por decreto', { exercito: 8, ceu: -6 }],
        r: ['Convocar concílio de trégua', { ceu: 10, povo: 6 }],
      },
      branchRight: {
        char: 'chanceler',
        prompt: 'Aristocratas afastados ameaçam bloquear o envio de cavalos das províncias rurais em protesto.',
        l: ['Confiar em compras externas', { tesouro: -10, exercito: 6 }],
        r: ['Restituir alguns postos de honra', { exercito: 8, ceu: 6 }],
      },
      climax: {
        char: 'imperatriz',
        prompt: 'Na manhã de inverno, os líderes das duas facções entregam cartas acusando um ao outro de conspiração.',
        l: ['Descartar ambas as acusações', { ceu: 12, povo: 6 }],
        r: ['Exilar ambos os chefes', { exercito: 10, tesouro: 6, ceu: -4 }],
      },
      epilogue: {
        char: 'chanceler',
        prompt: 'Novos rostos equilibram a corte. O trono aprende que dividir favores preserva a paz interna.',
        l: ['Mesclar cargos nos ministérios', { ceu: 10, povo: 6 }],
        r: ['Reforçar poder do chanceler', { exercito: 8, tesouro: 6 }],
      },
    },
  },
  // 23. A Supressão dos Templos de Huichang
  {
    id: 'templos_huichang',
    title: 'Os Cofres dos Templos',
    stages: {
      intro: {
        char: 'eunuco',
        prompt: 'Mosteiros isentos de impostos acumulam terras e estátuas de bronze enquanto o tesouro imperial precisa de moedas.',
        l: ['Respeitar a imunidade sagrada', { ceu: 12, tesouro: -10 }],
        r: ['Taxar terras dos grandes templos', { tesouro: 14, ceu: -10, povo: -4 }],
      },
      branchLeft: {
        char: 'chanceler',
        prompt: 'A falta de cobre paralisa a cunhagem nas oficinas reais. Soldados aguardam o pagamento em moedas.',
        l: ['Cortar despesas do palácio', { tesouro: 10, ceu: -4 }],
        r: ['Pedir empréstimo aos abades', { tesouro: 8, ceu: -4 }],
      },
      branchRight: {
        char: 'astrologo',
        prompt: 'Monges e fiéis choram diante dos portões fechados; profetas alertam que derreter sinos traz secas.',
        l: ['Poupar templos menores', { ceu: 10, povo: 8 }],
        r: ['Prosseguir com o recolhimento', { tesouro: 14, ceu: -10 }],
      },
      climax: {
        char: 'campones',
        prompt: 'Centenas de trabalhadores das antigas terras monásticas pedem novos lotes para cultivar e sustentar famílias.',
        l: ['Vender aos grandes senhores', { tesouro: 14, povo: -8 }],
        r: ['Distribuir às famílias pobres', { povo: 14, tesouro: -4, ceu: 6 }],
      },
      epilogue: {
        char: 'chanceler',
        prompt: 'A prata retorna aos cofres, mas a cicatriz nos mosteiros pede um gesto de reconciliação espiritual.',
        l: ['Restaurar altares principais', { ceu: 12, tesouro: -6 }],
        r: ['Financiar hospitais civis', { povo: 12, ceu: 6 }],
      },
    },
  },
  // 24. Os Cavalos de Polo da Nobreza
  {
    id: 'polo_nobreza',
    title: 'Os Torneios de Polo',
    stages: {
      intro: {
        char: 'imperatriz',
        prompt: 'A corte inteira — homens e damas — adora o novo jogo a cavalo vindo da Pérsia. Um grande torneio agita a capital.',
        l: ['Proibir esportes dispendiosos', { tesouro: 10, povo: 6, ceu: -4 }],
        r: ['Patrocinar o torneio imperial', { exercito: 8, ceu: 8, tesouro: -10 }],
      },
      branchLeft: {
        char: 'general',
        prompt: 'Os jovens oficiais lamentam a proibição e alegam que o jogo aperfeiçoa o domínio das rédeas em combate.',
        l: ['Permitir só treino militar', { exercito: 10, ceu: 4 }],
        r: ['Autorizar partida simples', { exercito: 8, povo: 4 }],
      },
      branchRight: {
        char: 'emissario',
        prompt: 'Príncipes estrangeiros desafiam a equipe real diante de arquibancadas cheias de seda e bandeiras.',
        l: ['Escalado time veterano', { exercito: 10, tesouro: -4 }],
        r: ['Deixar jovens nobres jogarem', { povo: 10, ceu: 6 }],
      },
      climax: {
        char: 'imperatriz',
        prompt: 'Com um golpe veloz no crepúsculo, a equipe da capital vence por um ponto! A multidão explode em aplausos.',
        l: ['Oferecer taça de prata aos rivais', { ceu: 12, povo: 6 }],
        r: ['Premiar a guarda com cavalos', { exercito: 12, tesouro: -6 }],
      },
      epilogue: {
        char: 'chanceler',
        prompt: 'O espírito de cavalaria e cortesia anima as estações frias e une nobres e embaixadores.',
        l: ['Fixar arena nos terrenos reais', { exercito: 8, tesouro: -4 }],
        r: ['Abrir jogos aos aldeões', { povo: 12, tesouro: 4 }],
      },
    },
  },
  // 25. O Exílio em Sichuan
  {
    id: 'exilio_sichuan',
    title: 'As Estradas de Sichuan',
    stages: {
      intro: {
        char: 'general',
        prompt: 'Para garantir um refúgio seguro se o norte arder, engenheiros sugerem reforçar as passarelas de madeira rumo a Sichuan.',
        l: ['Confiar na paz do norte', { tesouro: 10, exercito: -6 }],
        r: ['Reforçar estradas da montanha', { exercito: 10, tesouro: -12, povo: 4 }],
      },
      branchLeft: {
        char: 'mercador',
        prompt: 'As pontes suspensas cedem sob o peso das cargas de chá e seda vindas do vale fértil.',
        l: ['Reduzir o peso permitido', { tesouro: -6, povo: 4 }],
        r: ['Reconstruir com vigas novas', { tesouro: -10, povo: 8 }],
      },
      branchRight: {
        char: 'campones',
        prompt: 'Moradores das encostas ganham prata firme consertando degraus de pedra e cuidando das pousadas reais.',
        l: ['Exigir tributo da rota', { tesouro: 10, povo: -6 }],
        r: ['Pagar salário justo aos locais', { povo: 12, tesouro: -6 }],
      },
      climax: {
        char: 'chanceler',
        prompt: 'As rotas de Sichuan revelam-se tesouro não só militar, mas de papel, seda e brocados raros.',
        l: ['Estabelecer celeiros de montanha', { exercito: 8, povo: 8 }],
        r: ['Abrir feiras nos vales altos', { tesouro: 14, povo: 6 }],
      },
      epilogue: {
        char: 'imperatriz',
        prompt: 'Poetas cantam as névoas das montanhas azuis e a segurança silenciosa das estradas recém-feitas.',
        l: ['Manter escolta permanente', { exercito: 10, tesouro: -4 }],
        r: ['Consagrar à proteção do trono', { ceu: 10, povo: 6 }],
      },
    },
  },
  // 26. A Guarda do Palácio Daming
  {
    id: 'palacio_daming',
    title: 'A Guarda do Palácio Daming',
    stages: {
      intro: {
        char: 'eunuco',
        prompt: 'O comando do Exército do Pátio propõe renovar armaduras e contratar guardas de elite para proteger o Palácio Daming.',
        l: ['Manter a guarda atual', { tesouro: 10, exercito: -6 }],
        r: ['Modernizar a guarda imperial', { exercito: 12, tesouro: -12 }],
      },
      branchLeft: {
        char: 'imperatriz',
        prompt: 'Um invasor saltou o muro do jardim antes de ser detido pelos vigias. A segurança exige atenção imediata.',
        l: ['Apenas dobrar rondas à noite', { exercito: 8, povo: -4 }],
        r: ['Ampliar o corpo de elite', { exercito: 12, tesouro: -10 }],
      },
      branchRight: {
        char: 'chanceler',
        prompt: 'O chanceler teme que os eunucos controlem diretamente a nova tropa armada dentro da capital.',
        l: ['Deixar sob chefes eunucos', { tesouro: 8, ceu: -10 }, { addFlags: ['eunucos_fortes'] }],
        r: ['Entregar ao comando leal', { exercito: 10, ceu: 10 }],
      },
      climax: {
        char: 'general',
        prompt: 'Numa noite de tempestade, o novo sistema de sentinelas desarma uma conspiração silenciosa nos portões norte.',
        l: ['Silenciar o caso em segredo', { ceu: 6, tesouro: 6 }],
        r: ['Julgar e premiar sentinelas', { exercito: 12, ceu: 8 }],
      },
      epilogue: {
        char: 'imperatriz',
        prompt: 'As muralhas brancas de Daming descansam seguras enquanto a cidade dorme em paz.',
        l: ['Reduzir o imposto militar', { povo: 10, tesouro: -4 }],
        r: ['Manter disciplina rigorosa', { exercito: 10, ceu: 4 }],
      },
    },
  },
  // 27. As Caravanas de Sogdiana
  {
    id: 'sogdiana',
    title: 'As Caravanas de Sogdiana',
    stages: {
      intro: {
        char: 'mercador',
        prompt: 'Mercadores sogdianos oferecem instalar casas de câmbio que permitem viajar sem carregar baús pesados de cobre.',
        l: ['Confiar só em moedas físicas', { ceu: 6, tesouro: -6 }],
        r: ['Autorizar notas de câmbio', { tesouro: 14, povo: 6 }],
      },
      branchLeft: {
        char: 'mercador',
        prompt: 'Ladrões nas estradas dificultam o transporte de moedas entre cidades grandes e secam o crédito rural.',
        l: ['Dobrar escolta nos comboios', { exercito: 8, tesouro: -8 }],
        r: ['Testar recibos em dois portos', { tesouro: 10, povo: 6 }],
      },
      branchRight: {
        char: 'chanceler',
        prompt: 'O fluxo de prata aumenta, mas um banco menor faliu e deixou comerciantes revoltados na praça.',
        l: ['Não intervir no mercado', { tesouro: 8, povo: -8 }],
        r: ['Garantir reservas nos bancos', { povo: 10, tesouro: -8, ceu: 6 }],
      },
      climax: {
        char: 'emissario',
        prompt: 'Os sogdianos trazem também dançarinos, músicos de alaúde e sementes raras de romã e noz.',
        l: ['Cobrar imposto de alfândega', { tesouro: 12, povo: -4 }],
        r: ['Promover feira cultural', { povo: 12, ceu: 8 }],
      },
      epilogue: {
        char: 'mercador',
        prompt: 'As cartas de câmbio tornam o império mais ágil do que nunca e multiplicam o comércio de longa distância.',
        l: ['Fiscalizar casas todo semestre', { ceu: 8, tesouro: 8 }],
        r: ['Incentivar bancos imperiais', { tesouro: 12, povo: 4 }],
      },
    },
  },
  // 28. A Impressão do Sutra do Diamante
  {
    id: 'sutra_diamante',
    title: 'O Sutra do Diamante',
    stages: {
      intro: {
        char: 'astrologo',
        prompt: 'Artesãos gravaram um livro inteiro em blocos de madeira de pereira — imprimindo em minutos o que levava meses.',
        l: ['Controlar blocos na corte', { ceu: 6, tesouro: 6 }],
        r: ['Financiar oficinas xilográficas', { ceu: 14, povo: 10, tesouro: -10 }],
      },
      branchLeft: {
        char: 'chanceler',
        prompt: 'Copistas reclamam falta de papel enquanto cidades pedem cópias de leis e almanaques agrícolas.',
        l: ['Manter cópia manuscrita', { ceu: 6, tesouro: -4 }],
        r: ['Imprimir ao menos almanaques', { povo: 10, tesouro: -6 }],
      },
      branchRight: {
        char: 'campones',
        prompt: 'Almanaques baratos chegam até aldeias distantes ensinando a época exata do plantio e cuidados com a seca.',
        l: ['Taxar venda de folhetos', { tesouro: 10, povo: -6 }],
        r: ['Distribuir almanaques livres', { povo: 14, tesouro: -6 }],
      },
      climax: {
        char: 'astrologo',
        prompt: 'Um mestre imprime uma edição ilustrada primorosa e dedica o primeiro rolo ao bem de todos os seres.',
        l: ['Guardar no templo principal', { ceu: 12, povo: 4 }],
        r: ['Enviar cópias aos vizinhos', { ceu: 10, povo: 10 }],
      },
      epilogue: {
        char: 'chanceler',
        prompt: 'A tinta sobre madeira inaugura uma nova era de memória acessível sob a bandeira Tang.',
        l: ['Proteger autoria das obras', { ceu: 8, tesouro: 6 }],
        r: ['Imprimir clássicos escolares', { povo: 12, ceu: 8 }],
      },
    },
  },
  // 29. Os Piratas do Mar Amarelo
  {
    id: 'piratas_mar_amarelo',
    title: 'Os Piratas do Mar Amarelo',
    stages: {
      intro: {
        char: 'general',
        prompt: 'Corsários ágeis pilham ilhas pesqueiras e barcas de sal na costa leste. As aldeias imploram proteção naval.',
        l: ['Apenas evacuar ilhas menores', { tesouro: 8, povo: -8 }],
        r: ['Despachar esquadra costeira', { exercito: 12, tesouro: -10 }],
      },
      branchLeft: {
        char: 'mercador',
        prompt: 'A queda do comércio com a península coreana encarece o papel fino e os cavalos na capital.',
        l: ['Usar rotas terrestres longas', { tesouro: -8, povo: 4 }],
        r: ['Escoltar frotas mercantes', { exercito: 10, tesouro: -8 }],
      },
      branchRight: {
        char: 'general',
        prompt: 'Nossa esquadra localizou o refúgio rochoso dos corsários antes da chegada do tufão de outono.',
        l: ['Esperar o tempo acalmar', { exercito: -4, povo: 4 }],
        r: ['Atacar de madrugada com fogo', { exercito: 14, tesouro: -8, ceu: -4 }],
      },
      climax: {
        char: 'emissario',
        prompt: 'Um chefe pirata oferece render-se com vinte navios se puder servir como patrulheiro pago da coroa.',
        l: ['Recusar e julgar todos', { ceu: 10, exercito: 6 }],
        r: ['Aceitar a anistia naval', { exercito: 12, tesouro: 6, ceu: -4 }],
      },
      epilogue: {
        char: 'mercador',
        prompt: 'As rotas marítimas voltam a prosperar e a bandeira imperial tremula serena sobre as ondas.',
        l: ['Cobrar taxa leve de farol', { tesouro: 12, povo: 4 }],
        r: ['Isentar pescadores locais', { povo: 12, tesouro: -4 }],
      },
    },
  },
  // 30. A Revolta de Huang Chao
  {
    id: 'huang_chao',
    title: 'A Revolta de Huang Chao',
    stages: {
      intro: {
        char: 'campones',
        prompt: 'Um erudito reprovado nos exames e contrabandista de sal reúne milhares de desesperados no vale do sul.',
        l: ['Ignorar como banditismo local', { tesouro: 8, povo: -10 }],
        r: ['Enviar forças e aliviar impostos', { exercito: 10, povo: 8, tesouro: -12 }],
      },
      branchLeft: {
        char: 'general',
        prompt: 'Os bandos cresceram rápido demais e marcham para o sul saqueando portos e celeiros indefesos.',
        l: ['Defender apenas a capital', { exercito: 6, povo: -8 }],
        r: ['Convocar reforços das fronteiras', { exercito: 12, tesouro: -10 }],
      },
      branchRight: {
        char: 'chanceler',
        prompt: 'O alívio fiscal divide a rebelião, mas Huang Chao promete aos camponeses uma era sem privilégios.',
        l: ['Oferecer cargo ao rebelde', { ceu: -10, exercito: -4, povo: 8 }],
        r: ['Enfrentá-lo em campo aberto', { exercito: 12, tesouro: -8 }],
      },
      climax: {
        char: 'general',
        prompt: 'As tropas imperiais e aliados das estepes cercam os rebeldes no desfiladeiro de outono.',
        l: ['Prometer perdão aos rendidos', { povo: 12, exercito: -6 }],
        r: ['Vencer de forma implacável', { exercito: 14, povo: -10, ceu: 6 }],
      },
      epilogue: {
        char: 'chanceler',
        prompt: 'As cinzas ainda fumegam nos portos do sul. O trono precisa restaurar a confiança nas estradas e nos exames.',
        l: ['Reformar os exames de estado', { ceu: 10, povo: 8 }, { addFlags: ['exames_keju'] }],
        r: ['Fortalecer os arsenais locais', { exercito: 10, tesouro: 4 }],
      },
    },
  },
  // 31. A Fome de Guanzhong
  {
    id: 'fome_guanzhong',
    title: 'A Fome de Guanzhong',
    stages: {
      intro: {
        char: 'campones',
        prompt: 'Gafanhotos devoraram o trigo de Guanzhong antes da ceifa. As famílias abandonam as aldeias rumo às colinas.',
        l: ['Manter tributo da colheita', { tesouro: 12, povo: -14 }, { addFlags: ['fome_ativa'] }],
        r: ['Suspender taxas e abrir cofres', { povo: 14, tesouro: -12 }],
      },
      branchLeft: {
        char: 'chanceler',
        prompt: 'A miséria derruba a arrecadação em duas províncias inteiras e enche as estradas de mendigos.',
        l: ['Distribuir apenas mingau', { povo: 6, tesouro: -6 }],
        r: ['Trazer arroz pelo canal', { povo: 12, tesouro: -10 }, { removeFlags: ['fome_ativa'] }],
      },
      branchRight: {
        char: 'general',
        prompt: 'Soldados ajudam a limpar os campos e transportar sacas de farinha vindas dos armazéns do sul.',
        l: ['Usar somente civis pagos', { tesouro: -8, povo: 8 }],
        r: ['Unir tropas e camponeses', { povo: 12, exercito: 6, tesouro: -6 }],
      },
      climax: {
        char: 'astrologo',
        prompt: 'Os ventos de inverno afastam os gafanhotos e trazem neve espessa, promessa de solo úmido na primavera.',
        l: ['Realizar preces de gratidão', { ceu: 12, povo: 4 }],
        r: ['Doar sementes e arados', { povo: 14, tesouro: -8 }],
      },
      epilogue: {
        char: 'campones',
        prompt: 'As aldeias cantam novamente ao redor das fogueiras. O povo recorda o soberano que não fechou o celeiro.',
        l: ['Manter reserva estratégica', { povo: 10, tesouro: -4 }],
        r: ['Incentivar culturas resistentes', { tesouro: 10, povo: 6 }],
      },
    },
  },
  // 32. O Crepúsculo dos Tronos Regionais
  {
    id: 'crepusculo_regional',
    title: 'Os Tronos Regionais',
    stages: {
      intro: {
        char: 'chanceler',
        prompt: 'Com a corte envelhecida, governadores ricos negociam diretamente uns com os outros sem consultar Chang\'an.',
        l: ['Apenas exigir homenagem formal', { ceu: -6, tesouro: 8 }],
        r: ['Impor auditoria em cada região', { ceu: 12, exercito: -6, tesouro: 4 }],
      },
      branchLeft: {
        char: 'mercador',
        prompt: 'Moedas regionais de peso variado atrapalham as feiras e encarecem a seda em todo o império.',
        l: ['Aceitar as moedas diversas', { tesouro: 4, ceu: -6 }],
        r: ['Impor cunhagem única real', { tesouro: 10, ceu: 8 }],
      },
      branchRight: {
        char: 'general',
        prompt: 'Dois governadores protestam enviando tropas para exercícios perto da divisa imperial.',
        l: ['Recuar para evitar batalha', { exercito: -8, povo: 6 }],
        r: ['Mostrar força com parada real', { exercito: 12, tesouro: -8 }],
      },
      climax: {
        char: 'imperatriz',
        prompt: 'O grande banquete do equinócio reúne todos os governadores sob um único teto iluminado por mil velas.',
        l: ['Garantir autonomia moderada', { povo: 10, tesouro: 6, ceu: -4 }],
        r: ['Renovar o juramento ao Céu', { ceu: 14, exercito: 6 }],
      },
      epilogue: {
        char: 'astrologo',
        prompt: 'O brilho dourado da dinastia Tang ainda ilumina as torres, aguardando a próxima virada do ciclo celeste.',
        l: ['Registrar o esplendor nos anais', { ceu: 12, povo: 4 }],
        r: ['Reforçar os muros da capital', { exercito: 10, tesouro: 4 }],
      },
    },
  },
  // 33. Os Enviados Kentōshi do Japão
  {
    id: 'kentoshi_japao',
    title: 'Os Enviados Kentōshi do Japão',
    weight: 1.4,
    stages: {
      intro: {
        char: 'emissario',
        prompt: 'Uma frota diplomática japonesa (Kentōshi) desembarca em Yangzhou trazendo estudantes, monges e pintores rumo a Chang\'an.',
        l: ['Restringir sua permanência', { tesouro: 6, ceu: -4, exercito: 4 }],
        r: ['Acolhê-los na Academia Hanlin', { ceu: 12, tesouro: -8, povo: 6 }],
      },
      branchLeft: {
        char: 'chanceler',
        prompt: 'Os estudiosos japoneses copiam avidamente nosso código jurídico e a planta simétrica da capital para levá-los à sua ilha.',
        l: ['Vedar o acesso aos mapas', { exercito: 6, ceu: -4 }],
        r: ['Partilhar o código e as leis', { ceu: 12, povo: 6, tesouro: -4 }],
      },
      branchRight: {
        char: 'imperatriz',
        prompt: 'O monge Jianzhen oferece-se para cruzar o mar tempestuoso até o Japão levando sutras, medicina e arquitetura budista.',
        l: ['Reter o mestre em Chang\'an', { ceu: 8, povo: 4 }],
        r: ['Apoiar a missão marítima', { ceu: 14, tesouro: -8, povo: 6 }],
      },
      climax: {
        char: 'mercador',
        prompt: 'Em agradecimento, a corte de Nara envia sedas cruas, prata japonesa e espelhos trabalhados para os armazéns imperiais.',
        l: ['Cobrar tributo sobre a prata', { tesouro: 14, povo: -4 }],
        r: ['Firmar comércio marítimo livre', { tesouro: 12, povo: 10, ceu: 6 }],
      },
      epilogue: {
        char: 'astrologo',
        prompt: 'Do outro lado do oceano, templos e cidades erguem-se à semelhança de Chang\'an, levando o esplendor Tang além do horizonte.',
        l: ['Celebrar com poemas da corte', { ceu: 12, povo: 8 }],
        r: ['Fortificar os portos do leste', { exercito: 10, tesouro: 4 }],
      },
    },
  },
  // 34. A Aliança com Silla na Coreia
  {
    id: 'silla_coreia',
    title: 'A Aliança com Silla na Coreia',
    weight: 1.4,
    stages: {
      intro: {
        char: 'emissario',
        prompt: 'O reino coreano de Silla pede apoio naval e militar contra seus rivais Baekje e Goguryeo, prometendo aliança perpétua.',
        l: ['Enviar frota ao Mar Amarelo', { exercito: 10, tesouro: -12, ceu: 6 }],
        r: ['Atuar apenas como mediador', { ceu: 8, tesouro: 4, exercito: -4 }],
      },
      branchLeft: {
        char: 'general',
        prompt: 'Nossas armadas desembarcam com sucesso, mas generais propõem anexar toda a península em vez de entregá-la a Silla.',
        l: ['Tentar governar a península', { exercito: -6, tesouro: -10, ceu: 6 }],
        r: ['Cumprir o tratado com Silla', { ceu: 12, exercito: 8, tesouro: -4 }],
      },
      branchRight: {
        char: 'chanceler',
        prompt: 'Príncipes coreanos chegam a Chang\'an como reféns de honra e estudantes dos clássicos confucionistas nos exames Keju.',
        l: ['Exigir tributo militar anual', { exercito: 8, tesouro: 6, povo: -4 }],
        r: ['Abrir os exames aos coreanos', { ceu: 12, povo: 8, tesouro: -4 }],
      },
      climax: {
        char: 'mercador',
        prompt: 'Com a península unificada e pacificada, mercadores de Silla criam colônias comerciais prósperas nos portos de Shandong.',
        l: ['Fiscalizar cada navio estrangeiro', { tesouro: 10, exercito: 6 }],
        r: ['Conceder privilégios aos bairros', { tesouro: 14, povo: 8, ceu: 6 }],
      },
      epilogue: {
        char: 'emissario',
        prompt: 'O comércio entre China, Coreia e Japão floresce em segurança, guiado pelas cartas marítimas dos navegadores de Silla.',
        l: ['Expandir a marinha imperial', { exercito: 10, tesouro: -6 }],
        r: ['Celebrar a paz dos Três Reinos', { povo: 12, ceu: 10 }],
      },
    },
  },
  // 35. As Montanhas do Império Tubo (Tibete)
  {
    id: 'imperio_tubo',
    title: 'As Montanhas do Império Tubo',
    weight: 1.4,
    stages: {
      intro: {
        char: 'general',
        prompt: 'Guerreiros do poderoso Império Tibetano (Tubo) descem dos altiplanos e pressionam nossos fortes no Corredor de Hexi.',
        l: ['Contra-atacar nas montanhas', { exercito: 10, tesouro: -12, povo: -4 }, { addFlags: ['guerra_norte'] }],
        r: ['Propor audiência diplomática', { ceu: 8, tesouro: -6, exercito: -4 }],
      },
      branchLeft: {
        char: 'general',
        prompt: 'A muralha de pedra dos tibetanos resiste às flechas, e a neve precoce bloqueia nossas carroças de suprimento nos passos.',
        l: ['Manter o cerco até a primavera', { exercito: -6, tesouro: -10, povo: -6 }],
        r: ['Firmar trégua pelos oásis', { povo: 8, tesouro: 4, ceu: 4 }],
      },
      branchRight: {
        char: 'emissario',
        prompt: 'O chanceler tibetano propõe um tratado gravado em pilar bilíngue, com fronteira fixa e grandes feiras de chá por cavalos.',
        l: ['Exigir o controle dos oásis', { ceu: 8, exercito: 6, tesouro: -4 }],
        r: ['Aceitar a divisa dos picos', { povo: 10, ceu: 10, tesouro: 6 }],
      },
      climax: {
        char: 'chanceler',
        prompt: 'Sacerdotes de Chang\'an e de Lhasa reúnem-se para jurar solenemente o tratado de amizade entre tio e sobrinho.',
        l: ['Reforçar fortes por precaução', { exercito: 10, tesouro: -6 }],
        r: ['Erguer o pilar bilíngue da paz', { ceu: 14, povo: 10, tesouro: -4 }],
      },
      epilogue: {
        char: 'mercador',
        prompt: 'Caravanas de iaques e mulas retomam a rota das alturas, levando tijolos de chá prensado e seda de Sichuan.',
        l: ['Garantir impostos nas feiras', { tesouro: 12, povo: -4 }],
        r: ['Proteger a fraternidade das serras', { povo: 10, ceu: 8 }],
      },
    },
  },
  // 36. O Protetorado de Annam (Vietnã)
  {
    id: 'protetorado_annam',
    title: 'O Protetorado de Annam',
    weight: 1.35,
    stages: {
      intro: {
        char: 'emissario',
        prompt: 'No Protetorado de Annam, no Vietnã, chefes locais contestam os tributos de pérolas e madeira aromática enviados a Cantão.',
        l: ['Impor autoridade com tropas', { exercito: 8, tesouro: -8, povo: -6 }],
        r: ['Negociar cotas com os anciãos', { povo: 10, tesouro: -4, ceu: 6 }],
      },
      branchLeft: {
        char: 'general',
        prompt: 'A resistência fluvial refugia-se nos mangues do sul; piratas dos mares tropicais aproveitam para atacar juncos mercantes.',
        l: ['Patrulhar toda a costa sul', { exercito: 10, tesouro: -10, povo: 4 }],
        r: ['Armar milícias locais leais', { exercito: 6, tesouro: -4, povo: 4 }],
      },
      branchRight: {
        char: 'mercador',
        prompt: 'O porto de Giao Châu atrai navios árabes, indianos e persas carregados de especiarias, vidro e incenso precioso.',
        l: ['Centralizar o lucro em Cantão', { tesouro: 12, povo: -6 }],
        r: ['Isentar feiras do delta', { tesouro: 10, povo: 10, ceu: 4 }],
      },
      climax: {
        char: 'chanceler',
        prompt: 'A corte decide se Annam deve ser governado como fronteira militar ou como entreposto autônomo dos Mares do Sul.',
        l: ['Fortalecer a guarnição Tang', { exercito: 12, tesouro: -6, ceu: 4 }],
        r: ['Conceder autonomia comercial', { tesouro: 14, povo: 10, ceu: 6 }],
      },
      epilogue: {
        char: 'campones',
        prompt: 'Os arrozais do sul verdejam sob as monções, e os navios de especiarias chegam pontualmente às docas imperiais.',
        l: ['Armazenar excedentes nos portos', { povo: 10, tesouro: 6 }],
        r: ['Aprofundar as leis de navegação', { tesouro: 10, ceu: 8 }],
      },
    },
  },
];

export const TANG_DECK = buildDynastyDeck('tang', TANG_EVENTS);
