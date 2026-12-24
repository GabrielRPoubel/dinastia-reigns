import { buildDynastyDeck } from './builder.js';

const SONG_EVENTS = [
  // 1. O Cerco dos Jurchen no Norte
  {
    id: 'jurchen',
    title: 'O Cerco dos Jurchen',
    weight: 1.5,
    stages: {
      intro: {
        id: 'song_jurchen_1',
        char: 'emissario',
        prompt: 'Os guerreiros Jurchen avançam pelo norte propondo aliança contra antigos rivais — exigindo prata anual em troca.',
        l: ['Fortificar rios ao sul', { exercito: 10, tesouro: -8, ceu: -4 }],
        r: ['Firmar aliança com prata', { tesouro: -12, povo: 6, exercito: -4 }],
      },
      branchLeft: {
        id: 'song_jurchen_2',
        char: 'general',
        prompt: 'Nossas defesas ribeirinhas atrasam o avanço, mas a cavalaria Jurchen contorna as colinas rumo a Kaifeng!',
        l: ['Enviar proposta de trégua', { tesouro: -12, povo: 8 }],
        r: ['Resistir com balistas e fogo', { exercito: 8, povo: -8, ceu: 6 }],
      },
      branchRight: {
        id: 'song_jurchen_2b',
        char: 'chanceler',
        prompt: 'Os Jurchen romperam o pacto após receber a prata e cercam as muralhas externas da capital.',
        l: ['Dobrar o resgate em seda', { tesouro: -14, povo: 8, exercito: -8 }],
        r: ['Acender os fogos defensivos', { exercito: -6, ceu: 10, povo: -6 }],
      },
      climax: {
        id: 'song_jurchen_3',
        char: 'chanceler',
        prompt: 'O inverno forçou o recuo inimigo. Devemos retomar o norte ou consolidar o brilho comercial do sul?',
        l: ['Consolidar a paz ao sul', { tesouro: 16, povo: 10, exercito: -8 }],
        r: ['Preparar contraofensiva', { exercito: 14, ceu: 8, tesouro: -12 }],
      },
      epilogue: {
        char: 'astrologo',
        prompt: 'Sob a neblina celadon do rio, poetas pintam o horizonte sereno que sobreviveu à tempestade.',
        l: ['Apoiar a reconstrução civil', { povo: 12, tesouro: -4 }],
        r: ['Erguer fortes de tijolo novo', { exercito: 10, tesouro: -6 }],
      },
    },
  },
  // 2. O Papel-Moeda Jiaozi
  {
    id: 'jiaozi',
    title: 'O Papel-Moeda Jiaozi',
    stages: {
      intro: {
        char: 'mercador',
        prompt: 'As moedas de ferro pesam demais para longas caravanas. Em Sichuan, mercadores já confiam no papel-moeda Jiaozi.',
        l: ['Exigir apenas metal cunhado', { ceu: 6, tesouro: -6 }],
        r: ['Oficializar notas Jiaozi', { tesouro: 14, povo: 8, ceu: -4 }, { addFlags: ['moeda_jiaozi'] }],
      },
      branchLeft: {
        char: 'mercador',
        prompt: 'O alto custo de transporte encarece a seda e o sal. Grandes comerciantes ameaçam usar bilhetes privados.',
        l: ['Proibir recibos particulares', { exercito: 6, povo: -6 }],
        r: ['Autorizar teste oficial Jiaozi', { tesouro: 12, povo: 6 }, { addFlags: ['moeda_jiaozi'] }],
      },
      branchRight: {
        char: 'chanceler',
        prompt: 'O sucesso é tanto que falsificadores começam a imitar os carimbos vermelhos nas cidades do interior.',
        l: ['Impor penas severas em lei', { exercito: 8, ceu: 4 }],
        r: ['Criar papel com fibra secreta', { tesouro: -8, ceu: 10 }],
      },
      climax: {
        char: 'eunuco',
        prompt: 'Com os cofres apertados, tentam imprimir mais notas do que a prata guardada no lastro imperial.',
        l: ['Emitir notas extras agora', { tesouro: 16, povo: -12, ceu: -8 }],
        r: ['Respeitar o limite de prata', { ceu: 12, povo: 10, tesouro: -6 }],
      },
      epilogue: {
        char: 'mercador',
        prompt: 'A moeda de papel leve faz o comércio Song prosperar com velocidade jamais vista.',
        l: ['Abrir bancos em cada porto', { tesouro: 12, povo: 6 }],
        r: ['Revisar o lastro todo ano', { ceu: 10, tesouro: 6 }],
      },
    },
  },
  // 3. A Pólvora nas Muralhas
  {
    id: 'polvora',
    title: 'A Pólvora nas Muralhas',
    stages: {
      intro: {
        char: 'general',
        prompt: 'Alquimistas criaram um pó negro que irrompe em fogo e trovão. Engenheiros querem usá-lo para defender as muralhas.',
        l: ['Restringir aos fogos rituais', { ceu: 10, exercito: -6 }],
        r: ['Equipar o exército com fogo', { exercito: 14, tesouro: -12 }, { addFlags: ['polvora_imperial'] }],
      },
      branchLeft: {
        char: 'emissario',
        prompt: 'Cavaleiros do norte testam nossas paliçadas com aríetes. Os arqueiros pedem flechas incendiárias.',
        l: ['Usar óleo e breu comuns', { exercito: 6, tesouro: 4 }],
        r: ['Liberar flechas de pólvora', { exercito: 12, tesouro: -8 }, { addFlags: ['polvora_imperial'] }],
      },
      branchRight: {
        char: 'general',
        prompt: 'Uma oficina descuidada incendiou-se em Kaifeng. O povo teme que os novos arsenais destruam o bairro.',
        l: ['Transferir para ilhas fluviais', { povo: 10, tesouro: -8 }],
        r: ['Dobrar guardas e reservatórios', { exercito: 8, tesouro: -6, povo: 4 }],
      },
      climax: {
        char: 'chanceler',
        prompt: 'Mestres propõem escrever um manual secreto sobre fórmulas de fogo para que o saber não se perca nem vaze.',
        l: ['Selar no arsenal militar', { exercito: 12, ceu: 4 }],
        r: ['Publicar parte para mineração', { tesouro: 12, povo: 8 }],
      },
      epilogue: {
        char: 'general',
        prompt: 'Bombas de ferro e lanças de fogo tornam os muros Song respeitados em toda a Ásia.',
        l: ['Proibir exportação do salitre', { exercito: 10, ceu: 4 }],
        r: ['Treinar corpo de artilheiros', { exercito: 12, tesouro: -6 }],
      },
    },
  },
  // 4. A Bússola Magnética dos Mares
  {
    id: 'bussola',
    title: 'A Bússola dos Mares',
    stages: {
      intro: {
        char: 'mercador',
        prompt: 'A agulha magnética guia juncos através da neblina espessa. Capitães pedem cartas náuticas para rotas de alto-mar.',
        l: ['Controlar portos de perto', { ceu: 6, tesouro: -4 }],
        r: ['Incentivar frotas mercantes', { tesouro: 14, povo: 6 }],
      },
      branchLeft: {
        char: 'emissario',
        prompt: 'Tempestades empurram barcos para recifes desconhecidos enquanto vizinhos avançam pelo oceano.',
        l: ['Pagar indenização aos armadores', { tesouro: -8, povo: 6 }],
        r: ['Financiar bússolas de bronze', { tesouro: -8, ceu: 8 }],
      },
      branchRight: {
        char: 'mercador',
        prompt: 'Juncos equipados com compartimentos estanques e agulha voltam meses antes com especiarias e cânfora.',
        l: ['Aumentar imposto do porto', { tesouro: 14, povo: -4 }],
        r: ['Financiar estaleiros maiores', { tesouro: -8, povo: 10, exercito: 6 }],
      },
      climax: {
        char: 'astrologo',
        prompt: 'Mestres notam que a agulha desvia levemente do norte verdadeiro e registram a diferença nas tábuas reais.',
        l: ['Manter em sigilo naval', { exercito: 8, ceu: 6 }],
        r: ['Partilhar com os observatórios', { ceu: 12, povo: 6 }],
      },
      epilogue: {
        char: 'mercador',
        prompt: 'A navegação segura transforma o sul da China em grande potência oceânica.',
        l: ['Proteger rotas com patrulhas', { exercito: 10, tesouro: -4 }],
        r: ['Abrir consulados nos portos', { tesouro: 12, povo: 8 }],
      },
    },
  },
  // 5. A Tipografia de Bi Sheng
  {
    id: 'tipografia_bi_sheng',
    title: 'A Tipografia de Bi Sheng',
    stages: {
      intro: {
        char: 'chanceler',
        prompt: 'O artesão Bi Sheng moldou caracteres móveis em argila cozida para recompor livros inteiros sem talhar madeira.',
        l: ['Preservar blocos tradicionais', { ceu: 6, tesouro: 6 }],
        r: ['Financiar a imprensa móvel', { ceu: 12, povo: 10, tesouro: -10 }],
      },
      branchLeft: {
        char: 'campones',
        prompt: 'Escolas rurais queixam-se da falta de livros de medicina e agricultura para a próxima geração.',
        l: ['Copiar apenas na capital', { tesouro: 4, povo: -6 }],
        r: ['Encomendar lotes de argila', { povo: 10, tesouro: -6 }],
      },
      branchRight: {
        char: 'chanceler',
        prompt: 'Com caracteres móveis, editais, clássicos e manuais técnicos multiplicam-se em ritmo espantoso.',
        l: ['Exigir revisão da censura', { ceu: 10, povo: -4 }],
        r: ['Incentivar livreiros independentes', { povo: 12, tesouro: 8 }],
      },
      climax: {
        char: 'astrologo',
        prompt: 'Um erudito sugere fundir tipos em bronze para maior nitidez e longevidade nos arquivos imperiais.',
        l: ['Ficar com a argila barata', { tesouro: 10, povo: 4 }],
        r: ['Testar caracteres de bronze', { ceu: 12, tesouro: -8 }],
      },
      epilogue: {
        char: 'chanceler',
        prompt: 'Livrarias florescem em cada esquina e a alfabetização atinge níveis nunca sonhados.',
        l: ['Cobrar pequena taxa sobre papel', { tesouro: 10, povo: 2 }],
        r: ['Dotar bibliotecas públicas', { ceu: 12, povo: 8 }],
      },
    },
  },
  // 6. O Despertar Neoconfucionista
  {
    id: 'neoconfucionismo',
    title: 'O Despertar Neoconfucionista',
    stages: {
      intro: {
        char: 'astrologo',
        prompt: 'Mestres de celadon e bambu renovam os clássicos com foco na contemplação interior e na retidão moral.',
        l: ['Atenuar o rigor dos ritos', { povo: 10, ceu: -6 }],
        r: ['Apoiar a nova filosofia', { ceu: 14, tesouro: -6 }],
      },
      branchLeft: {
        char: 'chanceler',
        prompt: 'Sem consenso moral nas escolas, jovens candidatos aos exames divergem sobre o sentido do serviço público.',
        l: ['Permitir múltiplas correntes', { povo: 8, ceu: 2 }],
        r: ['Recomendar síntese clássica', { ceu: 12, tesouro: -4 }],
      },
      branchRight: {
        char: 'imperatriz',
        prompt: 'Os novos tratados enfatizam simplicidade e respeito às famílias, encantando tanto eruditos quanto artesãos.',
        l: ['Reduzir festejos da corte', { tesouro: 10, ceu: 8 }],
        r: ['Fundar círculos de debate', { ceu: 12, povo: 8, tesouro: -6 }],
      },
      climax: {
        char: 'chanceler',
        prompt: 'Propõem tornar os comentários de Zhu Xi leitura oficial dos Exames Imperiais em todo o reino.',
        l: ['Manter lista ampla de autores', { povo: 8, ceu: 4 }],
        r: ['Adotar como padrão oficial', { ceu: 14, exercito: 4 }],
      },
      epilogue: {
        char: 'astrologo',
        prompt: 'O pensamento sereno da era Song molda a ética e a estética da pintura a nanquim por gerações.',
        l: ['Imprimir coletâneas de bolso', { povo: 10, ceu: 6 }],
        r: ['Honrar os mestres nos templos', { ceu: 12, tesouro: -4 }],
      },
    },
  },
  // 7. As Reformas de Wang Anshi
  {
    id: 'wang_anshi',
    title: 'As Reformas de Wang Anshi',
    stages: {
      intro: {
        char: 'chanceler',
        prompt: 'O ministro Wang Anshi propõe crédito estatal barato aos lavradores e fim das velhas corveias em favor de impostos justos.',
        l: ['Preservar costumes conservadores', { ceu: 8, tesouro: 4, povo: -6 }],
        r: ['Aprovar as Novas Leis', { povo: 12, tesouro: 8, ceu: -8 }],
      },
      branchLeft: {
        char: 'campones',
        prompt: 'Agiotas continuam cobrando juros altos na primavera e tomando terras quando as chuvas atrasam.',
        l: ['Advertir os emprestadores', { povo: 6, tesouro: 2 }],
        r: ['Abrir empréstimos reais', { povo: 12, tesouro: -8 }],
      },
      branchRight: {
        char: 'chanceler',
        prompt: 'Velhos senadores resistem às Novas Leis alegando que funcionários locais abusam dos juros estatais.',
        l: ['Recuar em partes da reforma', { ceu: 8, povo: -4 }],
        r: ['Demitir oficiais corruptos', { ceu: 10, povo: 10, tesouro: -6 }],
      },
      climax: {
        char: 'general',
        prompt: 'As reformas também criam milícias locais para aliviar os gastos com mercenários nas fronteiras.',
        l: ['Retornar ao exército pago', { exercito: 8, tesouro: -8 }],
        r: ['Treinar milícias em rodízio', { exercito: 10, tesouro: 8 }],
      },
      epilogue: {
        char: 'chanceler',
        prompt: 'Mesmo contestadas, as Novas Leis aumentam a arrecadação e mostram que a corte ousa pensar o futuro.',
        l: ['Equilibrar antigas e novas leis', { ceu: 10, povo: 6 }],
        r: ['Manter ritmo reformista', { tesouro: 12, povo: 4 }],
      },
    },
  },
  // 8. O Relógio Astronômico de Su Song
  {
    id: 'su_song',
    title: 'A Torre do Relógio de Su Song',
    stages: {
      intro: {
        char: 'astrologo',
        prompt: 'O engenheiro Su Song projeta uma torre de doze metros movida a água com bonecos que tocam gongs a cada hora exata.',
        l: ['Contentar-se com relógios simples', { tesouro: 8, ceu: -4 }],
        r: ['Erguer a torre astronômica', { ceu: 14, tesouro: -12 }],
      },
      branchLeft: {
        char: 'chanceler',
        prompt: 'A falta de precisão nos decretos noturnos atrapalha o fecho dos portões e os turnos de guarda.',
        l: ['Dobrar toques de tambor', { exercito: 6, tesouro: -4 }],
        r: ['Aprovar ao menos o escape d\'água', { ceu: 10, tesouro: -8 }],
      },
      branchRight: {
        char: 'astrologo',
        prompt: 'Os sinos da nova torre ecoam por toda Kaifeng marcando o amanhecer com precisão surpreendente.',
        l: ['Restringir acesso à torre', { ceu: 8, exercito: 4 }],
        r: ['Permitir visitas de sábios', { ceu: 12, povo: 8 }],
      },
      climax: {
        char: 'campones',
        prompt: 'No inverno severo, a água das engrenagens congela pela madrugada e o mecanismo para em silêncio.',
        l: ['Usar óleo e braseiros aquecidos', { tesouro: -6, ceu: 10 }],
        r: ['Trocar por reservatório de areia', { povo: 6, ceu: 8 }],
      },
      epilogue: {
        char: 'astrologo',
        prompt: 'Su Song desenha cada engrenagem em um livro ilustrado para que o engenho jamais caia no esquecimento.',
        l: ['Arquivar na biblioteca real', { ceu: 10, tesouro: 4 }],
        r: ['Ensinar aprendizes mecânicos', { povo: 8, ceu: 8 }],
      },
    },
  },
  // 9. O Tratado de Chanyuan com os Liao
  {
    id: 'tratado_chanyuan',
    title: 'O Tratado de Chanyuan',
    stages: {
      intro: {
        char: 'emissario',
        prompt: 'Os guerreiros Khitan de Liao propõem paz duradoura por seda e prata anuais — muito mais barato que anos de guerra.',
        l: ['Recusar e manter a batalha', { exercito: 12, tesouro: -12, povo: -6 }],
        r: ['Assinar a paz de Chanyuan', { povo: 12, tesouro: -10, ceu: -6 }],
      },
      branchLeft: {
        char: 'general',
        prompt: 'Um longo impasse consome reservas de arroz na fronteira norte enquanto o inverno castiga ambos os lados.',
        l: ['Ordenar carga final', { exercito: -8, ceu: 8 }],
        r: ['Retomar mesa de negociação', { povo: 10, tesouro: -8 }],
      },
      branchRight: {
        char: 'mercador',
        prompt: 'A paz reabre as feiras na fronteira! Nossos lucros no comércio com o norte superam em muito a prata enviada.',
        l: ['Taxar o fluxo de fronteira', { tesouro: 14, povo: -4 }],
        r: ['Ampliar mercados de seda e chá', { tesouro: 12, povo: 10 }],
      },
      climax: {
        char: 'chanceler',
        prompt: 'Ministros discutem se o tratado é sábia economia ou mancha na dignidade do Trono do Dragão.',
        l: ['Celebrar o século de paz', { ceu: 10, povo: 10 }],
        r: ['Treinar exército em segredo', { exercito: 12, tesouro: -8 }],
      },
      epilogue: {
        char: 'emissario',
        prompt: 'As duas cortes trocam saudações anuais de irmandade enquanto cidades e lavouras prosperam.',
        l: ['Manter embaixadores fixos', { ceu: 10, tesouro: 4 }],
        r: ['Fortalecer pontes e estradas', { povo: 10, tesouro: 4 }],
      },
    },
  },
  // 10. Os Mercados Noturnos de Kaifeng
  {
    id: 'mercados_kaifeng',
    title: 'As Noites de Kaifeng',
    stages: {
      intro: {
        char: 'mercador',
        prompt: 'Os muros internos dos bairros caíram e a cidade ferve noite adentro com lanternas, sopa quente e artistas de rua.',
        l: ['Restaurar o toque de recolher', { exercito: 8, povo: -10, tesouro: -4 }],
        r: ['Liberar o comércio noturno', { tesouro: 14, povo: 10 }],
      },
      branchLeft: {
        char: 'campones',
        prompt: 'Vendedores ambulantes perdem sua renda e reclamam que a cidade adormece cedo demais para o comércio.',
        l: ['Isentar feiras matinais', { povo: 8, tesouro: -4 }],
        r: ['Reabrir até a meia-noite', { povo: 10, tesouro: 8 }],
      },
      branchRight: {
        char: 'general',
        prompt: 'Com tantos fogareiros acesos à noite, incêndios ameaçam as casas de madeira. Precisamos de bombeiros civis.',
        l: ['Impor multa para fogo solto', { tesouro: 8, povo: -4 }],
        r: ['Criar torres de vigia de fogo', { povo: 12, tesouro: -8, exercito: 4 }],
      },
      climax: {
        char: 'imperatriz',
        prompt: 'Pintores registram o brilho da capital num rolo imenso de seda mostrando pontes, barcas e multidões felizes.',
        l: ['Guardar na coleção imperial', { ceu: 10, tesouro: 4 }],
        r: ['Expor cópias na festa anual', { povo: 12, ceu: 8 }],
      },
      epilogue: {
        char: 'mercador',
        prompt: 'Kaifeng torna-se a cidade mais vibrante do planeta sob o governo Song.',
        l: ['Taxar alvarás de taverna', { tesouro: 12, povo: -4 }],
        r: ['Manter a cidade iluminada', { povo: 12, ceu: 4 }],
      },
    },
  },
  // 11. O Mestre Pintor e o Imperador Artista
  {
    id: 'imperador_artista',
    title: 'A Academia de Pintura',
    stages: {
      intro: {
        char: 'imperatriz',
        prompt: 'Eruditos querem criar uma Academia Real de Pintura onde candidatos sejam avaliados por um único verso poético.',
        l: ['Focar só em engenharia e armas', { exercito: 10, ceu: -6 }],
        r: ['Abrir a Academia de Pintura', { ceu: 14, tesouro: -8, povo: 6 }],
      },
      branchLeft: {
        char: 'chanceler',
        prompt: 'Artistas partem para mosteiros distantes onde pintam montanhas de névoa sem apoio da coroa.',
        l: ['Encomendar obras pontuais', { tesouro: -4, ceu: 6 }],
        r: ['Convidar mestres à corte', { ceu: 10, tesouro: -6 }],
      },
      branchRight: {
        char: 'astrologo',
        prompt: 'O tema do concurso é: "Aroma de flores após a passagem dos cavalos". Um pintor desenha borboletas seguindo cascos!',
        l: ['Premiar o realismo exato', { ceu: 8, tesouro: 4 }],
        r: ['Premiar a poesia silenciosa', { ceu: 14, povo: 6 }],
      },
      climax: {
        char: 'chanceler',
        prompt: 'Ministros lembram com gentileza que a beleza não deve distrair o trono das fronteiras setentrionais.',
        l: ['Equilibrar artes e vigília', { exercito: 8, ceu: 8 }],
        r: ['Manter o mecenato firme', { ceu: 12, tesouro: -6 }],
      },
      epilogue: {
        char: 'imperatriz',
        prompt: 'A delicadeza das garças, bambus e neblinas da era Song torna-se o auge eterno da arte oriental.',
        l: ['Preservar em seda tratada', { ceu: 10, povo: 4 }],
        r: ['Ensinar jovens calígrafos', { povo: 10, ceu: 6 }],
      },
    },
  },
  // 12. A Defesa do Rio Yangtzé
  {
    id: 'defesa_yangtze',
    title: 'A Defesa do Rio Yangtzé',
    stages: {
      intro: {
        char: 'general',
        prompt: 'As águas largas do Yangtzé são nossa muralha natural. Podemos erguer correntes de ferro e fortalezas nos dois bancos.',
        l: ['Confiar apenas na correnteza', { tesouro: 8, exercito: -8 }],
        r: ['Erguer fortes e correntes', { exercito: 12, tesouro: -12 }],
      },
      branchLeft: {
        char: 'mercador',
        prompt: 'Batedores estrangeiros sondam as margens rasas durante a seca de inverno. Os barqueiros temem ataques.',
        l: ['Proibir navegação noturna', { tesouro: -6, exercito: 6 }],
        r: ['Construir torres de sinal', { exercito: 10, tesouro: -8 }],
      },
      branchRight: {
        char: 'campones',
        prompt: 'As fortificações protegem também as aldeias pesqueiras e armazéns de chá contra saqueadores.',
        l: ['Restringir acesso aos fortes', { exercito: 8, povo: -4 }],
        r: ['Acolher famílias em alertas', { povo: 12, exercito: 6 }],
      },
      climax: {
        char: 'general',
        prompt: 'Uma frota inimiga testa a passagem ao alvorecer! Nossas correntes e arqueiros seguram o estreito.',
        l: ['Descer barcos incendiários', { exercito: 14, tesouro: -8 }],
        r: ['Exigir rendição sob fogo', { exercito: 10, ceu: 8 }],
      },
      epilogue: {
        char: 'chanceler',
        prompt: 'O grande rio permanece inviolável e assegura anos serenos para o comércio meridional.',
        l: ['Reduzir taxa dos barqueiros', { povo: 10, tesouro: 4 }],
        r: ['Manter a frota sempre pronta', { exercito: 10, tesouro: -4 }],
      },
    },
  },
  // 13. O General Yue Fei e as Doze Tábuas de Ouro
  {
    id: 'yue_fei',
    title: 'As Doze Tábuas de Ouro',
    stages: {
      intro: {
        char: 'general',
        prompt: 'O leal general Yue Fei avança sobre terras perdidas ao norte com disciplina impecável e clamor popular.',
        l: ['Frear o avanço por cautela', { tesouro: 8, exercito: -8, povo: -6 }],
        r: ['Apoiar a marcha do norte', { exercito: 14, povo: 10, tesouro: -12 }],
      },
      branchLeft: {
        char: 'chanceler',
        prompt: 'O chanceler teme que uma vitória total fortaleça demais o general e irrite os vizinhos antes da paz.',
        l: ['Enviar carta de advertência', { ceu: -6, exercito: -6 }],
        r: ['Deixar que defenda a fronteira', { exercito: 8, povo: 6 }],
      },
      branchRight: {
        char: 'general',
        prompt: 'Às portas de uma grande vitória, o conselho pede enviar doze tábuas de ouro ordenando o recuo imediato.',
        l: ['Enviar as tábuas de recuo', { tesouro: 10, povo: -12, exercito: -10, ceu: -6 }],
        r: ['Recusar parar o herói', { exercito: 12, povo: 12, tesouro: -10 }],
      },
      climax: {
        char: 'campones',
        prompt: 'O povo canta nas ruas o lema de Yue Fei: não morrer de fome, não saquear, não desistir da pátria.',
        l: ['Acalmar multidões com grãos', { povo: 10, tesouro: -8 }],
        r: ['Honrar publicamente o general', { ceu: 12, povo: 12, exercito: 6 }],
      },
      epilogue: {
        char: 'chanceler',
        prompt: 'Um templo dedicado à lealdade guarda a memória do episódio, lembrando o preço da honra e da paz.',
        l: ['Cultivar a memória em paz', { ceu: 12, povo: 6 }],
        r: ['Fortalecer disciplina militar', { exercito: 10, ceu: 4 }],
      },
    },
  },
  // 14. A Nova Capital em Hangzhou
  {
    id: 'hangzhou',
    title: 'Os Jardins de Hangzhou',
    stages: {
      intro: {
        char: 'imperatriz',
        prompt: 'Cercada por colinas verdes e pelo Lago Oeste, Hangzhou é vista como refúgio sublime para a corte do sul.',
        l: ['Manter corte em cidade militar', { exercito: 10, ceu: -4 }],
        r: ['Embelezar Hangzhou como capital', { ceu: 12, povo: 10, tesouro: -12 }],
      },
      branchLeft: {
        char: 'mercador',
        prompt: 'Mercadores lamentam a falta de palácios amplos para receber embaixadas marítimas no verão.',
        l: ['Usar pavilhões provisórios', { tesouro: 6, ceu: -4 }],
        r: ['Construir cais e pousadas', { tesouro: -8, povo: 8 }],
      },
      branchRight: {
        char: 'campones',
        prompt: 'As pontes e casas de chá do Lago Oeste multiplicam empregos para barqueiros, pintores e tecelões.',
        l: ['Taxar barcos de passeio', { tesouro: 12, povo: -4 }],
        r: ['Manter passeios livres', { povo: 12, ceu: 6 }],
      },
      climax: {
        char: 'astrologo',
        prompt: 'Poetas chamam Hangzhou de céu na terra, mas lembram que não devemos esquecer os antigos vales do norte.',
        l: ['Consagrar altar à reunificação', { ceu: 12, exercito: 6 }],
        r: ['Celebrar a paz presente', { povo: 12, tesouro: 6 }],
      },
      epilogue: {
        char: 'imperatriz',
        prompt: 'As lanternas flutuam sobre o lago sereno enquanto o comércio enriquece toda a costa sul.',
        l: ['Cuidar dos canais da cidade', { povo: 10, tesouro: -4 }],
        r: ['Expandir armazéns portuários', { tesouro: 12, povo: 2 }],
      },
    },
  },
  // 15. Os Fornos de Jade Celadon de Longquan
  {
    id: 'celadon_longquan',
    title: 'O Celadon de Longquan',
    stages: {
      intro: {
        char: 'mercador',
        prompt: 'Os fornos de Longquan criaram um esmalte verde-jade tão límpido que nobres acreditam que ele detecta venenos na taça.',
        l: ['Produzir apenas para o trono', { ceu: 10, tesouro: -4 }],
        r: ['Exportar lotes ao mundo inteiro', { tesouro: 14, povo: 6 }],
      },
      branchLeft: {
        char: 'eunuco',
        prompt: 'Os mestres oleiros pedem permissão para vender tigelas secundárias nas feiras locais e manter seus fornos acesos.',
        l: ['Proibir vendas fora do palácio', { ceu: 6, povo: -6 }],
        r: ['Liberar lotes comuns', { povo: 10, tesouro: 6 }],
      },
      branchRight: {
        char: 'emissario',
        prompt: 'Sultões e reis estrangeiros disputam cada prato celadon em Quanzhou, pagando em prata e mirra.',
        l: ['Exigir tributo honorário', { ceu: 8, tesouro: 8 }],
        r: ['Dobrar capacidade dos fornos', { tesouro: 16, povo: 6, ceu: -4 }],
      },
      climax: {
        char: 'imperatriz',
        prompt: 'Um vaso em forma de lótus sem nenhuma imperfeição é entregue como presente máximo da estação.',
        l: ['Exibir no templo celestial', { ceu: 12, povo: 4 }],
        r: ['Usar nos banquetes oficiais', { ceu: 8, tesouro: 6 }],
      },
      epilogue: {
        char: 'mercador',
        prompt: 'A porcelana celadon viaja por quatro oceanos levando o nome sereno da dinastia Song.',
        l: ['Carimbar selo real nos fundos', { tesouro: 12, ceu: 4 }],
        r: ['Recompensar famílias oleiras', { povo: 12, ceu: 4 }],
      },
    },
  },
  // 16. A Marinha de Rodas de Pás
  {
    id: 'rodas_pas',
    title: 'A Marinha de Rodas de Pás',
    stages: {
      intro: {
        char: 'general',
        prompt: 'Engenheiros desenharam navios de guerra movidos a rodas de pás acionadas por pedais — rápidos mesmo sem vento.',
        l: ['Confiar nos barcos à vela', { tesouro: 8, exercito: -6 }],
        r: ['Construir a frota de pás', { exercito: 14, tesouro: -12 }],
      },
      branchLeft: {
        char: 'campones',
        prompt: 'Pescadores reclamam da lentidão das patrulhas em dias de calmaria contra saqueadores do lago.',
        l: ['Usar botes leves a remo', { tesouro: -4, exercito: 6 }],
        r: ['Encomendar dois navios de pás', { exercito: 10, tesouro: -8 }],
      },
      branchRight: {
        char: 'general',
        prompt: 'As grandes embarcações carregam catapultas leves e cruzam a correnteza com facilidade assombrosa.',
        l: ['Patrulhar apenas a capital', { exercito: 8, tesouro: 4 }],
        r: ['Proteger todo o grande lago', { exercito: 12, povo: 8, tesouro: -6 }],
      },
      climax: {
        char: 'general',
        prompt: 'Um grande confronto fluvial testa a invenção: nossas rodas giram velozes contra o vento e rompem a linha inimiga!',
        l: ['Perseguir até a margem oposta', { exercito: 14, tesouro: -6 }],
        r: ['Consolidar o domínio das águas', { exercito: 10, povo: 8 }],
      },
      epilogue: {
        char: 'chanceler',
        prompt: 'Os estaleiros do sul viram orgulho técnico e impedem novas travessias hostis pelo rio.',
        l: ['Treinar mais construtores', { exercito: 10, povo: 4 }],
        r: ['Usar engenho em barcos civis', { tesouro: 12, povo: 6 }],
      },
    },
  },
  // 17. O Comércio de Especiarias em Quanzhou
  {
    id: 'quanzhou',
    title: 'O Porto de Quanzhou',
    stages: {
      intro: {
        char: 'mercador',
        prompt: 'Quanzhou torna-se o maior porto do oceano: árabes, indianos e javaneses descarregam pimenta, marfim e perfumes.',
        l: ['Centralizar tudo em Cantão', { tesouro: 4, povo: -4 }],
        r: ['Expandir as docas de Quanzhou', { tesouro: 16, povo: 8 }],
      },
      branchLeft: {
        char: 'mercador',
        prompt: 'Filas de navios aguardam berços no estuário; muitos capitães navegam para ilhas rivais em busca de descarga.',
        l: ['Cobrar multa por atraso', { tesouro: 6, povo: -6 }],
        r: ['Construir trapiches extras', { tesouro: -8, povo: 8 }],
      },
      branchRight: {
        char: 'emissario',
        prompt: 'Comunidades estrangeiras pedem permissão para manter seus templos e juízes internos nas ruas do cais.',
        l: ['Exigir lei comum imperial', { ceu: 8, exercito: 4 }],
        r: ['Respeitar costumes em paz', { povo: 12, tesouro: 8 }],
      },
      climax: {
        char: 'chanceler',
        prompt: 'Os impostos portuários de Quanzhou já sustentam quase um terço da folha da corte nesta temporada.',
        l: ['Guardar em prata pura', { tesouro: 14, ceu: 4 }],
        r: ['Investir em pontes de pedra', { povo: 14, tesouro: -6 }],
      },
      epilogue: {
        char: 'astrologo',
        prompt: 'As grandes pontes de pedra e torres gêmeas de Quanzhou dão boas-vindas aos barcos de todo o mundo.',
        l: ['Consagrar as torres ao mar', { ceu: 10, povo: 6 }],
        r: ['Manter tarifas justas e fixas', { tesouro: 12, povo: 4 }],
      },
    },
  },
  // 18. A Academia da Gruta do Cervo Branco
  {
    id: 'cervo_branco',
    title: 'A Gruta do Cervo Branco',
    stages: {
      intro: {
        char: 'astrologo',
        prompt: 'Entre pinheiros e cachoeiras, mestres propõem restaurar a antiga Academia da Gruta do Cervo Branco.',
        l: ['Concentrar verba na capital', { tesouro: 8, ceu: -4 }],
        r: ['Restaurar o refúgio de saber', { ceu: 14, povo: 8, tesouro: -10 }],
      },
      branchLeft: {
        char: 'chanceler',
        prompt: 'Estudantes sem apoio reúnem-se em cabanas precárias para ler clássicos sob a neve das montanhas.',
        l: ['Apenas doar livros usados', { ceu: 6, tesouro: 4 }],
        r: ['Enviar madeira e papel', { ceu: 10, tesouro: -6 }],
      },
      branchRight: {
        char: 'astrologo',
        prompt: 'Sábios de diferentes escolas cruzam vales inteiros para debater justiça, mente e natureza.',
        l: ['Fixar regras rígidas de aula', { ceu: 8, exercito: 2 }],
        r: ['Incentivar diálogo aberto', { ceu: 12, povo: 10 }],
      },
      climax: {
        char: 'chanceler',
        prompt: 'As normas de conduta da academia — sinceridade, estudo amplo, reflexão — viralizam por todas as províncias.',
        l: ['Exigir nos cargos públicos', { ceu: 12, tesouro: 4 }],
        r: ['Distribuir em tábuas às escolas', { povo: 12, ceu: 8 }],
      },
      epilogue: {
        char: 'astrologo',
        prompt: 'O som das águas mistura-se às leituras ao amanhecer, elevando a alma de toda uma geração.',
        l: ['Isentar terras da academia', { ceu: 10, tesouro: -4 }],
        r: ['Premiar os melhores ensaios', { povo: 10, ceu: 6 }],
      },
    },
  },
  // 19. Os Bancos de Prata e Letras de Câmbio
  {
    id: 'bancos_prata',
    title: 'As Casas de Câmbio',
    stages: {
      intro: {
        char: 'mercador',
        prompt: 'Mercadores criam guildas financeiras que financiam armazéns, pontes e navios em troca de pequenos juros.',
        l: ['Restringir ao crédito rural', { povo: 8, tesouro: -4 }],
        r: ['Regular e incentivar as guildas', { tesouro: 14, povo: 6 }],
      },
      branchLeft: {
        char: 'campones',
        prompt: 'Sem crédito oficial, pequenos tecelões dependem de juros abusivos para comprar fios na colheita.',
        l: ['Multar juros excessivos', { povo: 8, tesouro: -2 }],
        r: ['Abrir balcão público barato', { povo: 12, tesouro: -8 }],
      },
      branchRight: {
        char: 'chanceler',
        prompt: 'Um grande mercador tenta especular com o preço do arroz usando letras de crédito em três cidades.',
        l: ['Tolerar pelo imposto pago', { tesouro: 10, povo: -8 }],
        r: ['Intervir para conter o preço', { povo: 12, tesouro: -4, ceu: 6 }],
      },
      climax: {
        char: 'mercador',
        prompt: 'O sistema de crédito maduro permite dobrar o número de oficinas de seda e porcelana em dois anos.',
        l: ['Taxar lucros financeiros', { tesouro: 14, povo: -2 }],
        r: ['Manter juros estáveis', { povo: 10, tesouro: 10 }],
      },
      epilogue: {
        char: 'chanceler',
        prompt: 'Regras claras de contabilidade protegem tanto o artesão humilde quanto os cofres imperiais.',
        l: ['Exigir livros abertos anuais', { ceu: 10, tesouro: 6 }],
        r: ['Premiar guildas honestas', { povo: 10, ceu: 6 }],
      },
    },
  },
  // 20. A Ponte do Arco-Íris sobre o Bian
  {
    id: 'ponte_arco_iris',
    title: 'A Ponte do Arco-Íris',
    stages: {
      intro: {
        char: 'campones',
        prompt: 'Os pilares de pedra travam os barcos grandes no rio Bian. Um carpinteiro propõe um arco de madeira sem pilares!',
        l: ['Manter pontes de apoio fixo', { tesouro: 8, povo: -4 }],
        r: ['Erguer a ponte em arco', { povo: 12, tesouro: -10, ceu: 6 }],
      },
      branchLeft: {
        char: 'mercador',
        prompt: 'Em dias de cheia, troncos prendem-se nos pilares antigos e ameaçam derrubar a travessia central.',
        l: ['Proibir carga pesada na cheia', { tesouro: -6, povo: 4 }],
        r: ['Testar o arco sem pilares', { povo: 10, tesouro: -8 }],
      },
      branchRight: {
        char: 'campones',
        prompt: 'As vigas encaixam-se com precisão sem um único prego de ferro! Multidões param para ver o prodígio.',
        l: ['Cobrar pequeno pedágio', { tesouro: 10, povo: -4 }],
        r: ['Travessia gratuita à cidade', { povo: 14, ceu: 6 }],
      },
      climax: {
        char: 'mercador',
        prompt: 'Os maiores juncos passam sob o arco livre com mastros baixos, reduzindo filas pela metade.',
        l: ['Multiplicar pontes nos canais', { povo: 12, tesouro: -8 }],
        r: ['Rever taxas fluviais', { tesouro: 12, povo: 6 }],
      },
      epilogue: {
        char: 'imperatriz',
        prompt: 'A ponte do arco-íris entra nos álbuns de pintura como símbolo da engenhosidade Song.',
        l: ['Premiar o mestre carpinteiro', { ceu: 10, povo: 6 }],
        r: ['Documentar a técnica em livro', { ceu: 12, tesouro: -2 }],
      },
    },
  },
  // 21. A Inflação das Notas Huizi
  {
    id: 'inflacao_huizi',
    title: 'A Crise das Notas Huizi',
    stages: {
      intro: {
        char: 'chanceler',
        prompt: 'Emissões de guerra desvalorizaram as notas Huizi. Padeiros e alfaiates já recusam papel nos mercados.',
        l: ['Imprimir ainda mais notas', { tesouro: 10, povo: -14, ceu: -8 }],
        r: ['Retirar excesso e dar lastro', { povo: 12, tesouro: -12, ceu: 8 }],
      },
      branchLeft: {
        char: 'campones',
        prompt: 'O preço do arroz triplicou numa única lua e famílias fazem fila nos templos pedindo comida.',
        l: ['Tabelar preços à força', { exercito: 6, povo: -8 }],
        r: ['Aceitar impostos em papel velho', { povo: 12, tesouro: -10 }],
      },
      branchRight: {
        char: 'mercador',
        prompt: 'Com a retirada do papel sobressalente e garantia de prata, a confiança nas bancas começa a voltar.',
        l: ['Acelerar recolhimento', { ceu: 10, tesouro: -6 }],
        r: ['Emitir notas seladas novas', { tesouro: 10, povo: 6 }],
      },
      climax: {
        char: 'chanceler',
        prompt: 'Na praça central, funcionários queimam pilhas de notas antigas diante do povo para provar compromisso.',
        l: ['Juramento de limite eterno', { ceu: 12, povo: 10 }],
        r: ['Guardar parte como reserva', { tesouro: 8, ceu: -4 }],
      },
      epilogue: {
        char: 'mercador',
        prompt: 'Os preços estabilizam e os negócios voltam ao compasso sereno da prata pesada.',
        l: ['Fiscalizar casas de impressão', { ceu: 10, tesouro: 6 }],
        r: ['Incentivar depósitos em metal', { tesouro: 10, povo: 4 }],
      },
    },
  },
  // 22. As Guerras contra os Tangutes de Xia
  {
    id: 'tangutes_xia',
    title: 'Os Tangutes de Xia',
    stages: {
      intro: {
        char: 'general',
        prompt: 'O reino de Xia Ocidental domina passagens de cavalos e desafia nossas guarnições com ataques velozes no deserto.',
        l: ['Negociar troca de chá e prata', { tesouro: -10, povo: 8 }],
        r: ['Erguer linha de fortes novos', { exercito: 12, tesouro: -12 }],
      },
      branchLeft: {
        char: 'emissario',
        prompt: 'Os Tangutes aceitam trégua desde que as feiras de fronteira reabram para sal e seda.',
        l: ['Restringir venda de sal', { tesouro: 6, povo: -4 }],
        r: ['Abrir feiras com escolta', { tesouro: 12, povo: 8 }],
      },
      branchRight: {
        char: 'general',
        prompt: 'Nossos soldados dominam os vales altos, mas o transporte de água pelo deserto exige centenas de mulas.',
        l: ['Apenas defender o alto rio', { exercito: 8, tesouro: 4 }],
        r: ['Cavar cisternas nos passos', { exercito: 12, tesouro: -10 }],
      },
      climax: {
        char: 'chanceler',
        prompt: 'Um tratado equilibra fronteiras fixas e evita novas expedições sangrentas sob o sol árido.',
        l: ['Aceitar a paz com honra', { povo: 12, ceu: 8 }],
        r: ['Manter tropas prontas no vale', { exercito: 12, tesouro: -6 }],
      },
      epilogue: {
        char: 'emissario',
        prompt: 'Caravanas voltam a cruzar as dunas levando papel Song e trazendo lã e jade.',
        l: ['Taxar caravanas do oeste', { tesouro: 12, povo: 2 }],
        r: ['Preservar paz por troca livre', { povo: 10, ceu: 6 }],
      },
    },
  },
  // 23. O Arroz Precoce de Champa
  {
    id: 'arroz_champa',
    title: 'O Arroz de Champa',
    stages: {
      intro: {
        char: 'campones',
        prompt: 'Um grão de arroz trazido do sul amadurece na metade do tempo e resiste à seca — permitindo duas colheitas ao ano!',
        l: ['Confiar só no arroz antigo', { ceu: 4, tesouro: 6 }],
        r: ['Distribuir sementes de Champa', { povo: 14, tesouro: -10 }],
      },
      branchLeft: {
        char: 'campones',
        prompt: 'Uma estiagem precoce ameaça a safra comum nas encostas secas. Lavradores lembram do grão estrangeiro.',
        l: ['Importar grãos para consumo', { tesouro: -10, povo: 6 }],
        r: ['Trazer lotes para plantio', { povo: 12, tesouro: -8 }],
      },
      branchRight: {
        char: 'campones',
        prompt: 'Com duas safras por ano, terraços sobem pelas montanhas e famílias inteiras respiram aliviadas.',
        l: ['Cobrar tributo na segunda safra', { tesouro: 12, povo: -6 }],
        r: ['Isentar nos primeiros anos', { povo: 14, tesouro: -4 }],
      },
      climax: {
        char: 'chanceler',
        prompt: 'A fartura duplica os celeiros estatais e sustenta o crescimento de novas vilas artesanais.',
        l: ['Guardar reservas contra cheias', { povo: 12, ceu: 6 }],
        r: ['Exportar excedentes por prata', { tesouro: 14, povo: 6 }],
      },
      epilogue: {
        char: 'astrologo',
        prompt: 'Um pequeno manual agrícola com desenhos claros ensina os terraços a cada condado meridional.',
        l: ['Imprimir na prensa móvel', { povo: 12, ceu: 6 }],
        r: ['Arquivar no ministério rural', { ceu: 8, tesouro: 4 }],
      },
    },
  },
  // 24. A Medicina Forense de Song Ci
  {
    id: 'song_ci',
    title: 'Os Registros de Song Ci',
    stages: {
      intro: {
        char: 'chanceler',
        prompt: 'O juiz Song Ci propõe um manual prático para investigar mortes e evitar condenações injustas por tortura.',
        l: ['Manter confissões tradicionais', { exercito: 6, povo: -8 }],
        r: ['Adotar o manual de Song Ci', { ceu: 12, povo: 12, tesouro: -6 }],
      },
      branchLeft: {
        char: 'campones',
        prompt: 'Um erro judicial numa vila provocou revolta contra o magistrado local. O povo exige provas claras.',
        l: ['Trocar apenas o juiz local', { povo: 6, ceu: 2 }],
        r: ['Enviar inspetores de Song Ci', { povo: 12, ceu: 10 }],
      },
      branchRight: {
        char: 'astrologo',
        prompt: 'Estudando marcas, venenos e insetos, os peritos descobrem verdades ocultas e absolvem inocentes.',
        l: ['Limitar uso a casos graves', { tesouro: 6, povo: 4 }],
        r: ['Treinar juízes em todo o reino', { ceu: 12, povo: 10, tesouro: -6 }],
      },
      climax: {
        char: 'chanceler',
        prompt: 'Um caso na capital expõe um nobre que tentou forjar o suicídio de um servo. Sua decisão define o valor da lei.',
        l: ['Abrandar pena pelo sobrenome', { tesouro: 8, ceu: -10 }],
        r: ['Julgar igualmente pela verdade', { ceu: 14, povo: 12 }],
      },
      epilogue: {
        char: 'chanceler',
        prompt: 'O livro "Lavando as Injustiças" torna-se orgulho dos tribunais imperiais por séculos.',
        l: ['Imprimir para cada província', { ceu: 10, povo: 8 }],
        r: ['Guardar na câmara da justiça', { ceu: 10, tesouro: 4 }],
      },
    },
  },
  // 25. As Casas de Chá e Teatros Populares
  {
    id: 'teatros_populares',
    title: 'Os Teatros Populares',
    stages: {
      intro: {
        char: 'imperatriz',
        prompt: 'No coração das cidades surgem palcos cobertos com marionetes, contadores de histórias e óperas cheias de vida.',
        l: ['Restringir espetáculos à corte', { ceu: 8, povo: -8 }],
        r: ['Permitir teatros nos bairros', { povo: 14, tesouro: 6 }],
      },
      branchLeft: {
        char: 'mercador',
        prompt: 'Donos de casas de chá lamentam perda de clientes e alegam que histórias educativas acalmam o povo.',
        l: ['Apenas liberar em feriados', { povo: 6, tesouro: 4 }],
        r: ['Autorizar palcos pequenos', { povo: 10, tesouro: 6 }],
      },
      branchRight: {
        char: 'eunuco',
        prompt: 'Uma peça satírica ridiculariza ministros lentos e arranca gargalhadas de centenas de cidadãos.',
        l: ['Interditar a trupe zombeteira', { ceu: 6, povo: -8 }],
        r: ['Rir da sátira com sabedoria', { povo: 12, ceu: 8 }],
      },
      climax: {
        char: 'campones',
        prompt: 'Atores narram grandes feitos históricos para quem nunca leu um livro, despertando amor pelo império.',
        l: ['Patrocinar sagas heroicas', { ceu: 10, povo: 10, tesouro: -6 }],
        r: ['Deixar repertório livre', { povo: 12, tesouro: 6 }],
      },
      epilogue: {
        char: 'imperatriz',
        prompt: 'Mesmo em noites de chuva, lanternas quentes iluminam as plateias onde ricos e humildes riem juntos.',
        l: ['Cobrar licença anual modesta', { tesouro: 10, povo: 2 }],
        r: ['Manter teatros como bem público', { povo: 12, ceu: 4 }],
      },
    },
  },
  // 26. Os Diques do Lago Oeste
  {
    id: 'diques_lago_oeste',
    title: 'Os Diques do Lago Oeste',
    stages: {
      intro: {
        char: 'chanceler',
        prompt: 'Ervas aquáticas entopem o Lago Oeste e ameaçam inundar bairros inteiros. Um poeta-governador propõe dragá-lo.',
        l: ['Adiar limpeza pelo custo', { tesouro: 8, povo: -8 }],
        r: ['Dragagem e novo dique florido', { povo: 12, tesouro: -10, ceu: 6 }, { addFlags: ['diques_reforcados'] }],
      },
      branchLeft: {
        char: 'campones',
        prompt: 'Chuvas pesadas transbordam as margens enlameadas e inundam hortas de lótus e arrozais próximos.',
        l: ['Enviar apenas cestos de terra', { povo: -4, tesouro: -4 }],
        r: ['Erguer o dique completo agora', { povo: 12, tesouro: -10 }, { addFlags: ['diques_reforcados'] }],
      },
      branchRight: {
        char: 'campones',
        prompt: 'Com a lama retirada, erguem-se seis pontes curvas cercadas de salgueiros e pessegueiros em flor.',
        l: ['Taxar barcos de passeio', { tesouro: 10, povo: -4 }],
        r: ['Preservar como jardim do povo', { povo: 14, ceu: 8 }],
      },
      climax: {
        char: 'mercador',
        prompt: 'A água limpa irriga mil hectares de arroz abaixo das comportas e garante pesca farta no verão.',
        l: ['Exportar raízes de lótus', { tesouro: 12, povo: 6 }],
        r: ['Guardar reserva de água limpa', { povo: 12, ceu: 6 }],
      },
      epilogue: {
        char: 'imperatriz',
        prompt: 'Ao entardecer, a sombra do dique refletida na água é celebrada como a mais bela paisagem do sul.',
        l: ['Contratar jardineiros fixos', { povo: 8, tesouro: -4 }],
        r: ['Erguer estela ao governador', { ceu: 12, povo: 4 }],
      },
    },
  },
  // 27. O Tratado de Paz de Shaoxing
  {
    id: 'paz_shaoxing',
    title: 'O Tratado de Shaoxing',
    stages: {
      intro: {
        char: 'emissario',
        prompt: 'Emissários do norte oferecem paz definitiva fixando o rio Huai como fronteira, mediante pagamento de seda e prata.',
        l: ['Recusar dividir o império', { exercito: 12, ceu: 8, tesouro: -10 }],
        r: ['Aceitar o tratado pela paz', { povo: 12, tesouro: -12, ceu: -6 }],
      },
      branchLeft: {
        char: 'general',
        prompt: 'Os anos de batalha desgastam cidades fronteiriças e esgotam cavalos. Precisamos decidir a próxima campanha.',
        l: ['Manter guerra de desgaste', { exercito: 8, povo: -10 }],
        r: ['Buscar trégua temporária', { povo: 10, tesouro: -6 }],
      },
      branchRight: {
        char: 'mercador',
        prompt: 'A paz reduz gastos militares e permite que nossos navios mercantes multipliquem lucros pelo oceano.',
        l: ['Investir economia na frota', { tesouro: 14, exercito: 6 }],
        r: ['Baixar impostos das vilas', { povo: 14, tesouro: -4 }],
      },
      climax: {
        char: 'chanceler',
        prompt: 'A corte divide-se entre os que sonham com o retorno ao norte e os que abraçam a prosperidade meridional.',
        l: ['Educar tropas para o futuro', { exercito: 12, ceu: 6 }],
        r: ['Consagrar as cidades do sul', { povo: 12, tesouro: 8 }],
      },
      epilogue: {
        char: 'astrologo',
        prompt: 'Os escribas registram o acordo com cautela, sabendo que toda fronteira é provisória sob o Céu.',
        l: ['Vigiar os passos do rio Huai', { exercito: 10, tesouro: -4 }],
        r: ['Apoiar academias e artes', { ceu: 12, povo: 6 }],
      },
    },
  },
  // 28. A Crise das Siderurgias de Carvão
  {
    id: 'siderurgias_carvao',
    title: 'Os Fornos de Carvão',
    stages: {
      intro: {
        char: 'mercador',
        prompt: 'Com a lenha escassa, ferreiros passaram a usar carvão mineral para fundir ferro em escala inédita para arados e sinos.',
        l: ['Limitar uso pelo fumo denso', { povo: 8, tesouro: -6 }],
        r: ['Expandir minas de carvão', { tesouro: 14, exercito: 8, povo: -6 }],
      },
      branchLeft: {
        char: 'general',
        prompt: 'A falta de ferro encarece pontas de flecha e aros de carroça nas províncias próximas às estepes.',
        l: ['Importar minério caro', { tesouro: -8, exercito: 6 }],
        r: ['Abrir duas minas estatais', { exercito: 10, tesouro: -4 }],
      },
      branchRight: {
        char: 'campones',
        prompt: 'Mineiros pedem vigas melhores nos túneis e água limpa longe da poeira negra das forjas.',
        l: ['Exigir cotas mais altas', { tesouro: 12, povo: -10 }],
        r: ['Investir em segurança mineral', { povo: 12, tesouro: -8 }],
      },
      climax: {
        char: 'mercador',
        prompt: 'A produção de ferro atinge recordes históricos, fornecendo sinos, pontes, arados e moedas a baixo custo.',
        l: ['Armar novas companhias', { exercito: 12, tesouro: 4 }],
        r: ['Vender arados baratos ao campo', { povo: 14, tesouro: 8 }],
      },
      epilogue: {
        char: 'chanceler',
        prompt: 'Os engenheiros registram técnicas de foles hidráulicos para multiplicar ainda mais o rendimento das forjas.',
        l: ['Guardar nos arquivos reais', { ceu: 8, exercito: 6 }],
        r: ['Espalhar às oficinas locais', { tesouro: 12, povo: 6 }],
      },
    },
  },
  // 29. A Embaixada das Estepes do Norte
  {
    id: 'embaixada_estepes',
    title: 'Os Cavaleiros das Estepes',
    stages: {
      intro: {
        char: 'emissario',
        prompt: 'Um novo poder ergue-se nas estepes distantes e envia cavaleiros para estudar nossas fortalezas e pedir presentes.',
        l: ['Recusar contato com estranhos', { exercito: 8, ceu: 4 }],
        r: ['Ouvir atentamente os enviados', { ceu: 10, tesouro: -6 }],
      },
      branchLeft: {
        char: 'general',
        prompt: 'Os batedores afirmam que a disciplina dos novos cavaleiros é mais veloz que qualquer tribo conhecida.',
        l: ['Aumentar patrulhas de fronteira', { exercito: 10, tesouro: -6 }],
        r: ['Enviar espiões diplomáticos', { tesouro: -8, ceu: 8 }],
      },
      branchRight: {
        char: 'emissario',
        prompt: 'Os enviados oferecem aliança contra inimigos comuns em troca de acesso livre aos nossos mercados de prata.',
        l: ['Aceitar aliança com cautela', { exercito: 10, tesouro: -6 }],
        r: ['Recusar entregar os segredos', { ceu: 10, exercito: 6 }],
      },
      climax: {
        char: 'chanceler',
        prompt: 'Sábios lembram que acordos com grandes potências da estepe exigem muros sólidos por trás do sorriso.',
        l: ['Dobrar estoques de pólvora', { exercito: 12, tesouro: -8 }],
        r: ['Construir cais alternativos', { tesouro: 10, povo: 8 }],
      },
      epilogue: {
        char: 'astrologo',
        prompt: 'Os ventos do norte anunciam anos decisivos. O império mantém seus olhos atentos ao horizonte.',
        l: ['Reforçar torres de vigia', { exercito: 10, tesouro: -4 }],
        r: ['Promover união entre ministros', { ceu: 12, povo: 4 }],
      },
    },
  },
  // 30. O Cerco de Xiangyang
  {
    id: 'xiangyang',
    title: 'O Cerco de Xiangyang',
    stages: {
      intro: {
        char: 'general',
        prompt: 'As cidades gêmeas de Xiangyang guardam a entrada do Yangtzé. Um cerco longo ameaça quebrar sua resistência.',
        l: ['Poupar tropas em reserva', { tesouro: 8, exercito: -10 }],
        r: ['Enviar comboio de socorro', { exercito: 12, tesouro: -12, povo: 6 }],
      },
      branchLeft: {
        char: 'campones',
        prompt: 'Famílias da margem enviam barcos pequenos na neblina levando arroz e remédios aos sitiados.',
        l: ['Premiar a coragem civil', { povo: 12, tesouro: -6 }],
        r: ['Cobrir passagem com arqueiros', { exercito: 8, povo: 6 }],
      },
      branchRight: {
        char: 'general',
        prompt: 'O inimigo monta grandes catapultas de contrapeso além do alcance de nossas flechas.',
        l: ['Reforçar muros com sacos de barro', { exercito: 8, tesouro: -6 }],
        r: ['Sair em ataque noturno ousado', { exercito: 12, tesouro: -10, ceu: -4 }],
      },
      climax: {
        char: 'general',
        prompt: 'Cinco anos de resistência heroica transformam os defensores em lenda. Chega a hora da última decisão.',
        l: ['Negociar saída honrosa', { povo: 12, exercito: -6 }],
        r: ['Combater até a última flecha', { exercito: 12, ceu: 12, povo: -8 }],
      },
      epilogue: {
        char: 'chanceler',
        prompt: 'As canções sobre a bravura de Xiangyang ecoam por toda a corte e unem as províncias remanescentes.',
        l: ['Amparar viúvas e veteranos', { povo: 12, tesouro: -6 }],
        r: ['Preparar defesa naval no sul', { exercito: 12, tesouro: -6 }],
      },
    },
  },
  // 31. A Batalha Naval de Yamen
  {
    id: 'batalha_yamen',
    title: 'A Batalha Naval de Yamen',
    stages: {
      intro: {
        char: 'general',
        prompt: 'Na baía de Yamen, nossa grande frota ancora centenas de juncos como fortaleza flutuante. Devemos lutar no mar aberto?',
        l: ['Manter navios amarrados', { exercito: 8, tesouro: 4, povo: 4 }],
        r: ['Zarpar para batalha móvel', { exercito: 12, tesouro: -10 }],
      },
      branchLeft: {
        char: 'campones',
        prompt: 'Na baía estreita, falta água doce e lenha seca nos navios amarrados durante a maré baixa.',
        l: ['Enviar botes à costa à noite', { tesouro: -6, exercito: 6 }],
        r: ['Romper o cerco na maré cheia', { exercito: 10, povo: -4 }],
      },
      branchRight: {
        char: 'general',
        prompt: 'Nossa esquadra ganha espaço com velas abertas, mas a tormenta dispersa parte dos barcos menores.',
        l: ['Reagrupar junto às ilhas', { exercito: 6, tesouro: -4 }],
        r: ['Atacar o navio-chefe rival', { exercito: 12, ceu: 6, tesouro: -6 }],
      },
      climax: {
        char: 'chanceler',
        prompt: 'No clímax do embate, bandeiras vermelhas e tambores ressoam sobre as ondas cinzentas do sul.',
        l: ['Salvar famílias e arquivos', { povo: 12, ceu: 10 }],
        r: ['Defender o estandarte até o fim', { exercito: 12, ceu: 12 }],
      },
      epilogue: {
        char: 'astrologo',
        prompt: 'As marés recuam ao pôr do sol revelando que a cultura sobrevive nos corações mesmo além das ondas.',
        l: ['Preservar os livros em segurança', { ceu: 12, povo: 6 }],
        r: ['Reunir aliados para amanhã', { exercito: 10, tesouro: 4 }],
      },
    },
  },
  // 32. O Último Selo de Jade no Mar
  {
    id: 'ultimo_selo_mar',
    title: 'O Selo de Jade no Mar',
    stages: {
      intro: {
        char: 'astrologo',
        prompt: 'Entre névoas do estuário, velhos sábios recordam que o Mandato não mora na pedra, mas na virtude de quem governa.',
        l: ['Guardar o selo em cofre real', { ceu: 8, exercito: 6 }],
        r: ['Consagrar a memória em prece', { ceu: 14, povo: 8 }],
      },
      branchLeft: {
        char: 'chanceler',
        prompt: 'Eruditos recolhem quadros, porcelanas celadon e manuscritos para protegê-los de pilhagens futuras.',
        l: ['Dividir entre mosteiros', { ceu: 10, povo: 4 }],
        r: ['Manter acervo unificado', { tesouro: 8, ceu: 6 }],
      },
      branchRight: {
        char: 'imperatriz',
        prompt: 'Poetas compõem cantigas serenas lembrando o esplendor das lanternas de Hangzhou e a paz das casas de chá.',
        l: ['Oferecer aos jovens discípulos', { povo: 10, ceu: 8 }],
        r: ['Selar no rolo dos Anais', { ceu: 12, tesouro: 2 }],
      },
      climax: {
        char: 'campones',
        prompt: 'Os mercados, pontes e engenhos criados nesta era continuam vivos mesmo sob céus em mudança.',
        l: ['Amparar guildas e escolas', { povo: 12, tesouro: 6 }],
        r: ['Honrar as estrelas serenas', { ceu: 12, povo: 6 }],
      },
      epilogue: {
        char: 'astrologo',
        prompt: 'A água permanece clara e revela as pedras do fundo: o legado Song jamais se apagará.',
        l: ['Renovar votos de harmonia', { ceu: 10, povo: 8 }],
        r: ['Vigilância para o novo ciclo', { exercito: 10, tesouro: 4 }],
      },
    },
  },
  // 33. Os Emissários de Goryeo (Coreia)
  {
    id: 'goryeo_coreia',
    title: 'Os Emissários de Goryeo',
    weight: 1.4,
    stages: {
      intro: {
        char: 'emissario',
        prompt: 'Navios do reino coreano de Goryeo aportam trazendo vasos de celadon translúcido e sutras esculpidos em blocos de madeira.',
        l: ['Manter distância por cautela', { exercito: 6, tesouro: 4, ceu: -4 }],
        r: ['Recebê-los como aliados iguais', { ceu: 12, tesouro: -6, povo: 6 }],
      },
      branchLeft: {
        char: 'chanceler',
        prompt: 'Os enviados coreanos temem os cavaleiros Jurchen ao norte e perguntam se Song enviaria esquadras em caso de invasão.',
        l: ['Recusar compromissos militares', { tesouro: 8, exercito: 4, ceu: -6 }],
        r: ['Prometer apoio naval e mapas', { exercito: 8, ceu: 8, tesouro: -8 }],
      },
      branchRight: {
        char: 'mercador',
        prompt: 'Mestres oleiros de Longquan e de Goryeo trocam segredos de verniz verde-jade, elevando o valor da porcelana no mercado.',
        l: ['Reservar as peças ao palácio', { ceu: 8, tesouro: 6 }],
        r: ['Exportar juntos aos mares', { tesouro: 14, povo: 8, ceu: 4 }],
      },
      climax: {
        char: 'astrologo',
        prompt: 'A biblioteca de Kaifeng recebe tratados raros preservados na Coreia há séculos, enriquecendo nossos arquivos.',
        l: ['Imprimir cópias para as províncias', { ceu: 12, povo: 10, tesouro: -8 }],
        r: ['Guardar os originais no trono', { ceu: 10, tesouro: 6 }],
      },
      epilogue: {
        char: 'emissario',
        prompt: 'As rotas entre Ningbo e a península coreana seguem firmes, unindo artesãos, monges e capitães em paz duradoura.',
        l: ['Reforçar faróis e portos', { tesouro: 10, exercito: 6 }],
        r: ['Celebrar a amizade literária', { ceu: 12, povo: 6 }],
      },
    },
  },
  // 34. Os Navios Zen do Japão
  {
    id: 'navios_zen_japao',
    title: 'Os Navios Zen do Japão',
    weight: 1.4,
    stages: {
      intro: {
        char: 'mercador',
        prompt: 'Juncos vindos do Japão chegam a Ningbo oferecendo espadas curvas, enxofre e prata em troca de moedas de cobre Song.',
        l: ['Proibir a saída de moedas', { tesouro: 10, povo: -4, ceu: -2 }],
        r: ['Permitir o escambo regulado', { tesouro: 12, povo: 6, exercito: 4 }],
      },
      branchLeft: {
        char: 'chanceler',
        prompt: 'Nosso tesouro teme a escassez de cobre na economia interna se milhares de fiadas de moedas cruzarem o mar do Leste.',
        l: ['Exigir pagamento em seda', { tesouro: 10, ceu: 4, povo: 4 }],
        r: ['Trocar apenas por enxofre puro', { exercito: 12, tesouro: -4 }],
      },
      branchRight: {
        char: 'emissario',
        prompt: 'Monges japoneses buscam mestres da escola Chan nos mosteiros de Hangzhou para levar meditação, chá em pó e arquitetura.',
        l: ['Apenas hospedá-los no porto', { tesouro: 6, ceu: -4 }],
        r: ['Guiá-los aos mosteiros reais', { ceu: 12, povo: 8, tesouro: -6 }],
      },
      climax: {
        char: 'general',
        prompt: 'Com o enxofre importado das ilhas vulcânicas japonesas, os arsenais Song podem dobrar a produção de bombas de pólvora.',
        l: ['Produzir armas para a muralha', { exercito: 14, tesouro: -8 }],
        r: ['Equilibrar entre armas e comércio', { exercito: 8, tesouro: 10, ceu: 4 }],
      },
      epilogue: {
        char: 'mercador',
        prompt: 'Porcelanas, livros impressos e tigelas de chá partem para Kyoto enquanto o cobre e o enxofre abastecem os portos Song.',
        l: ['Criar alfândega permanente', { tesouro: 14, povo: -2 }],
        r: ['Fomentar estúdios de impressão', { ceu: 10, povo: 8 }],
      },
    },
  },
  // 35. A Fronteira de Đại Việt
  {
    id: 'fronteira_dai_viet',
    title: 'A Fronteira de Đại Việt',
    weight: 1.35,
    stages: {
      intro: {
        char: 'general',
        prompt: 'O reino vietnamita de Đại Việt (dinastia Lý) disputa postos fronteiriços em Guangxi após desavenças sobre impostos de sal.',
        l: ['Mobilizar as guarnições do sul', { exercito: 10, tesouro: -10, povo: -4 }],
        r: ['Enviar emissário com proposta', { ceu: 8, tesouro: -4, exercito: -4 }],
      },
      branchLeft: {
        char: 'general',
        prompt: 'Nas florestas chuvosas, elefantes de guerra e emboscadas fluviais vietnamitas travam o avanço das nossas carretas.',
        l: ['Atacar com flechas incendiárias', { exercito: 8, tesouro: -10, povo: -6 }],
        r: ['Recuar à linha dos rios', { exercito: 6, povo: 6, tesouro: -4 }],
      },
      branchRight: {
        char: 'mercador',
        prompt: 'O rei de Đại Việt lembra que as variedades de arroz de maturação rápida salvaram nossas colheitas e pede comércio franco.',
        l: ['Taxar os barcos do sul', { tesouro: 10, povo: -6 }],
        r: ['Abrir mercados na fronteira', { povo: 12, tesouro: 10, ceu: 4 }],
      },
      climax: {
        char: 'chanceler',
        prompt: 'Ambas as cortes percebem que uma guerra prolongada nas montanhas drena prata que falta desesperadamente contra o norte.',
        l: ['Exigir desmilitarizar o vale', { exercito: 10, ceu: 6, povo: -4 }],
        r: ['Demarcar a fronteira em paz', { povo: 10, ceu: 10, tesouro: 6 }],
      },
      epilogue: {
        char: 'campones',
        prompt: 'O arroz precoce volta a encher os celeiros de Guangxi e os comerciantes de Đại Việt trazem canela e madeira rara.',
        l: ['Expandir os canais de irrigação', { povo: 12, tesouro: -4, ceu: 4 }],
        r: ['Cobrar tributo moderado', { tesouro: 10, povo: 6 }],
      },
    },
  },
  // 36. O Pacto Perigoso com os Mongóis
  {
    id: 'pacto_mongois',
    title: 'O Pacto Perigoso com os Mongóis',
    weight: 1.45,
    stages: {
      intro: {
        char: 'emissario',
        prompt: 'Mensageiros das estepes trazem proposta do Grande Khan mongol: unir forças para derrubar o antigo inimigo Jurchen no norte.',
        l: ['Recusar aliança com as estepes', { ceu: 8, exercito: 6, povo: -4 }],
        r: ['Ouvir os termos do Khan', { tesouro: -6, exercito: 8, ceu: -4 }],
      },
      branchLeft: {
        char: 'general',
        prompt: 'Os ministros lembram o erro fatal cometido um século antes contra os Liao: derrubar um vizinho fraco para criar um mais feroz.',
        l: ['Fortalecer nossas próprias linhas', { exercito: 12, tesouro: -10 }],
        r: ['Enviar espiões às estepes', { tesouro: -6, exercito: 8, ceu: -2 }],
      },
      branchRight: {
        char: 'chanceler',
        prompt: 'A aliança promete vingança e devolução de cidades perdidas, mas os mongóis não mostram sinal de respeitar mapas antigos.',
        l: ['Limitar apoio a víveres', { tesouro: -8, exercito: 6, povo: 4 }],
        r: ['Marchar junto contra os Jin', { exercito: 10, tesouro: -10, ceu: 4 }, { addFlags: ['guerra_norte'] }],
      },
      climax: {
        char: 'general',
        prompt: 'Com a queda dos Jin, cavaleiros mongóis olham imediatamente para as ricas planícies e os portos fluviais da dinastia Song.',
        l: ['Erguer fortes no rio Yangtzé', { exercito: 14, tesouro: -12, povo: -4 }],
        r: ['Tentar negociar tributo de seda', { tesouro: -14, povo: 6, ceu: -6 }],
      },
      epilogue: {
        char: 'astrologo',
        prompt: 'Uma nuvem escura ergue-se no horizonte norte. A sobrevivência do império dependerá agora de cada muro e cada barca.',
        l: ['Preparar a marinha fluvial', { exercito: 12, tesouro: -6 }],
        r: ['Guardar os arquivos e a corte', { ceu: 10, povo: 6 }],
      },
    },
  },
];

export const SONG_DECK = buildDynastyDeck('song', SONG_EVENTS);
