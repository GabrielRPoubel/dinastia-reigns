import { buildDynastyDeck } from './builder.js';

const MING_EVENTS = [
  // 1. A Frota do Tesouro de Zheng He
  {
    id: 'zheng_he',
    title: 'A Frota do Tesouro',
    weight: 1.5,
    stages: {
      intro: {
        id: 'ming_zheng_he_1',
        char: 'eunuco',
        prompt: 'O almirante Zheng He apresenta planos de navios-tesouro de nove mastros para levar o nome Ming até a Arábia e a África.',
        l: ['Guardar a prata nos cofres', { tesouro: 10, ceu: -6, exercito: 4 }],
        r: ['Lançar a Frota do Tesouro', { tesouro: -16, ceu: 12, exercito: 8 }],
      },
      branchLeft: {
        id: 'ming_zheng_he_2',
        char: 'mercador',
        prompt: 'Sem esquadra imperial, reinos do sul cobram tributos mais altos de nossos juncos mercantes nos estreitos.',
        l: ['Reduzir o comércio externo', { tesouro: -6, ceu: -4 }],
        r: ['Despachar esquadra menor', { tesouro: -10, ceu: 10, exercito: 6 }],
      },
      branchRight: {
        id: 'ming_zheng_he_2b',
        char: 'mercador',
        prompt: 'Cartas de Calecute e Ormuz confirmam o espanto dos sultões diante dos gigantescos mastros Ming após uma tormenta.',
        l: ['Ordenar regresso cauteloso', { tesouro: -4, povo: 8 }],
        r: ['Autorizar reparos e seguir', { tesouro: -12, ceu: 10, exercito: 6 }],
      },
      climax: {
        id: 'ming_zheng_he_3',
        char: 'eunuco',
        prompt: 'A frota ancora sob aclamação trazendo marfim, girafas, mapas estelares e enviados de trinta reinos distantes.',
        l: ['Encerrar viagens no auge', { tesouro: 16, povo: 8, ceu: 6 }, { addFlags: ['frota_tesouro'] }],
        r: ['Consagrar rotas oceânicas', { tesouro: 12, ceu: 14, exercito: 6 }, { addFlags: ['frota_tesouro'] }],
      },
      epilogue: {
        char: 'chanceler',
        prompt: 'Ministros confucionistas debatem o custo das grandes naus frente às muralhas do norte. O que priorizar?',
        l: ['Preservar os estaleiros', { tesouro: 10, exercito: 6 }],
        r: ['Arquivar mapas e poupar prata', { tesouro: 12, ceu: 4 }],
      },
    },
  },
  // 2. A Construção da Cidade Proibida
  {
    id: 'cidade_proibida',
    title: 'A Cidade Proibida',
    stages: {
      intro: {
        char: 'chanceler',
        prompt: 'Arquitetos propõem erguer um palácio em laca vermelha e mármore branco, alinhado exatamente à Estrela Polar.',
        l: ['Reformar o palácio antigo', { povo: 8, tesouro: 8, ceu: -6 }],
        r: ['Erguer a Cidade Proibida', { ceu: 16, tesouro: -16, povo: -6 }, { addFlags: ['cidade_proibida'] }],
      },
      branchLeft: {
        char: 'astrologo',
        prompt: 'Astrólogos insistem que o trono precisa de orientação celeste perfeita para consolidar o novo século.',
        l: ['Fazer apenas ajustes simples', { ceu: 6, tesouro: 4 }],
        r: ['Iniciar o eixo sagrado norte-sul', { ceu: 14, tesouro: -12 }, { addFlags: ['cidade_proibida'] }],
      },
      branchRight: {
        char: 'campones',
        prompt: 'Troncos gigantes de nanmu são arrastados pelo gelo desde as montanhas do sul; operários pedem melhores rações.',
        l: ['Forçar o prazo inaugural', { ceu: 8, povo: -10 }],
        r: ['Enviar peles e arroz extra', { povo: 12, tesouro: -10 }],
      },
      climax: {
        char: 'imperatriz',
        prompt: 'As telhas amarelas brilham ao sol de inverno no dia da abertura. Todos os embaixadores curvam-se diante do portão.',
        l: ['Consagrar em silêncio ritual', { ceu: 14, tesouro: -4 }],
        r: ['Celebrar grande audiência', { ceu: 12, povo: 8, exercito: 6 }],
      },
      epilogue: {
        char: 'chanceler',
        prompt: 'Nove mil salões agora guardam o coração simbólico do império em paz.',
        l: ['Reforçar guarda dos fossos', { exercito: 10, tesouro: -4 }],
        r: ['Abrir pátio às cerimônias', { ceu: 12, povo: 4 }],
      },
    },
  },
  // 3. Os Piratas Wokou na Costa
  {
    id: 'piratas_wokou',
    title: 'Os Piratas Wokou',
    stages: {
      intro: {
        char: 'general',
        prompt: 'Corsários Wokou saqueiam aldeias costeiras de Fujian e Zhejiang durante as noites sem lua.',
        l: ['Proibir o comércio marítimo', { tesouro: -12, povo: -6, exercito: 8 }],
        r: ['Armar patrulhas navais', { exercito: 12, povo: 8, tesouro: -12 }],
      },
      branchLeft: {
        char: 'mercador',
        prompt: 'A proibição deixa pescadores sem sustento e transforma mercadores honestos em contrabandistas armados.',
        l: ['Apertar fiscalização costeira', { exercito: 8, povo: -8 }],
        r: ['Reabrir portos sob licença', { tesouro: 12, povo: 8 }],
      },
      branchRight: {
        char: 'general',
        prompt: 'O general Qi Jiguang treina esquadrões em formação de bambu e lanças para enfrentar os piratas nos arrozais.',
        l: ['Defender só fortalezas', { exercito: 8, povo: -4 }],
        r: ['Marchar sobre o litoral', { exercito: 14, tesouro: -8, povo: 8 }],
      },
      climax: {
        char: 'general',
        prompt: 'Numa emboscada ao amanhecer, nossos navios e tropas terrestres desmantelam a maior base pirata.',
        l: ['Executar todos os capturados', { exercito: 10, ceu: 4, povo: -6 }],
        r: ['Poupar os recrutados forçados', { povo: 12, ceu: 8 }],
      },
      epilogue: {
        char: 'mercador',
        prompt: 'A costa volta a dormir tranquila e os sinos das vilas pesqueiras anunciam fartura.',
        l: ['Manter patrulhas fixas', { exercito: 10, tesouro: -4 }],
        r: ['Reduzir taxa sobre pescado', { povo: 12, tesouro: 4 }],
      },
    },
  },
  // 4. O Tribunal Secreto Dongchang
  {
    id: 'dongchang',
    title: 'O Tribunal Dongchang',
    stages: {
      intro: {
        char: 'eunuco',
        prompt: 'O Depósito Oriental oferece vigiar secretamente magistrados suspeitos de desviar impostos de seda e porcelana.',
        l: ['Confiar nos censores reais', { ceu: 10, tesouro: -6 }],
        r: ['Expandir o tribunal Dongchang', { tesouro: 14, povo: -10, ceu: -8 }, { addFlags: ['eunucos_fortes'] }],
      },
      branchLeft: {
        char: 'chanceler',
        prompt: 'Os censores oficiais entregam relatórios francos mas lentos; enquanto isso, duas prefeituras ocultam grãos.',
        l: ['Dar mais prazo aos censores', { ceu: 8, tesouro: -4 }],
        r: ['Criar auditoria surpresa', { tesouro: 12, ceu: 6 }],
      },
      branchRight: {
        char: 'chanceler',
        prompt: 'A rede de espiões traz prata confiscada, mas ministros honestos temem falar em voz alta nas audiências.',
        l: ['Manter o medo como disciplina', { tesouro: 14, povo: -10, ceu: -8 }],
        r: ['Exigir provas em tribunal aberto', { ceu: 12, povo: 8 }],
      },
      climax: {
        char: 'imperatriz',
        prompt: 'Um ministro íntegro é acusado anonimamente por um agente Dongchang. Todos olham para o seu selo.',
        l: ['Afastá-lo sem julgamento', { exercito: 6, ceu: -12 }],
        r: ['Inocentar após ouvir a corte', { ceu: 14, povo: 10 }, { removeFlags: ['eunucos_fortes'] }],
      },
      epilogue: {
        char: 'chanceler',
        prompt: 'O equilíbrio entre justiça transparente e vigilância firme marca o clima dos corredores de laca.',
        l: ['Limitar poderes secretos', { ceu: 12, povo: 6 }],
        r: ['Rever contas com rigor', { tesouro: 12, ceu: 4 }],
      },
    },
  },
  // 5. A Porcelana Azul de Jingdezhen
  {
    id: 'jingdezhen',
    title: 'A Porcelana de Jingdezhen',
    stages: {
      intro: {
        char: 'mercador',
        prompt: 'Os fornos de Jingdezhen dominaram o azul-cobalto Qinghua. Navios estrangeiros pagam o dobro por cada vaso.',
        l: ['Guardar peças para o palácio', { ceu: 10, tesouro: -4 }],
        r: ['Exportar lotes ao ocidente', { tesouro: 16, povo: 6 }],
      },
      branchLeft: {
        char: 'eunuco',
        prompt: 'A corte encomenda dez mil taças para banquetes imperiais, mas os oleiros reclamam falta de cobalto azul.',
        l: ['Usar pigmento local mais claro', { tesouro: 6, ceu: -2 }],
        r: ['Importar azul persa puro', { tesouro: -10, ceu: 12 }],
      },
      branchRight: {
        char: 'emissario',
        prompt: 'Monarcas da Europa e do Oriente Médio encomendam jarros com dragões e nuvens em azul profundo.',
        l: ['Manter produção seletiva', { ceu: 10, tesouro: 8 }],
        r: ['Multiplicar fornos oficiais', { tesouro: 16, povo: 8, ceu: -4 }],
      },
      climax: {
        char: 'campones',
        prompt: 'As oficinas empregam metade da cidade; artesãos pedem escolas para evitar a quebra de peças raras.',
        l: ['Descontar peças quebradas', { tesouro: 10, povo: -8 }],
        r: ['Financiar guilda de mestres', { povo: 12, ceu: 6, tesouro: -6 }],
      },
      epilogue: {
        char: 'mercador',
        prompt: 'O azul e branco Qinghua torna-se a imagem mais admirada da China nos quatro cantos da Terra.',
        l: ['Gravar marca da dinastia', { ceu: 10, tesouro: 6 }],
        r: ['Abrir museu de peças raras', { ceu: 12, povo: 4 }],
      },
    },
  },
  // 6. A Enciclopédia de Yongle
  {
    id: 'yongle_enciclopedia',
    title: 'A Enciclopédia Yongle',
    stages: {
      intro: {
        char: 'astrologo',
        prompt: 'Dois mil sábios propõem compilar todo o conhecimento humano em uma enciclopédia de onze mil volumes.',
        l: ['Copiar apenas clássicos', { tesouro: 8, ceu: -4 }],
        r: ['Encomendar a grande obra', { ceu: 14, povo: 6, tesouro: -12 }],
      },
      branchLeft: {
        char: 'chanceler',
        prompt: 'Um incêndio num arquivo provincial destruiu tratados antigos de hidráulica. Sábios lamentam não haver cópias.',
        l: ['Recompor de memória', { ceu: 4, tesouro: 4 }],
        r: ['Aprovar cópia enciclopédica', { ceu: 12, tesouro: -10 }],
      },
      branchRight: {
        char: 'chanceler',
        prompt: 'Escribas usam tinta dourada e papel resistente; a obra cataloga astronomia, medicina, agricultura e poesia.',
        l: ['Guardar exemplar único', { ceu: 10, tesouro: 4 }],
        r: ['Produzir segunda cópia segura', { ceu: 12, tesouro: -10 }],
      },
      climax: {
        char: 'astrologo',
        prompt: 'No solstício, os últimos volumes são amarrados em brocado amarelo e apresentados diante do Trono.',
        l: ['Selar no pavilhão real', { ceu: 12, exercito: 4 }],
        r: ['Permitir consulta aos exames', { povo: 12, ceu: 8 }],
      },
      epilogue: {
        char: 'chanceler',
        prompt: 'A grande enciclopédia preserva milênios de saber como farol imortal da dinastia Ming.',
        l: ['Premiar os compiladores', { ceu: 10, tesouro: -4 }],
        r: ['Revisar verbetes a cada década', { povo: 8, ceu: 8 }],
      },
    },
  },
  // 7. A Mudança da Capital para Pequim
  {
    id: 'mudanca_pequim',
    title: 'A Capital do Norte',
    stages: {
      intro: {
        char: 'chanceler',
        prompt: 'Vossa Majestade vigia as estepes mais de perto se transferir a capital de Nanjing para Pequim, apesar da distância do arroz.',
        l: ['Manter corte rica em Nanjing', { tesouro: 10, povo: 6, exercito: -6 }],
        r: ['Transferir capital a Pequim', { exercito: 12, tesouro: -14, ceu: 8 }],
      },
      branchLeft: {
        char: 'general',
        prompt: 'Cavaleiros do norte rondam perto demais enquanto as ordens demoram semanas para vir do sul.',
        l: ['Nomear vice-rei no norte', { exercito: 8, ceu: -4 }],
        r: ['Reconsiderar ida para o norte', { exercito: 10, tesouro: -8 }],
      },
      branchRight: {
        char: 'mercador',
        prompt: 'Caravanas e barcas precisam levar toneladas de trigo do sul até Pequim antes que os canais congelem.',
        l: ['Contratar fretes privados', { tesouro: -8, povo: 6 }],
        r: ['Reabrir o Grande Canal', { povo: 10, tesouro: -10, exercito: 4 }],
      },
      climax: {
        char: 'imperatriz',
        prompt: 'A corte se estabelece na imponente cidade do norte, frente às montanhas guardadas pelos generais.',
        l: ['Manter ministério gêmeo no sul', { ceu: 10, povo: 8 }],
        r: ['Centralizar tudo em Pequim', { exercito: 12, tesouro: 6 }],
      },
      epilogue: {
        char: 'general',
        prompt: 'O imperador vigia pessoalmente a porta norte do império, inspirando respeito nas fronteiras.',
        l: ['Fortalecer celeiros de inverno', { povo: 10, exercito: 6 }],
        r: ['Consolidar estradas imperiais', { tesouro: 10, exercito: 4 }],
      },
    },
  },
  // 8. A Reconstrução da Grande Muralha em Pedra
  {
    id: 'muralha_pedra',
    title: 'A Muralha de Pedra',
    stages: {
      intro: {
        char: 'general',
        prompt: 'Os velhos trechos de terra batida ruíram nas chuvas. Propomos reconstruir a Grande Muralha inteira em tijolo e pedra.',
        l: ['Manter vigias leves a cavalo', { tesouro: 10, exercito: -8 }],
        r: ['Erguer Muralha de Pedra', { exercito: 14, tesouro: -16, povo: -6 }, { addFlags: ['muralha_erguida'] }],
      },
      branchLeft: {
        char: 'emissario',
        prompt: 'Incursões velozes cruzam as fendas antigas da serra durante o outono e saqueiam pastagens.',
        l: ['Pagar trégua anual', { tesouro: -10, exercito: -4 }],
        r: ['Reforçar os passos principais', { exercito: 12, tesouro: -10 }, { addFlags: ['muralha_erguida'] }],
      },
      branchRight: {
        char: 'campones',
        prompt: 'Pedreiros trabalham no frio intenso moldando tijolos marcados com seus nomes para garantir qualidade.',
        l: ['Exigir cotas rígidas', { exercito: 10, povo: -10 }],
        r: ['Pagar bônus e agasalhos', { povo: 12, tesouro: -10 }],
      },
      climax: {
        char: 'general',
        prompt: 'As torres de sinalização erguem-se serpenteando os picos nevados. Um único fogo avisa toda a guarnição.',
        l: ['Posicionar canhões nos passos', { exercito: 14, tesouro: -6 }],
        r: ['Abrir portões de comércio', { tesouro: 12, povo: 8 }],
      },
      epilogue: {
        char: 'chanceler',
        prompt: 'A muralha de pedra torna-se prodígio eterno visível até das nuvens mais altas.',
        l: ['Registrar custo nos anais', { ceu: 8, tesouro: 4 }],
        r: ['Honrar os pedreiros anônimos', { povo: 12, ceu: 8 }],
      },
    },
  },
  // 9. O Decreto de Proibição Marítima Haijin
  {
    id: 'haijin',
    title: 'O Decreto Haijin',
    stages: {
      intro: {
        char: 'chanceler',
        prompt: 'Conselheiros recomendam proibir o comércio privado em alto-mar para evitar pirataria e controlar o fluxo de prata.',
        l: ['Permitir rotas abertas reguladas', { tesouro: 12, povo: 8, exercito: -4 }],
        r: ['Promulgar a proibição Haijin', { exercito: 8, ceu: 6, tesouro: -12 }],
      },
      branchLeft: {
        char: 'general',
        prompt: 'Os portos cheios exigem escoltas fortes contra bandos estrangeiros que rondam as enseadas.',
        l: ['Cobrar taxa naval de apoio', { tesouro: 10, povo: -4 }],
        r: ['Construir fortes costeiros', { exercito: 12, tesouro: -8 }],
      },
      branchRight: {
        char: 'campones',
        prompt: 'Cidades costeiras inteiras ficam sem peixe e trabalho; famílias pedem permissão para ao menos pescar perto da praia.',
        l: ['Manter fechamento total', { exercito: 8, povo: -10 }],
        r: ['Liberar barcos pequenos', { povo: 12, tesouro: 4 }],
      },
      climax: {
        char: 'mercador',
        prompt: 'Contrabandistas vendem seda a preços clandestinos nas ilhas do sul enquanto a coroa perde tributos.',
        l: ['Reforçar bloqueio naval', { exercito: 10, tesouro: -8 }],
        r: ['Legalizar e tributar o comércio', { tesouro: 16, povo: 10 }],
      },
      epilogue: {
        char: 'chanceler',
        prompt: 'O debate entre fechar-se em segurança ou abrir velas ao mundo acompanha cada geração Ming.',
        l: ['Estabelecer porto único real', { tesouro: 12, ceu: 4 }],
        r: ['Confiar nos juncos licenciados', { povo: 10, tesouro: 8 }],
      },
    },
  },
  // 10. A Crise de Tumu nas Estepes
  {
    id: 'crise_tumu',
    title: 'A Crise de Tumu',
    stages: {
      intro: {
        char: 'eunuco',
        prompt: 'Eunucos exaltam uma marcha imperial pessoal contra os mongóis Oirat. O exército pede cautela na estação chuvosa.',
        l: ['Ouvir os generais e defender', { exercito: 10, povo: 6, tesouro: 6 }],
        r: ['Marcha rápida pela fronteira', { exercito: -10, ceu: -6, tesouro: -10 }],
      },
      branchLeft: {
        char: 'general',
        prompt: 'A postura defensiva segura as montanhas e força o inimigo a negociar sem arriscar a coroa.',
        l: ['Exigir tributo de cavalos', { exercito: 10, tesouro: 6 }],
        r: ['Firmar paz cautelosa', { povo: 10, ceu: 6 }],
      },
      branchRight: {
        char: 'general',
        prompt: 'Em Tumu, falta água e o acampamento foi cercado! O ministro Yu Qian organiza às pressas a defesa da capital.',
        l: ['Fortificar os portões de Pequim', { exercito: 12, povo: 8 }],
        r: ['Negociar resgate em prata', { tesouro: -14, ceu: -4 }],
      },
      climax: {
        char: 'chanceler',
        prompt: 'Graças à firmeza de Yu Qian, o cerco inimigo falha e o trono permanece intacto sob o Céu.',
        l: ['Elevar Yu Qian a chanceler', { ceu: 14, povo: 10 }],
        r: ['Reduzir o poder dos eunucos', { ceu: 12, exercito: 8 }, { removeFlags: ['eunucos_fortes'] }],
      },
      epilogue: {
        char: 'general',
        prompt: 'A lição de Tumu fica gravada nos anais: coragem sem logística põe o próprio império em perigo.',
        l: ['Reformar arsenais da capital', { exercito: 12, tesouro: -4 }],
        r: ['Consagrar paz nas fronteiras', { povo: 10, ceu: 6 }],
      },
    },
  },
  // 11. O Filósofo Wang Yangming
  {
    id: 'wang_yangming',
    title: 'A Sabedoria de Wang Yangming',
    stages: {
      intro: {
        char: 'astrologo',
        prompt: 'O filósofo e general Wang Yangming ensina que saber verdadeiro e ação justa são uma única coisa.',
        l: ['Seguir só livros antigos', { ceu: 8, povo: -4 }],
        r: ['Apoiar a nova escola da mente', { ceu: 14, povo: 8 }],
      },
      branchLeft: {
        char: 'chanceler',
        prompt: 'Jovens estudantes reclamam que apenas memorizar textos não os prepara para resolver crises reais.',
        l: ['Manter rigor memorístico', { ceu: 6, tesouro: 4 }],
        r: ['Incluir debates práticos', { povo: 10, ceu: 8 }],
      },
      branchRight: {
        char: 'general',
        prompt: 'Wang Yangming pacifica rebeliões nas montanhas unindo inteligência militar e clemência para camponeses.',
        l: ['Premiá-lo com título nobre', { ceu: 10, exercito: 8 }],
        r: ['Pedir reformas educacionais', { povo: 12, ceu: 10 }],
      },
      climax: {
        char: 'chanceler',
        prompt: 'Conservadores acusam sua filosofia de ousada demais, mas o povo admira a honestidade de seus discípulos.',
        l: ['Apenas recomendar prudência', { ceu: 8, tesouro: 4 }],
        r: ['Defender liberdade de ensino', { ceu: 12, povo: 12 }],
      },
      epilogue: {
        char: 'astrologo',
        prompt: 'O ensino de Wang Yangming ecoa por academias do sul e inspira gerações até além do mar.',
        l: ['Imprimir seus diálogos', { povo: 10, ceu: 8 }],
        r: ['Consagrar um altar em sua honra', { ceu: 12, povo: 4 }],
      },
    },
  },
  // 12. O Censo dos Registros Amarelos
  {
    id: 'registros_amarelos',
    title: 'Os Registros Amarelos',
    stages: {
      intro: {
        char: 'chanceler',
        prompt: 'Propõe-se mapear cada família e cada campo em grandes livros de capa amarela para evitar sonegação de terras.',
        l: ['Manter cadastros antigos', { tesouro: -4, povo: 6 }],
        r: ['Atualizar os Registros Amarelos', { tesouro: 12, ceu: 8, povo: -6 }],
      },
      branchLeft: {
        char: 'campones',
        prompt: 'Nobres empurraram impostos sobre lavradores pequenos, causando fuga das vilas rurais.',
        l: ['Exigir que fiquem na aldeia', { exercito: 6, povo: -8 }],
        r: ['Rever terras dos nobres', { povo: 12, tesouro: 8 }],
      },
      branchRight: {
        char: 'mercador',
        prompt: 'Os novos mapas revelam milhares de acres férteis que escapavam aos coletores há décadas.',
        l: ['Cobrar tributo retroativo', { tesouro: 16, povo: -10 }],
        r: ['Cobrar apenas daqui em diante', { tesouro: 12, povo: 8 }],
      },
      climax: {
        char: 'chanceler',
        prompt: 'Os volumes encadernados em amarelo enchem uma ilha-arquivo no meio do lago imperial.',
        l: ['Restringir acesso aos escribas', { ceu: 8, tesouro: 6 }],
        r: ['Permitir conferência local', { povo: 12, ceu: 6 }],
      },
      epilogue: {
        char: 'chanceler',
        prompt: 'A transparência nos livros estabiliza as finanças e reduz disputas de herança em todas as comarcas.',
        l: ['Rever mapas a cada dez anos', { ceu: 10, tesouro: 6 }],
        r: ['Premiar agrimensores exatos', { povo: 10, tesouro: 4 }],
      },
    },
  },
  // 13. A Reforma do Chicote Único de Zhang Juzheng
  {
    id: 'chicote_unico',
    title: 'A Reforma do Chicote Único',
    stages: {
      intro: {
        char: 'chanceler',
        prompt: 'O chanceler Zhang Juzheng sugere fundir todas as taxas e corveias em um único pagamento anual em prata.',
        l: ['Manter tributos em seda e arroz', { ceu: 6, tesouro: -4 }],
        r: ['Instituir o Chicote Único', { tesouro: 16, povo: 8 }],
      },
      branchLeft: {
        char: 'campones',
        prompt: 'Os lavradores reclamam das viagens obrigatórias para transportar grãos pesados e cumprir trabalho braçal.',
        l: ['Reduzir os dias de corveia', { povo: 8, tesouro: -4 }],
        r: ['Converter tudo em prata', { povo: 12, tesouro: 10 }],
      },
      branchRight: {
        char: 'mercador',
        prompt: 'A demanda por prata dispara e os galeões mercantes lotam os portos do sul trazendo barras reluzentes.',
        l: ['Taxar entrada da prata', { tesouro: 14, povo: -4 }],
        r: ['Incentivar feiras regionais', { tesouro: 12, povo: 10 }],
      },
      climax: {
        char: 'chanceler',
        prompt: 'Os cofres alcançam superávit suficiente para sustentar dez anos inteiros de governo!',
        l: ['Guardar em reserva estratégica', { tesouro: 16, ceu: 6 }],
        r: ['Usar em estradas e escolas', { povo: 14, ceu: 8 }],
      },
      epilogue: {
        char: 'chanceler',
        prompt: 'Zhang Juzheng consolida o equilíbrio fiscal mais admirado do final da era Ming.',
        l: ['Manter disciplina severa', { exercito: 8, tesouro: 8 }],
        r: ['Isentar pequenos após boas safras', { povo: 12, ceu: 6 }],
      },
    },
  },
  // 14. Os Navios de Prata de Macau
  {
    id: 'navios_macau',
    title: 'Os Navios de Prata de Macau',
    stages: {
      intro: {
        char: 'mercador',
        prompt: 'Navegadores portugueses ancorados em Macau trazem montanhas de prata do além-mar em troca de seda e porcelana.',
        l: ['Limitar visitas a uma vez ao ano', { ceu: 6, tesouro: -6 }],
        r: ['Autorizar entreposto em Macau', { tesouro: 16, povo: 6 }],
      },
      branchLeft: {
        char: 'emissario',
        prompt: 'Os forasteiros oferecem comprar mais prata e apresentar canhões de bronze mais precisos se ganharem porto fixo.',
        l: ['Recusar armas estrangeiras', { ceu: 10, exercito: -4 }],
        r: ['Trocar seda por prata e canhões', { exercito: 10, tesouro: 10 }],
      },
      branchRight: {
        char: 'general',
        prompt: 'A muralha de pedra separa o bairro estrangeiro da vila principal; oficiais pedem reforço de alfândega.',
        l: ['Cobrar aluguel mais alto', { tesouro: 14, ceu: -4 }],
        r: ['Manter juiz imperial no porto', { ceu: 10, exercito: 6 }],
      },
      climax: {
        char: 'mercador',
        prompt: 'O comércio de prata liga a Ásia às Américas e à Europa, inundando as oficinas de riqueza.',
        l: ['Centralizar a cunhagem', { tesouro: 14, ceu: 4 }],
        r: ['Reduzir taxas para mais giro', { povo: 12, tesouro: 10 }],
      },
      epilogue: {
        char: 'chanceler',
        prompt: 'Macau permanece janela serena entre dois mundos sob o olhar atento das autoridades de Cantão.',
        l: ['Manter limites bem claros', { ceu: 10, exercito: 4 }],
        r: ['Incentivar trocas de mapas', { ceu: 10, povo: 6 }],
      },
    },
  },
  // 15. O Astrônomo Jesuíta na Corte
  {
    id: 'astronomo_jesuita',
    title: 'O Astrônomo do Oeste',
    stages: {
      intro: {
        char: 'astrologo',
        prompt: 'Um sábio europeu vestido como letrado confucionista traz mapas do globo, relógios mecânicos e lunetas celestes.',
        l: ['Manter distância de forasteiros', { ceu: 8, tesouro: 4 }],
        r: ['Convidá-lo ao Observatório', { ceu: 12, tesouro: -6, povo: 6 }],
      },
      branchLeft: {
        char: 'astrologo',
        prompt: 'A previsão do último eclipse solar atrasou uma hora segundo as tabelas antigas, inquietando a corte.',
        l: ['Ignorar a pequena falha', { ceu: -8, tesouro: 4 }],
        r: ['Chamar o astrônomo estrangeiro', { ceu: 12, tesouro: -4 }],
      },
      branchRight: {
        char: 'chanceler',
        prompt: 'O visitante traduz tratados de geometria com mestres chineses e admira a profundidade da nossa filosofia.',
        l: ['Restringir às matemáticas', { ceu: 8, tesouro: 6 }],
        r: ['Imprimir mapas do novo mundo', { ceu: 12, povo: 8 }],
      },
      climax: {
        char: 'astrologo',
        prompt: 'Com a luneta e novos cálculos, o eclipse seguinte é previsto até o minuto exato diante de todos!',
        l: ['Revisar o calendário oficial', { ceu: 14, povo: 8 }, { addFlags: ['calendario_reformado'] }],
        r: ['Manter duas tabelas paralelas', { ceu: 8, tesouro: 6 }],
      },
      epilogue: {
        char: 'imperatriz',
        prompt: 'O diálogo entre o leste e o oeste produz sinos, esferas armilares e mapas admirados por séculos.',
        l: ['Guardar instrumentos no palácio', { ceu: 10, tesouro: 4 }],
        r: ['Ensinar jovens astrônomos', { povo: 10, ceu: 8 }],
      },
    },
  },
  // 16. A Campanha de Imjin na Coreia
  {
    id: 'campanha_imjin',
    title: 'A Defesa da Coreia',
    stages: {
      intro: {
        char: 'emissario',
        prompt: 'O rei aliado de Joseon pede socorro urgente contra uma invasão maciça de navios armados vindos do arquipélago.',
        l: ['Proteger só nossa fronteira', { tesouro: 10, ceu: -8, exercito: 4 }],
        r: ['Enviar exército em auxílio', { exercito: 12, tesouro: -14, ceu: 10 }],
      },
      branchLeft: {
        char: 'general',
        prompt: 'As chamas avançam perto do rio Yalu. Recusar ajuda ameaça trazer a guerra diretamente às nossas aldeias.',
        l: ['Fortalecer a margem do Yalu', { exercito: 10, tesouro: -8 }],
        r: ['Despachar tropas aliadas', { exercito: 12, tesouro: -10, ceu: 6 }],
      },
      branchRight: {
        char: 'general',
        prompt: 'Unidos aos navios-tartaruga aliados, nossas tropas e artilharia empurram os invasores de volta ao litoral.',
        l: ['Negociar trégua diplomática', { povo: 10, tesouro: 6 }],
        r: ['Combater até a retirada total', { exercito: 14, tesouro: -10, ceu: 8 }],
      },
      climax: {
        char: 'emissario',
        prompt: 'A península está salva! O rei de Joseon promete gratidão perpétua em nome de todas as futuras gerações.',
        l: ['Retirar tropas com honra', { povo: 12, tesouro: 8 }],
        r: ['Manter escolta naval conjunta', { exercito: 12, tesouro: -6 }],
      },
      epilogue: {
        char: 'chanceler',
        prompt: 'Embora o tesouro tenha sangrado, o prestígio Ming no mar oriental nunca brilhou tão alto.',
        l: ['Recolher impostos com cautela', { tesouro: 12, povo: 2 }],
        r: ['Honrar veteranos da campanha', { exercito: 12, povo: 6 }],
      },
    },
  },
  // 17. A Academia Donglin contra os Eunucos
  {
    id: 'academia_donglin',
    title: 'A Academia Donglin',
    stages: {
      intro: {
        char: 'chanceler',
        prompt: 'Sábios reunidos na Academia Donglin denunciam a corrupção da corte interna e clamam por virtude nos decretos.',
        l: ['Silenciar críticos da corte', { tesouro: 8, ceu: -10, povo: -6 }],
        r: ['Ouvir os apelos de Donglin', { ceu: 14, povo: 10, tesouro: -4 }],
      },
      branchLeft: {
        char: 'eunuco',
        prompt: 'Fechar a academia apenas multiplicou cartas clandestinas lidas por estudantes em todo o vale do Yangtzé.',
        l: ['Aumentar patrulha contra livros', { exercito: 8, povo: -8 }],
        r: ['Reabrir sob moderação', { ceu: 10, povo: 8 }],
      },
      branchRight: {
        char: 'eunuco',
        prompt: 'Chefes eunucos exigem punição aos mestres Donglin, acusando-os de minar a autoridade sagrada do trono.',
        l: ['Ceder parcialmente aos eunucos', { tesouro: 10, ceu: -8 }],
        r: ['Proteger os mestres leais', { ceu: 12, povo: 10 }, { removeFlags: ['eunucos_fortes'] }],
      },
      climax: {
        char: 'imperatriz',
        prompt: 'Os sinos da academia tocam ao amanhecer pedindo honestidade fiscal e atenção à fome nas aldeias.',
        l: ['Criar tribunal anticorrupção', { ceu: 14, povo: 10, tesouro: 4 }],
        r: ['Exigir trégua entre facções', { ceu: 8, exercito: 8 }],
      },
      epilogue: {
        char: 'chanceler',
        prompt: 'A coragem moral dos mestres Donglin torna-se símbolo eterno de consciência cívica na corte.',
        l: ['Convidar jovens graduados', { ceu: 10, povo: 8 }],
        r: ['Equilibrar vozes no conselho', { tesouro: 8, ceu: 6 }],
      },
    },
  },
  // 18. Os Jardins de Suzhou e a Seda
  {
    id: 'jardins_suzhou',
    title: 'Os Jardins de Suzhou',
    stages: {
      intro: {
        char: 'imperatriz',
        prompt: 'Em Suzhou, canais serenos cercam jardins de pedra e oficinas de seda bordada consideradas as mais finas do império.',
        l: ['Aumentar impostos sobre brocados', { tesouro: 14, povo: -8 }],
        r: ['Fomentar arte e teares livres', { povo: 12, tesouro: 8, ceu: 6 }],
      },
      branchLeft: {
        char: 'mercador',
        prompt: 'As taxas altas encarecem os rolos e ameaçam fechar oficinas de bordado em famílias tradicionais.',
        l: ['Manter taxa apenas em ouro', { tesouro: 8, povo: -6 }],
        r: ['Conceder alívio sazonal', { povo: 12, tesouro: -4 }],
      },
      branchRight: {
        char: 'campones',
        prompt: 'Com mais teares girando, lavradores do campo vendem casulos de bicho-da-seda por bom preço.',
        l: ['Tabelar preço do casulo', { tesouro: 10, povo: -4 }],
        r: ['Incentivar cooperativas rurais', { povo: 14, tesouro: 6 }],
      },
      climax: {
        char: 'imperatriz',
        prompt: 'Mestres jardineiros desenham um pequeno pavilhão de bambu e lótus como presente simbólico ao palácio.',
        l: ['Acolher o estilo na capital', { ceu: 12, tesouro: -6 }],
        r: ['Preservar em Suzhou aberto', { povo: 12, ceu: 8 }],
      },
      epilogue: {
        char: 'mercador',
        prompt: 'Suzhou floresce como paraíso terrestre de sedas, versos e águas tranquilas.',
        l: ['Exportar lotes pelo mar', { tesouro: 14, povo: 4 }],
        r: ['Proteger bosques de amoreira', { povo: 10, ceu: 6 }],
      },
    },
  },
  // 19. O Herbário de Li Shizhen
  {
    id: 'li_shizhen',
    title: 'O Herbário de Li Shizhen',
    stages: {
      intro: {
        char: 'astrologo',
        prompt: 'O médico Li Shizhen percorreu montanhas por trinta anos catalogando quase duas mil plantas, raízes e minerais curativos.',
        l: ['Confiar nos manuais antigos', { tesouro: 6, ceu: 2 }],
        r: ['Imprimir o Grande Herbário', { povo: 14, ceu: 10, tesouro: -10 }],
      },
      branchLeft: {
        char: 'campones',
        prompt: 'Receitas antigas confundem ervas venenosas com medicinais e preocupam famílias das vilas serranas.',
        l: ['Apenas emitir aviso verbal', { povo: -2, tesouro: 4 }],
        r: ['Solicitar revisão a Li Shizhen', { povo: 12, ceu: 8 }],
      },
      branchRight: {
        char: 'mercador',
        prompt: 'Boticários disputam os exemplares ilustrados com gravuras minuciosas de cada folha e flor.',
        l: ['Reservar cópias às farmácias', { tesouro: 10, povo: 6 }],
        r: ['Distribuir a cada condado', { povo: 14, tesouro: -6 }],
      },
      climax: {
        char: 'astrologo',
        prompt: 'Li Shizhen desmente mitos de poções de mercúrio perigosas e defende remédios naturais seguros.',
        l: ['Proibir alquimia tóxica', { ceu: 12, povo: 10 }],
        r: ['Deixar escolha aos mestres', { ceu: 6, tesouro: 6 }],
      },
      epilogue: {
        char: 'campones',
        prompt: 'O Grande Herbário torna-se tesouro médico lido do rio Amarelo até as ilhas distantes.',
        l: ['Plantar jardins medicinais', { povo: 12, tesouro: -4 }],
        r: ['Honrar o mestre nos anais', { ceu: 12, povo: 4 }],
      },
    },
  },
  // 20. O Romance dos Portos do Sul
  {
    id: 'romance_portos',
    title: 'Os Grandes Romances',
    stages: {
      intro: {
        char: 'imperatriz',
        prompt: 'Impressoras populares lançam grandes romances de aventura e amizade que conquistam todas as casas de chá.',
        l: ['Restringir só a livros sérios', { ceu: 8, povo: -8 }],
        r: ['Incentivar a leitura popular', { povo: 14, tesouro: 6 }],
      },
      branchLeft: {
        char: 'chanceler',
        prompt: 'Os livreiros vendem cópias clandestinas sob o balcão e ironizam a proibição excessiva da corte.',
        l: ['Aumentar multas nas bancas', { tesouro: 8, povo: -8 }],
        r: ['Relaxar a regra com selo leve', { povo: 10, tesouro: 6 }],
      },
      branchRight: {
        char: 'mercador',
        prompt: 'A febre dos livros impulsiona o comércio de papel fino, tinta e oficinas de gravação em madeira.',
        l: ['Taxar impressão de ficção', { tesouro: 12, povo: -4 }],
        r: ['Apoiar feiras literárias', { povo: 12, tesouro: 8 }],
      },
      climax: {
        char: 'astrologo',
        prompt: 'Os romances trazem lições de lealdade, coragem e compaixão que emocionam até os guardas das muralhas.',
        l: ['Registrar melhores títulos', { ceu: 10, povo: 8 }],
        r: ['Permitir teatro baseado neles', { povo: 14, tesouro: 4 }],
      },
      epilogue: {
        char: 'imperatriz',
        prompt: 'As quatro grandes histórias da época tornam-se memória afetiva eterna do povo chinês.',
        l: ['Doar coleções a escolas', { ceu: 10, povo: 8 }],
        r: ['Preservar gravuras originais', { tesouro: 8, ceu: 6 }],
      },
    },
  },
  // 21. A Dragagem do Grande Canal
  {
    id: 'dragagem_canal',
    title: 'A Dragagem do Canal',
    stages: {
      intro: {
        char: 'campones',
        prompt: 'A lama acumulada no Grande Canal trava as barcas de grãos para Pequim. Precisamos dragar trechos inteiros.',
        l: ['Esperar a cheia natural', { tesouro: 8, povo: -8 }],
        r: ['Mobilizar dragagem imediata', { povo: 10, tesouro: -12, exercito: 4 }, { addFlags: ['diques_reforcados'] }],
      },
      branchLeft: {
        char: 'general',
        prompt: 'As barcas paradas atrasam o abastecimento de inverno das guarnições do norte.',
        l: ['Usar transporte por terra', { tesouro: -10, exercito: 4 }],
        r: ['Abrir frente de dragagem', { povo: 10, tesouro: -8 }],
      },
      branchRight: {
        char: 'campones',
        prompt: 'Novas comportas de pedra mantêm a água profunda o ano inteiro e evitam alagamentos nas margens.',
        l: ['Cobrar taxa de eclusa', { tesouro: 12, povo: -4 }],
        r: ['Manter passagem livre ao trigo', { povo: 14, tesouro: -4 }],
      },
      climax: {
        char: 'mercador',
        prompt: 'Quatro milhões de sacas chegam intactas ao norte antes do congelamento das águas!',
        l: ['Formar reserva contra secas', { povo: 12, ceu: 6 }],
        r: ['Abastecer mercado a preço bom', { tesouro: 12, povo: 8 }],
      },
      epilogue: {
        char: 'chanceler',
        prompt: 'As comportas de pedra garantem que sul e norte respirem em compasso firme.',
        l: ['Contratar guardas de comporta', { exercito: 8, tesouro: 4 }],
        r: ['Plantar salgueiros nas bordas', { povo: 10, ceu: 6 }],
      },
    },
  },
  // 22. A Seca da Pequena Era Glacial
  {
    id: 'era_glacial',
    title: 'Os Invernos Severos',
    stages: {
      intro: {
        char: 'astrologo',
        prompt: 'Geada fora de época cobre as lavouras do norte e seca rios antes do verão. O frio prolongado preocupa os sábios.',
        l: ['Confiar nos celeiros comuns', { tesouro: 8, povo: -12 }, { addFlags: ['fome_ativa'] }],
        r: ['Plano imperial de inverno', { povo: 12, tesouro: -14 }],
      },
      branchLeft: {
        char: 'campones',
        prompt: 'O preço da lenha e do trigo dobra em semanas; famílias migram rumo aos vales mornos do sul.',
        l: ['Bloquear estradas de migração', { exercito: 6, povo: -10 }],
        r: ['Abrir abrigos aquecidos', { povo: 12, tesouro: -10 }, { removeFlags: ['fome_ativa'] }],
      },
      branchRight: {
        char: 'mercador',
        prompt: 'Batata-doce e milho trazidos pelos portos do sul crescem até em terra fria e salvam aldeias inteiras!',
        l: ['Vender mudas às fazendas', { tesouro: 12, povo: 6 }],
        r: ['Distribuir mudas grátis', { povo: 16, tesouro: -8 }],
      },
      climax: {
        char: 'chanceler',
        prompt: 'As novas culturas e estoques controlam o pânico e impedem a queda das colheitas no próximo ano.',
        l: ['Isentar aldeias geladas', { povo: 12, tesouro: -6 }],
        r: ['Incentivar plantios mistos', { tesouro: 10, povo: 8 }],
      },
      epilogue: {
        char: 'astrologo',
        prompt: 'Quando o sol enfim aquece as telhas de Pequim, os anais louvam a prudência diante do clima cruel.',
        l: ['Ampliar celeiros regionais', { povo: 10, tesouro: -4 }],
        r: ['Registrar o ciclo solar', { ceu: 12, povo: 4 }],
      },
    },
  },
  // 23. Os Mongóis de Altan Khan
  {
    id: 'altan_khan',
    title: 'A Paz com Altan Khan',
    stages: {
      intro: {
        char: 'emissario',
        prompt: 'Altan Khan cavalga às portas da muralha pedindo apenas permissão para trocar cavalos por seda em paz.',
        l: ['Fechar os portões e lutar', { exercito: 12, tesouro: -10, povo: -6 }],
        r: ['Abrir feiras de cavalos', { tesouro: 10, povo: 10, exercito: -4 }],
      },
      branchLeft: {
        char: 'general',
        prompt: 'Os ataques constantes desgastam as torres do norte e esgotam o soldo anual da guarnição.',
        l: ['Sustentar cerco defensivo', { exercito: 8, tesouro: -8 }],
        r: ['Retomar oferta de feira', { povo: 10, tesouro: 4 }],
      },
      branchRight: {
        char: 'mercador',
        prompt: 'Nas feiras autorizadas, o comércio prospera e os cavalos reforçam nossa cavalaria sem sangue derramado.',
        l: ['Taxar cada lote trocado', { tesouro: 14, povo: -2 }],
        r: ['Manter tarifas amigáveis', { tesouro: 10, povo: 10, ceu: 6 }],
      },
      climax: {
        char: 'emissario',
        prompt: 'Altan Khan aceita título honorífico imperial e promete décadas sem um único incêndio na fronteira.',
        l: ['Celebrar tratado selado', { ceu: 12, povo: 10 }],
        r: ['Manter vigília discreta', { exercito: 12, ceu: 4 }],
      },
      epilogue: {
        char: 'chanceler',
        prompt: 'Os sinos da paz ecoam por trinta anos entre as montanhas e as estepes do norte.',
        l: ['Investir economia nas cidades', { povo: 12, tesouro: 6 }],
        r: ['Preservar muralhas cuidadas', { exercito: 10, tesouro: -2 }],
      },
    },
  },
  // 24. A Guarda Brocada Jinyiwei
  {
    id: 'jinyiwei',
    title: 'A Guarda Brocada',
    stages: {
      intro: {
        char: 'general',
        prompt: 'A Guarda Brocada Jinyiwei pede autonomia para vigiar traidores e proteger Vossa Majestade fora da lei comum.',
        l: ['Sujeitar às leis da corte', { ceu: 12, povo: 8, exercito: -4 }],
        r: ['Conceder plenos poderes', { exercito: 12, tesouro: 6, ceu: -10 }],
      },
      branchLeft: {
        char: 'chanceler',
        prompt: 'O respeito à lei acalma os magistrados; um oficial pede investigação aberta contra subornos na guarda.',
        l: ['Punir culpados em silêncio', { ceu: 6, exercito: 4 }],
        r: ['Julgamento exemplar público', { ceu: 12, povo: 10 }],
      },
      branchRight: {
        char: 'eunuco',
        prompt: 'Agentes em mantos bordados intimidam nobres e recolhem informações valiosas sobre desvios de prata.',
        l: ['Usar para encher o tesouro', { tesouro: 14, povo: -10, ceu: -8 }],
        r: ['Limitar à segurança real', { exercito: 10, ceu: 6 }],
      },
      climax: {
        char: 'general',
        prompt: 'A guarda intercepta um mensageiro levando planos de uma fortaleza a rivais externos.',
        l: ['Prender em sigilo absoluto', { exercito: 10, ceu: 4 }],
        r: ['Premiar os guardas fiéis', { exercito: 12, ceu: 8 }],
      },
      epilogue: {
        char: 'chanceler',
        prompt: 'A fama dos mantos brocados inspira respeito e cautela em cada banquete da capital.',
        l: ['Garantir limites claros', { ceu: 12, povo: 6 }],
        r: ['Manter lealdade direta', { exercito: 10, tesouro: 4 }],
      },
    },
  },
  // 25. O Terremoto de Shaanxi
  {
    id: 'terremoto_shaanxi',
    title: 'O Terremoto de Shaanxi',
    stages: {
      intro: {
        char: 'astrologo',
        prompt: 'Um abalo imenso sacudiu os vales de Shaanxi ao amanhecer, derrubando pontes, muros e cavernas inteiras.',
        l: ['Apenas orar no altar', { ceu: 10, povo: -12 }],
        r: ['Enviar socorro e médicos', { povo: 14, tesouro: -14, ceu: 6 }],
      },
      branchLeft: {
        char: 'campones',
        prompt: 'Sobreviventes acampam sob a chuva fria pedindo tendas e tigelas de arroz quente.',
        l: ['Cobrar tributo de madeira', { tesouro: 8, povo: -10 }],
        r: ['Abrir armazéns vizinhos', { povo: 14, tesouro: -10 }],
      },
      branchRight: {
        char: 'chanceler',
        prompt: 'Isenções fiscais por três anos permitem às famílias reconstruir casas de madeira leve mais seguras.',
        l: ['Reduzir só metade da taxa', { tesouro: 6, povo: 4 }],
        r: ['Isentar integralmente a área', { povo: 16, tesouro: -10 }],
      },
      climax: {
        char: 'general',
        prompt: 'Soldados ajudam a desobstruir canais entupidos para evitar enchentes após os deslizamentos.',
        l: ['Devolver tropas aos fortes', { exercito: 8, povo: -4 }],
        r: ['Concluir todo o resgate', { povo: 12, exercito: 6, ceu: 6 }],
      },
      epilogue: {
        char: 'astrologo',
        prompt: 'Os anais registram não apenas a ferida da terra, mas a compaixão do trono em hora sombria.',
        l: ['Erguer memorial em pedra', { ceu: 12, povo: 6 }],
        r: ['Estudar arquitetura segura', { povo: 10, tesouro: 4 }],
      },
    },
  },
  // 26. Os Tumultos dos Tecelões de Nanjing
  {
    id: 'teceloes_nanjing',
    title: 'Os Tecelões de Nanjing',
    stages: {
      intro: {
        char: 'mercador',
        prompt: 'Novos impostos sobre teares levaram milhares de artesãos de seda a parar as oficinas em Nanjing.',
        l: ['Prender líderes do protesto', { exercito: 8, povo: -12 }],
        r: ['Suspender taxa e negociar', { povo: 12, tesouro: -10 }],
      },
      branchLeft: {
        char: 'campones',
        prompt: 'As oficinas fechadas atrasam entregas de brocado para o palácio e agitam todo o mercado fluvial.',
        l: ['Forçar reabertura com guardas', { exercito: 8, povo: -10 }],
        r: ['Ouvir as guildas em paz', { povo: 12, tesouro: -4 }],
      },
      branchRight: {
        char: 'chanceler',
        prompt: 'O mestre tecelão promete cumprir todas as encomendas reais se o imposto for cobrado só sobre lucros finais.',
        l: ['Exigir adiantamento', { tesouro: 8, povo: -4 }],
        r: ['Aceitar imposto justo', { povo: 12, tesouro: 8 }],
      },
      climax: {
        char: 'mercador',
        prompt: 'Os teares voltam a cantar em harmonia e novos desenhos em dourado encantam os mercados do sul.',
        l: ['Cobrar taxa leve sobre luxo', { tesouro: 12, povo: 4 }],
        r: ['Premiar os melhores mestres', { povo: 12, ceu: 6 }],
      },
      epilogue: {
        char: 'imperatriz',
        prompt: 'Os brocados de Nanjing tornam-se emblema de prosperidade e paz urbana.',
        l: ['Manter conselho de artesãos', { povo: 10, ceu: 6 }],
        r: ['Expandir exportações', { tesouro: 12, povo: 2 }],
      },
    },
  },
  // 27. O Tesouro das Minas de Prata
  {
    id: 'minas_prata',
    title: 'As Minas de Prata',
    stages: {
      intro: {
        char: 'eunuco',
        prompt: 'Intendentes anunciam veios ricos de prata em províncias montanhosas e pedem licença para abrir túneis profundos.',
        l: ['Poupar colinas e aldeias', { povo: 8, ceu: 6, tesouro: -6 }],
        r: ['Explorar os veios de prata', { tesouro: 16, povo: -8 }],
      },
      branchLeft: {
        char: 'chanceler',
        prompt: 'Sem metal suficiente, as oficinas atrasam a cunhagem e soldados recebem parte do soldo em tecido.',
        l: ['Pagar mais em arroz e seda', { povo: 4, exercito: -4 }],
        r: ['Abrir apenas minas seguras', { tesouro: 12, povo: 2 }],
      },
      branchRight: {
        char: 'campones',
        prompt: 'Fiscais gananciosos escavam até perto de túmulos ancestrais e exigem trabalho forçado dos aldeões.',
        l: ['Manter o ritmo pela prata', { tesouro: 14, ceu: -10, povo: -10 }],
        r: ['Proteger templos e salários', { povo: 12, ceu: 10, tesouro: -6 }],
      },
      climax: {
        char: 'mercador',
        prompt: 'A prata cunhada estabiliza salários e movimenta feiras de chá em todo o império.',
        l: ['Reservar ao tesouro militar', { exercito: 12, tesouro: 6 }],
        r: ['Ampliar estradas rurais', { povo: 12, tesouro: 6 }],
      },
      epilogue: {
        char: 'chanceler',
        prompt: 'Com regras claras nas minas, riqueza e respeito às montanhas caminham juntos.',
        l: ['Auditores fixos nas serras', { ceu: 10, tesouro: 6 }],
        r: ['Fundo para famílias mineiras', { povo: 12, ceu: 4 }],
      },
    },
  },
  // 28. A Ascensão dos Manchus em Liaodong
  {
    id: 'manchus_liaodong',
    title: 'Os Oito Estandartes',
    stages: {
      intro: {
        char: 'general',
        prompt: 'Além do nordeste, clãs Jurchen unificam-se sob Oito Estandartes disciplinados e desafiam nossas fortalezas.',
        l: ['Buscar diplomacia de paz', { tesouro: -8, povo: 6, exercito: -4 }],
        r: ['Reforçar Liaodong agora', { exercito: 12, tesouro: -12 }],
      },
      branchLeft: {
        char: 'emissario',
        prompt: 'A trégua compra tempo precioso, mas os novos estandartes continuam forjando armas e ganhando aliados.',
        l: ['Confiar nos acordos escritos', { ceu: 4, exercito: -6 }],
        r: ['Preparar defesa em camadas', { exercito: 12, tesouro: -8 }],
      },
      branchRight: {
        char: 'general',
        prompt: 'As guarnições pedem artilharia moderna de bronze para segurar as cargas da cavalaria do nordeste.',
        l: ['Manter flechas e lanças', { tesouro: 8, exercito: -6 }],
        r: ['Fundir novos canhões reais', { exercito: 14, tesouro: -10 }],
      },
      climax: {
        char: 'chanceler',
        prompt: 'É preciso unir ministros civis e generais do nordeste em um único propósito antes do inverno.',
        l: ['Afastar rivalidades na corte', { ceu: 12, exercito: 8 }],
        r: ['Aumentar tributo militar', { tesouro: 10, exercito: 10, povo: -8 }],
      },
      epilogue: {
        char: 'general',
        prompt: 'Os tambores de Liaodong lembram a todo o império que a vigilância é o preço da longevidade.',
        l: ['Fortalecer estandartes leais', { exercito: 12, ceu: 4 }],
        r: ['Garantir víveres nas praças', { povo: 10, tesouro: 2 }],
      },
    },
  },
  // 29. O General Yuan Chonghuan em Ningyuan
  {
    id: 'yuan_chonghuan',
    title: 'A Defesa de Ningyuan',
    stages: {
      intro: {
        char: 'general',
        prompt: 'O brilhante general Yuan Chonghuan pede verba para fortificar Ningyuan com muros baixos e canhões de longo alcance.',
        l: ['Recuar para dentro da muralha', { tesouro: 8, exercito: -8 }],
        r: ['Fortificar a cidade avançada', { exercito: 14, tesouro: -12 }],
      },
      branchLeft: {
        char: 'campones',
        prompt: 'Refugiados chegam às centenas pela estrada do norte com notícias de aldeias abandonadas.',
        l: ['Assentá-los em novas terras', { povo: 10, tesouro: -6 }],
        r: ['Recrutar jovens para vigia', { exercito: 10, povo: -4 }],
      },
      branchRight: {
        char: 'general',
        prompt: 'A cavalaria inimiga investiu contra Ningyuan e foi repelida pelo trovão preciso dos canhões de bronze!',
        l: ['Consolidar a linha defensiva', { exercito: 12, povo: 6 }],
        r: ['Celebrar vitória na capital', { ceu: 10, exercito: 8 }],
      },
      climax: {
        char: 'eunuco',
        prompt: 'Rumores venenosos plantados por inimigos tentam acusar o leal general de traição dentro da corte.',
        l: ['Afastar o general suspeito', { ceu: -10, exercito: -12 }],
        r: ['Rejeitar a intriga e honrá-lo', { exercito: 14, ceu: 12 }],
      },
      epilogue: {
        char: 'chanceler',
        prompt: 'Ningyuan permanece como rocha inabalável na neblina fria do nordeste.',
        l: ['Garantir munição constante', { exercito: 12, tesouro: -4 }],
        r: ['Honrar os soldados nas leis', { povo: 10, ceu: 6 }],
      },
    },
  },
  // 30. A Rebelião de Li Zicheng
  {
    id: 'li_zicheng',
    title: 'A Marcha de Li Zicheng',
    stages: {
      intro: {
        char: 'campones',
        prompt: 'Após anos de seca e cortes no correio, bandos liderados por Li Zicheng prometem terra sem impostos aos famintos.',
        l: ['Conter com força implacável', { exercito: 10, povo: -12 }],
        r: ['Aliviar taxas e abrir celeiros', { povo: 14, tesouro: -14 }],
      },
      branchLeft: {
        char: 'general',
        prompt: 'Cidades abrem seus portões aos rebeldes por medo ou fome enquanto os cofres não pagam as guarnições.',
        l: ['Recolher tropas à capital', { exercito: 8, povo: -8 }],
        r: ['Prometer soldo atrasado em prata', { exercito: 12, tesouro: -12 }],
      },
      branchRight: {
        char: 'chanceler',
        prompt: 'As promessas esfriam o apoio popular aos rebeldes, mas Li Zicheng ainda comanda milhares de lanceiros.',
        l: ['Oferecer governo provincial', { ceu: -8, povo: 6 }],
        r: ['Confrontar na planície', { exercito: 12, tesouro: -8 }],
      },
      climax: {
        char: 'general',
        prompt: 'Às portas do vale central, uma batalha decisiva testa a coragem dos estandartes imperiais.',
        l: ['Negociar trégua por comida', { povo: 12, exercito: -6 }],
        r: ['Resistir com artilharia firme', { exercito: 14, ceu: 8, povo: -6 }],
      },
      epilogue: {
        char: 'chanceler',
        prompt: 'A reconstrução exige nunca mais abandonar as aldeias secas ao desespero.',
        l: ['Isentar terras devastadas', { povo: 14, tesouro: -6 }],
        r: ['Restaurar o correio imperial', { exercito: 10, tesouro: 4 }],
      },
    },
  },
  // 31. O Passo de Shanhai
  {
    id: 'passo_shanhai',
    title: 'O Passo de Shanhai',
    stages: {
      intro: {
        char: 'general',
        prompt: 'Onde a Grande Muralha encontra o mar, o Passo de Shanhai guarda a última porta entre o norte e o coração Ming.',
        l: ['Deixar guarda reduzida', { tesouro: 8, exercito: -8 }],
        r: ['Reforçar o Primeiro Passo', { exercito: 14, tesouro: -10 }],
      },
      branchLeft: {
        char: 'emissario',
        prompt: 'Negociantes do mar temem que a tensão feche os caminhos para a Coreia e Manchúria.',
        l: ['Bloquear toda passagem', { exercito: 8, tesouro: -6 }],
        r: ['Manter alfândega armada', { tesouro: 10, exercito: 6 }],
      },
      branchRight: {
        char: 'general',
        prompt: 'As muralhas de pedra descem diretamente até as ondas quebrando na areia; o posto inspira respeito imediato.',
        l: ['Dobrar torres de vigia', { exercito: 12, tesouro: -8 }],
        r: ['Estocar arroz para um ano', { povo: 10, exercito: 6 }],
      },
      climax: {
        char: 'chanceler',
        prompt: 'A placa dourada sobre o arco proclama: "O Primeiro Passo Sob o Céu". A decisão de abri-lo ou fechá-lo pesa séculos.',
        l: ['Fechar diante de ameaças', { exercito: 12, ceu: 8 }],
        r: ['Permitir diálogo diplomático', { povo: 10, ceu: 10 }],
      },
      epilogue: {
        char: 'astrologo',
        prompt: 'Das ameias de Shanhai, o vento do mar mistura-se ao som silencioso das sentinelas.',
        l: ['Honrar os guardiões do passo', { exercito: 12, ceu: 4 }],
        r: ['Cuidar das vilas costeiras', { povo: 12, tesouro: 4 }],
      },
    },
  },
  // 32. A Árvore da Colina do Carvão
  {
    id: 'colina_carvao',
    title: 'A Colina do Carvão',
    stages: {
      intro: {
        char: 'astrologo',
        prompt: 'Do topo da Colina do Carvão avistam-se todos os telhados dourados da Cidade Proibida e os destinos do império.',
        l: ['Meditar sobre a defesa militar', { exercito: 10, tesouro: 4 }],
        r: ['Meditar sobre o bem do povo', { povo: 12, ceu: 8 }],
      },
      branchLeft: {
        char: 'chanceler',
        prompt: 'Os velhos ministros pedem um testamento político claro que proteja os herdeiros contra intrigas.',
        l: ['Centralizar selos no trono', { ceu: 10, exercito: 6 }],
        r: ['Garantir voz aos censores', { povo: 10, ceu: 10 }],
      },
      branchRight: {
        char: 'imperatriz',
        prompt: 'Lanternas acendem-se nas nove avenidas enquanto sinos marcam o entardecer sobre o lago imperial.',
        l: ['Oferecer perdão às dívidas', { povo: 14, tesouro: -8 }],
        r: ['Celebrar a história Ming', { ceu: 12, povo: 6 }],
      },
      climax: {
        char: 'astrologo',
        prompt: 'Os cronistas perguntam que legado eterno deve encimar a última página desta era porcelana e laca.',
        l: ['Firmeza diante das tempestades', { exercito: 12, ceu: 6 }],
        r: ['Sabedoria, mar e beleza', { ceu: 14, povo: 8 }],
      },
      epilogue: {
        char: 'chanceler',
        prompt: 'A brisa de outono sacode as folhas da colina. O Mandato segue seu curso sobre o império imortal.',
        l: ['Renovar o vigor do palácio', { ceu: 10, tesouro: 6 }],
        r: ['Velar pelas aldeias em paz', { povo: 12, ceu: 6 }],
      },
    },
  },
  // 33. Os Canhões Portugueses de Macau
  {
    id: 'portugueses_macau',
    title: 'Os Canhões Portugueses de Macau',
    weight: 1.45,
    stages: {
      intro: {
        char: 'emissario',
        prompt: 'Navegadores portugueses oferecem canhões de bronze de retrocarga e prata em troca de ancoradouro permanente em Macau.',
        l: ['Negar licença de desembarque', { ceu: 8, exercito: 4, tesouro: -6 }],
        r: ['Examinar os canhões e a prata', { tesouro: 10, exercito: 8, ceu: -4 }],
      },
      branchLeft: {
        char: 'general',
        prompt: 'Nossas fundições testam uma peça capturada: os canhões folangji superam os trabucos antigos contra piratas Wokou.',
        l: ['Copiar o molde sem acordo', { exercito: 12, tesouro: -8, ceu: 4 }],
        r: ['Contratar fundidores portugueses', { exercito: 14, tesouro: -10, ceu: -4 }],
      },
      branchRight: {
        char: 'mercador',
        prompt: 'Os mercadores de Lisboa prometem trazer prata de Goa e do Japão em fluxo contínuo para pagar seda e porcelana em Cantão.',
        l: ['Limitar à feira anual', { tesouro: 10, ceu: 4 }],
        r: ['Permitir depósito em Macau', { tesouro: 16, povo: 6, ceu: -6 }],
      },
      climax: {
        char: 'chanceler',
        prompt: 'As autoridades de Guangdong propõem arrendar Macau sob jurisdição Ming, cobrando renda anual em prata e proibindo fortalezas.',
        l: ['Proibir muralhas estrangeiras', { ceu: 8, exercito: 6, tesouro: 8 }],
        r: ['Arrendar Macau com leis Ming', { tesouro: 16, povo: 6, exercito: 4 }],
      },
      epilogue: {
        char: 'general',
        prompt: 'Baterias de bronze agora protegem a foz do Rio das Pérolas, e a prata europeia abastece os cofres imperiais.',
        l: ['Equipar a Muralha do Norte', { exercito: 12, tesouro: -6 }],
        r: ['Vigiar os barcos em Macau', { tesouro: 10, ceu: 6 }],
      },
    },
  },
  // 34. Os Navios Holandeses em Formosa
  {
    id: 'holandeses_formosa',
    title: 'Os Navios Holandeses em Formosa',
    weight: 1.4,
    stages: {
      intro: {
        char: 'general',
        prompt: 'Naus armadas da Companhia Holandesa (VOC) ocupam ilhotas em Penghu e bloqueiam a costa de Fujian exigindo monopólio de seda.',
        l: ['Mobilizar a frota de guerra', { exercito: 10, tesouro: -12, povo: -4 }],
        r: ['Enviar ultimato diplomático', { ceu: 8, tesouro: -4, exercito: 4 }],
      },
      branchLeft: {
        char: 'general',
        prompt: 'Brulotes incendiários Ming aproximam-se das naus holandesas de alto bordo durante a calmaria da madrugada.',
        l: ['Lançar ataque de fogo', { exercito: 12, tesouro: -8, ceu: 6 }],
        r: ['Negociar recuo sob escolta', { tesouro: 6, povo: 6, exercito: 4 }],
      },
      branchRight: {
        char: 'mercador',
        prompt: 'Os capitães de Amsterdã propõem deixar Penghu em paz se puderem comerciar porcelana a partir de Formosa (Taiwan).',
        l: ['Fechar toda a costa de Fujian', { ceu: 8, tesouro: -8, exercito: 6 }],
        r: ['Permitir o porto em Formosa', { tesouro: 14, povo: 6, ceu: -4 }],
      },
      climax: {
        char: 'chanceler',
        prompt: 'Os holandeses desmantelam o forte de Penghu. É preciso decidir como conter novos mercadores armados no estreito.',
        l: ['Fortificar as ilhas de Fujian', { exercito: 12, tesouro: -10 }],
        r: ['Taxar juncos que vão a Formosa', { tesouro: 14, povo: 6, ceu: 4 }],
      },
      epilogue: {
        char: 'mercador',
        prompt: 'A porcelana azul e branca cruza os mares em barris holandeses até a Europa, rendendo prata às oficinas de Jingdezhen.',
        l: ['Expandir os fornos imperiais', { tesouro: 14, povo: 6 }],
        r: ['Vigiar os mares orientais', { exercito: 10, ceu: 6 }],
      },
    },
  },
  // 35. A Frota Inglesa em Cantão
  {
    id: 'ingleses_cantao',
    title: 'A Frota Inglesa em Cantão',
    weight: 1.35,
    stages: {
      intro: {
        char: 'emissario',
        prompt: 'Navios ingleses de quatro mastros ancoram diante dos fortes de Bocca Tigris exigindo licença para comprar chá e seda sem intermediários.',
        l: ['Negar passagem pelo estuário', { ceu: 8, exercito: 6, tesouro: -4 }],
        r: ['Ouvir os capitães ingleses', { tesouro: 8, povo: 4, ceu: -4 }],
      },
      branchLeft: {
        char: 'general',
        prompt: 'Impacientes com a demora da corte, os canhões ingleses abrem fogo contra o forte de guarda para forçar a entrada do rio.',
        l: ['Responder com baterias e juncos', { exercito: 12, tesouro: -10, ceu: 6 }],
        r: ['Fechar o rio com correntes', { exercito: 8, tesouro: -6, povo: -4 }],
      },
      branchRight: {
        char: 'mercador',
        prompt: 'Comerciantes ingleses oferecem lã, relógios mecânicos e prata cunhada em troca de cargas completas de chá verde e seda.',
        l: ['Aceitar apenas em troca de prata', { tesouro: 14, ceu: 4 }],
        r: ['Permitir carga sob supervisão', { tesouro: 12, povo: 8, ceu: -2 }],
      },
      climax: {
        char: 'chanceler',
        prompt: 'Após a retirada dos navios armados, Cantão adverte Pequim que as frotas europeias retornam cada vez mais ousadas.',
        l: ['Centralizar tudo em Cantão', { tesouro: 12, exercito: 6, ceu: 6 }],
        r: ['Modernizar os fortes costeiros', { exercito: 14, tesouro: -10 }],
      },
      epilogue: {
        char: 'chanceler',
        prompt: 'As folhas de chá de Fujian começam a cruzar oceanos inteiros, ligando as aldeias chinesas às tavernas de Londres.',
        l: ['Garantir impostos no cais', { tesouro: 14, povo: -2 }],
        r: ['Preservar o controle imperial', { ceu: 10, exercito: 6 }],
      },
    },
  },
  // 36. Os Pioneiros Russos do Amur
  {
    id: 'russos_amur',
    title: 'Os Pioneiros Russos do Amur',
    weight: 1.4,
    stages: {
      intro: {
        char: 'emissario',
        prompt: 'Exploradores e cossacos vindos da Rússia cruzam a Sibéria e chegam ao rio Amur trazendo peles de marta e cartas do czar.',
        l: ['Barrar a entrada na fronteira', { exercito: 8, tesouro: -4, ceu: 6 }],
        r: ['Examinar as cartas russas', { ceu: 8, tesouro: 6, exercito: -4 }],
      },
      branchLeft: {
        char: 'general',
        prompt: 'Batedores relatam que os russos constroem pequenos fortes de madeira com mosquetes ao longo das margens congeladas.',
        l: ['Enviar tropas para demolir', { exercito: 10, tesouro: -10, povo: -4 }, { addFlags: ['guerra_norte'] }],
        r: ['Vigiar os fortes de longe', { exercito: 6, tesouro: -4, ceu: -4 }],
      },
      branchRight: {
        char: 'mercador',
        prompt: 'Os enviados russos buscam chá prensado, ruibarbo e seda, pagando com peles siberianas e cobre em barras.',
        l: ['Taxar caravanas terrestres', { tesouro: 14, povo: -2 }],
        r: ['Abrir posto comercial no norte', { tesouro: 12, povo: 8, ceu: 4 }],
      },
      climax: {
        char: 'chanceler',
        prompt: 'Uma carta selada pelo czar propõe paz perpétua nas florestas do Amur e uma rota fixa de caravanas até Pequim.',
        l: ['Exigir respeito à divisa do rio', { ceu: 10, exercito: 8, tesouro: -4 }],
        r: ['Selar o trato das estepes frias', { tesouro: 12, povo: 10, ceu: 8 }],
      },
      epilogue: {
        char: 'astrologo',
        prompt: 'Entre as neves do norte e as velas do sul, o império Ming descobre que o mundo inteiro agora bate às suas portas.',
        l: ['Fortalecer a diplomacia imperial', { ceu: 12, tesouro: 6 }],
        r: ['Manter a guarda das fronteiras', { exercito: 12, povo: 4 }],
      },
    },
  },
];

export const MING_DECK = buildDynastyDeck('ming', MING_EVENTS);
