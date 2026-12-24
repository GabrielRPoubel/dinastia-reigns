import { buildDynastyDeck } from './builder.js';

const YUAN_EVENTS = [
  // 1. A Revolta dos Turbantes Vermelhos
  {
    id: 'turbantes',
    title: 'Os Turbantes Vermelhos',
    weight: 1.5,
    stages: {
      intro: {
        id: 'yuan_turbantes_1',
        char: 'campones',
        prompt: 'Após enchentes e tributos pesados no canal, lavradores atam panos vermelhos na testa clamando contra os senhores da estepe.',
        l: ['Aliviar impostos do trigo', { povo: 12, tesouro: -12, ceu: 6 }],
        r: ['Enviar cavalaria às aldeias', { exercito: 10, povo: -14, tesouro: -4 }],
      },
      branchLeft: {
        id: 'yuan_turbantes_2',
        char: 'chanceler',
        prompt: 'A clemência acalma metade do vale, mas chefes rebeldes ainda barram as barcas de arroz rumo ao norte.',
        l: ['Negociar passagem livre', { tesouro: -10, povo: 8, exercito: -6 }],
        r: ['Abrir passagem com escolta', { exercito: 10, tesouro: -6 }],
      },
      branchRight: {
        id: 'yuan_turbantes_2b',
        char: 'general',
        prompt: 'Os Turbantes Vermelhos bloquearam os rios do sul em represália! A capital sente falta de grãos antes do solstício.',
        l: ['Pagar por trégua no rio', { tesouro: -12, povo: 8, exercito: -8 }],
        r: ['Romper bloqueio pela força', { exercito: -8, tesouro: 8, ceu: -4 }],
      },
      climax: {
        id: 'yuan_turbantes_3',
        char: 'chanceler',
        prompt: 'A rebelião espalhou-se em muitos condados. Só união entre cavaleiros da estepe e magistrados Han restaurará a paz.',
        l: ['Nomear governadores locais', { povo: 14, ceu: 10, exercito: -10 }],
        r: ['Concentrar tropas na capital', { exercito: 14, povo: -10, tesouro: -8 }],
      },
      epilogue: {
        char: 'astrologo',
        prompt: 'As águas do canal voltam a correr em silêncio sob o céu de inverno, aguardando prudência do trono.',
        l: ['Reforçar os diques do rio', { povo: 12, tesouro: -6 }, { addFlags: ['diques_reforcados'] }],
        r: ['Rever contas dos cobradores', { tesouro: 10, ceu: 6 }],
      },
    },
  },
  // 2. A Rede Postal Imperial Yam
  {
    id: 'correio_yam',
    title: 'A Rede Postal Yam',
    stages: {
      intro: {
        char: 'emissario',
        prompt: 'A rede postal Yam une deserto e mar com cavalos descansados em cada estalagem. Uma ordem cruza o império em dias.',
        l: ['Manter estalagens regionais', { tesouro: 8, povo: 6, exercito: -6 }],
        r: ['Expandir a Rede Yam', { exercito: 12, povo: 8, tesouro: -12 }, { addFlags: ['correio_yam'] }],
      },
      branchLeft: {
        char: 'general',
        prompt: 'Alertas de invasão levam semanas para alcançar Dadu quando nevascas cobrem as passagens do norte.',
        l: ['Pagar guias avulsos', { tesouro: -6, exercito: 4 }],
        r: ['Implantar postos Yam rápidos', { exercito: 10, tesouro: -8 }, { addFlags: ['correio_yam'] }],
      },
      branchRight: {
        char: 'mercador',
        prompt: 'Com sinos atados às selas, mensageiros e até caravanas de seda viajam seguras entre o mar e Samarcanda.',
        l: ['Cobrar taxa para mercadores', { tesouro: 14, povo: -2 }],
        r: ['Oferecer abrigo gratuito', { povo: 12, ceu: 6, tesouro: -4 }],
      },
      climax: {
        char: 'emissario',
        prompt: 'A rapidez das notícias impede revoltas e aproxima governos tão distantes quanto o deserto e as ilhas.',
        l: ['Emitir tábuas de ouro Paiza', { exercito: 10, ceu: 8 }],
        r: ['Criar postos médicos nas rotas', { povo: 14, tesouro: -6 }],
      },
      epilogue: {
        char: 'chanceler',
        prompt: 'Viajantes do mundo todo maravilham-se com as estradas e estalagens sem igual da Grande Yuan.',
        l: ['Manter tropas nas pousadas', { exercito: 10, tesouro: 2 }],
        r: ['Isentar aldeias da manutenção', { povo: 12, tesouro: -4 }],
      },
    },
  },
  // 3. O Emissário de Veneza (Marco Polo)
  {
    id: 'marco_polo',
    title: 'O Emissário de Veneza',
    stages: {
      intro: {
        char: 'mercador',
        prompt: 'Um jovem viajante vindo de Veneza encanta a corte com relatos da Europa e pede um passe dourado para percorrer as províncias.',
        l: ['Agradecer e dispensá-lo', { ceu: 6, tesouro: 6 }],
        r: ['Conceder o passe imperial', { tesouro: 12, ceu: 10, exercito: -4 }],
      },
      branchLeft: {
        char: 'emissario',
        prompt: 'Outros mercadores do oeste perguntam por que os portos não recebem mais notícias do grande Khan.',
        l: ['Manter reserva diplomática', { ceu: 4, exercito: 4 }],
        r: ['Convidar os venezianos de volta', { tesouro: 10, ceu: 8 }],
      },
      branchRight: {
        char: 'chanceler',
        prompt: 'O viajante estuda nosso papel-moeda, carvão mineral e correios, espantando-se com a grandeza de cada cidade.',
        l: ['Controlar o que anota', { exercito: 8, ceu: 2 }],
        r: ['Nomeá-lo enviado de confiança', { tesouro: 12, ceu: 10 }],
      },
      climax: {
        char: 'emissario',
        prompt: 'Após dezessete anos, os venezianos pedem licença para escoltar uma princesa até a Pérsia pelo mar.',
        l: ['Recusar a longa travessia', { ceu: 4, exercito: 6 }],
        r: ['Conceder frota e ouro', { ceu: 12, tesouro: -8, povo: 6 }],
      },
      epilogue: {
        char: 'mercador',
        prompt: 'Os relatos daquela viagem farão reinos distantes sonhar com os palácios dourados de Dadu e Xanadu.',
        l: ['Aguardar novas caravanas', { tesouro: 12, povo: 4 }],
        r: ['Guardar cartas no arquivo', { ceu: 10, povo: 4 }],
      },
    },
  },
  // 4. Tensão entre Estepes e Mandarins
  {
    id: 'estepes_mandarins',
    title: 'Estepes e Mandarins',
    stages: {
      intro: {
        char: 'chanceler',
        prompt: 'Príncipes mongóis exigem preferência nos altos cargos, enquanto eruditos chineses reclamam o retorno do mérito.',
        l: ['Favorecer príncipes da estepe', { exercito: 12, povo: -10, ceu: -4 }],
        r: ['Equilibrar com letrados Han', { ceu: 12, povo: 10, exercito: -8 }],
      },
      branchLeft: {
        char: 'campones',
        prompt: 'Juízes estrangeiros que não falam a língua local geram atrasos e desconfiança nos mercados rurais.',
        l: ['Usar apenas tradutores pagos', { tesouro: -6, povo: 4 }],
        r: ['Nomear adjuntos letrados', { povo: 12, ceu: 8 }],
      },
      branchRight: {
        char: 'general',
        prompt: 'Os velhos guerreiros temem que os costumes da estepe se percam dentro dos salões de seda.',
        l: ['Preservar caçadas anuais', { exercito: 12, ceu: 4 }],
        r: ['Criar colégio bilíngue', { ceu: 12, povo: 8 }],
      },
      climax: {
        char: 'chanceler',
        prompt: 'A verdadeira força da dinastia nasce quando arco da estepe e pincel do letrado servem ao mesmo trono.',
        l: ['Fixar cotas justas por mérito', { ceu: 12, povo: 10 }],
        r: ['Fortalecer conselho militar', { exercito: 12, tesouro: 4 }],
      },
      epilogue: {
        char: 'imperatriz',
        prompt: 'Um banquete une príncipes de seda e generais de pele sob a música das flautas e alaúdes.',
        l: ['Celebrar a paz de povos', { povo: 12, ceu: 6 }],
        r: ['Manter equilíbrio de cargos', { exercito: 8, ceu: 8 }],
      },
    },
  },
  // 5. A Armada contra o Mar do Leste
  {
    id: 'armada_leste',
    title: 'A Armada do Leste',
    stages: {
      intro: {
        char: 'general',
        prompt: 'Os comandantes pedem uma grande armada para exigir tributos das ilhas do mar oriental antes dos ventos de outono.',
        l: ['Adiar a expedição naval', { tesouro: 10, povo: 8, exercito: -8 }],
        r: ['Zarpar contra as ilhas', { exercito: 12, tesouro: -16, ceu: -4 }],
      },
      branchLeft: {
        char: 'mercador',
        prompt: 'A calma nos mares mantém abertas as rotas de madeira, cobre e pérolas nos estaleiros costeiros.',
        l: ['Taxar comércio oriental', { tesouro: 14, povo: -2 }],
        r: ['Fomentar portos livres', { tesouro: 10, povo: 10 }],
      },
      branchRight: {
        char: 'astrologo',
        prompt: 'Ventos ciclônicos ameaçam a baía! Nossos barcos de fundo chato podem quebrar se o tufão soprar.',
        l: ['Recuar à costa coreana', { exercito: -6, povo: 8 }],
        r: ['Avançar apesar das nuvens', { exercito: -10, ceu: -8, tesouro: -6 }],
      },
      climax: {
        char: 'chanceler',
        prompt: 'Após a tormenta, o conselho lembra que o mar tem suas próprias leis — além das flechas e do ouro.',
        l: ['Voltar ao comércio pacífico', { povo: 12, tesouro: 10 }],
        r: ['Construir navios oceânicos', { exercito: 12, tesouro: -10 }],
      },
      epilogue: {
        char: 'emissario',
        prompt: 'Os ventos acalmam e os mercadores voltam a cruzar as ondas sem estandartes de guerra.',
        l: ['Reforçar guarda costeira', { exercito: 10, tesouro: -2 }],
        r: ['Consagrar paz aos céus do mar', { ceu: 12, povo: 6 }],
      },
    },
  },
  // 6. O Observatório de Guo Shoujing
  {
    id: 'guo_shoujing',
    title: 'O Observatório de Bronze',
    stages: {
      intro: {
        char: 'astrologo',
        prompt: 'O astrônomo Guo Shoujing projetou instrumentos gigantes de bronze para medir os solstícios com precisão inédita.',
        l: ['Manter tábuas antigas', { tesouro: 8, ceu: -4 }],
        r: ['Erguer o observatório real', { ceu: 14, povo: 6, tesouro: -10 }],
      },
      branchLeft: {
        char: 'campones',
        prompt: 'As chuvas atrasaram a previsão oficial e aldeões perderam sementes em três províncias do norte.',
        l: ['Enviar grãos de reserva', { povo: 8, tesouro: -8 }],
        r: ['Aprovar medições de Shoujing', { ceu: 12, tesouro: -6 }],
      },
      branchRight: {
        char: 'astrologo',
        prompt: 'Seu novo calendário calcula o ano com exatidão surpreendente — quase igual aos astros reais!',
        l: ['Restringir às cerimônias', { ceu: 10, tesouro: 4 }],
        r: ['Adotar em todo o império', { ceu: 12, povo: 12 }, { addFlags: ['calendario_reformado'] }],
      },
      climax: {
        char: 'chanceler',
        prompt: 'Sábios árabes e chineses trabalham lado a lado no terraço estrelado de Dadu trocando fórmulas.',
        l: ['Catalogar tabelas conjuntas', { ceu: 12, tesouro: 4 }],
        r: ['Criar escola de astronomia', { ceu: 14, povo: 6, tesouro: -6 }],
      },
      epilogue: {
        char: 'astrologo',
        prompt: 'O calendário de Guo Shoujing servirá fielmente a este e aos próximos séculos.',
        l: ['Preservar relógios de bronze', { ceu: 10, tesouro: 4 }],
        r: ['Publicar almanaques rurais', { povo: 12, ceu: 6 }],
      },
    },
  },
  // 7. A Fundação da Capital Dadu
  {
    id: 'fundacao_dadu',
    title: 'A Fundação de Dadu',
    stages: {
      intro: {
        char: 'chanceler',
        prompt: 'Arquitetos propõem erguer uma grande capital retangular ao norte — Dadu — seguindo o traçado clássico chinês.',
        l: ['Governar de tendas e fortes', { exercito: 8, tesouro: 8, ceu: -6 }],
        r: ['Construir a cidade de Dadu', { ceu: 14, tesouro: -14, povo: 6 }],
      },
      branchLeft: {
        char: 'emissario',
        prompt: 'Os ministros reclamam que sem palácio fixo os arquivos e tesouros sofrem em cada mudança de estação.',
        l: ['Alugar pavilhões antigos', { tesouro: 6, ceu: -4 }],
        r: ['Iniciar muralhas de Dadu', { ceu: 10, tesouro: -10 }],
      },
      branchRight: {
        char: 'campones',
        prompt: 'Onze portões amplos, avenidas retas e lagos trazem água fresca e atraem milhares de artesãos.',
        l: ['Cobrar imposto sobre terrenos', { tesouro: 12, povo: -4 }],
        r: ['Oferecer lotes a artífices', { povo: 12, tesouro: -4 }],
      },
      climax: {
        char: 'imperatriz',
        prompt: 'Dadu brilha com telhados esmaltados e torres de tambor que marcam as horas sobre a planície.',
        l: ['Consagrar o altar ancestral', { ceu: 14, povo: 4 }],
        r: ['Organizar parada das estepes', { exercito: 12, ceu: 6 }],
      },
      epilogue: {
        char: 'chanceler',
        prompt: 'O traçado de Dadu lançará as bases da grande capital do norte pelos séculos futuros.',
        l: ['Manter avenidas bem limpas', { povo: 10, ceu: 4 }],
        r: ['Fortalecer portas e fossos', { exercito: 10, tesouro: -2 }],
      },
    },
  },
  // 8. A Corte de Verão em Xanadu
  {
    id: 'xanadu',
    title: 'Os Jardins de Xanadu',
    stages: {
      intro: {
        char: 'imperatriz',
        prompt: 'Quando o calor aperta, a corte sobe às pradarias frescas de Xanadu onde pavilhões de bambu dourado tocam o céu.',
        l: ['Permanecer em Dadu o ano todo', { tesouro: 10, exercito: 4 }],
        r: ['Partir para a corte de verão', { ceu: 12, exercito: 8, tesouro: -10 }],
      },
      branchLeft: {
        char: 'general',
        prompt: 'Os cavalos imperiais sentem falta das pastagens frescas e das caçadas no ar livre das montanhas.',
        l: ['Enviar só os estábulos', { exercito: 6, tesouro: -4 }],
        r: ['Agendar retiro breve', { exercito: 10, tesouro: -6 }],
      },
      branchRight: {
        char: 'emissario',
        prompt: 'Chefes das estepes acorrem a Xanadu para renovar votos em meio a leite fermentado, música e arco.',
        l: ['Exigir tributo anual', { tesouro: 10, exercito: 4 }],
        r: ['Trocar presentes e festas', { ceu: 12, povo: 8, tesouro: -6 }],
      },
      climax: {
        char: 'imperatriz',
        prompt: 'O palácio de bambu desmontável é guardado em baús de seda a cada outono, unindo tradição nômade e luxo.',
        l: ['Preservar o rito ancestral', { exercito: 10, ceu: 8 }],
        r: ['Convidar poetas para descrevê-lo', { ceu: 12, povo: 8 }],
      },
      epilogue: {
        char: 'chanceler',
        prompt: 'O nome de Xanadu ecoará em versos e sonhos de abundância pelos confins do mundo.',
        l: ['Proteger as pastagens verdes', { povo: 10, ceu: 6 }],
        r: ['Reforçar rotas até a capital', { tesouro: 10, exercito: 4 }],
      },
    },
  },
  // 9. O Papel-Moeda Chao e a Prata
  {
    id: 'papel_chao',
    title: 'O Papel-Moeda Chao',
    stages: {
      intro: {
        char: 'mercador',
        prompt: 'Para unificar as trocas de um império gigantesco, propõe-se tornar as notas de casca de amoreira Chao moeda exclusiva.',
        l: ['Permitir moedas de metal livre', { povo: 8, tesouro: -4 }],
        r: ['Adotar notas Chao únicas', { tesouro: 14, ceu: 6, povo: -4 }, { addFlags: ['moeda_jiaozi'] }],
      },
      branchLeft: {
        char: 'chanceler',
        prompt: 'O transporte de prata pesada entre províncias distantes atrai salteadores e encarece as viagens.',
        l: ['Aumentar escoltas armadas', { exercito: 8, tesouro: -8 }],
        r: ['Introduzir Chao gradualmente', { tesouro: 12, povo: 4 }],
      },
      branchRight: {
        char: 'mercador',
        prompt: 'Viajantes espantam-se ao trocar ouro por pedaços leves de papel selado em vermelho aceitos em todo lugar.',
        l: ['Emitir notas em excesso', { tesouro: 14, povo: -12, ceu: -6 }],
        r: ['Garantir reserva em prata', { ceu: 12, povo: 10, tesouro: -6 }],
      },
      climax: {
        char: 'chanceler',
        prompt: 'Notas velhas e gastas podem ser trocadas por novas mediante pequena taxa na casa real.',
        l: ['Cobrar taxa alta de troca', { tesouro: 14, povo: -6 }],
        r: ['Taxa simbólica e ágil', { povo: 12, tesouro: 8 }],
      },
      epilogue: {
        char: 'mercador',
        prompt: 'As notas Chao aceleram caravanas, navios e mercados em toda a extensão do império.',
        l: ['Fiscalizar casas de impressão', { ceu: 10, tesouro: 6 }],
        r: ['Manter confiança popular', { povo: 12, ceu: 4 }],
      },
    },
  },
  // 10. Os Artesãos Semu da Ásia Central
  {
    id: 'artesaos_semu',
    title: 'Os Artesãos Semu',
    stages: {
      intro: {
        char: 'emissario',
        prompt: 'Tecelões de ouro, astrônomos e engenheiros vindos da Ásia Central oferecem estabelecer oficinas em nossas cidades.',
        l: ['Limitar à guarda estrangeira', { exercito: 8, tesouro: -4 }],
        r: ['Acolher os mestres Semu', { tesouro: 14, ceu: 8, povo: 4 }],
      },
      branchLeft: {
        char: 'mercador',
        prompt: 'A falta de brocados dourados e instrumentos precisos encarece encomendas vindas de cortes distantes.',
        l: ['Importar peças prontas', { tesouro: -8, ceu: 2 }],
        r: ['Trazer mestres ao menos por ano', { tesouro: 10, ceu: 6 }],
      },
      branchRight: {
        char: 'campones',
        prompt: 'Alguns residentes reclamam de privilégios concedidos a recém-chegados nas guildas de seda e vidro.',
        l: ['Manter privilégios exclusivos', { tesouro: 12, povo: -8 }],
        r: ['Promover oficinas conjuntas', { povo: 12, tesouro: 8 }],
      },
      climax: {
        char: 'mercador',
        prompt: 'A fusão de técnicas cria tapetes, joias e cerâmicas deslumbrantes vendidas até na Europa.',
        l: ['Reservar peças à família real', { ceu: 10, tesouro: 4 }],
        r: ['Exportar lotes pelo mar', { tesouro: 16, povo: 4 }],
      },
      epilogue: {
        char: 'chanceler',
        prompt: 'O encontro de tantos ofícios faz das cidades Yuan vitrines cosmopolitas do mundo antigo.',
        l: ['Proteger segredos artesanais', { ceu: 8, tesouro: 6 }],
        r: ['Incentivar aprendizes locais', { povo: 12, ceu: 6 }],
      },
    },
  },
  // 11. A Reforma do Grande Canal até o Norte
  {
    id: 'canal_norte',
    title: 'O Novo Grande Canal',
    stages: {
      intro: {
        char: 'chanceler',
        prompt: 'O antigo canal faz curvas longas demais. Escavar um trecho reto até Dadu encurtaria o frete de arroz em semanas.',
        l: ['Usar a rota costeira marítima', { tesouro: 8, exercito: -4 }],
        r: ['Retificar o Grande Canal', { povo: 10, tesouro: -14, exercito: 6 }, { addFlags: ['diques_reforcados'] }],
      },
      branchLeft: {
        char: 'mercador',
        prompt: 'Tempestades no mar afundam parte dos carregamentos de trigo antes que alcancem os portos do norte.',
        l: ['Aumentar seguros privados', { tesouro: -6, povo: 2 }],
        r: ['Iniciar o canal reto', { povo: 10, tesouro: -10 }],
      },
      branchRight: {
        char: 'campones',
        prompt: 'Eclusas em degraus erguem as barcas pelas colinas de Shandong diante do espanto dos lavradores.',
        l: ['Cobrar taxa de passagem', { tesouro: 12, povo: -4 }],
        r: ['Isentar embarcações de trigo', { povo: 14, tesouro: -4 }],
      },
      climax: {
        char: 'chanceler',
        prompt: 'As duas rotas — marítima e fluvial — garantem que nunca falte comida nos celeiros da capital.',
        l: ['Fortalecer celeiros de Dadu', { povo: 12, exercito: 6 }],
        r: ['Ampliar comércio de chá', { tesouro: 14, povo: 6 }],
      },
      epilogue: {
        char: 'chanceler',
        prompt: 'A ligação direta sul-norte permanecerá espinha dorsal do império por séculos.',
        l: ['Manter dragagem anual', { povo: 10, tesouro: -4 }],
        r: ['Premiar engenheiros do canal', { ceu: 10, povo: 6 }],
      },
    },
  },
  // 12. O Lama Tibetano Phagpa e a Nova Escrita
  {
    id: 'escrita_phagpa',
    title: 'A Escrita de Phagpa',
    stages: {
      intro: {
        char: 'astrologo',
        prompt: 'O sábio tibetano Phagpa desenhou um alfabeto universal para escrever mongol, chinês e persa com os mesmos símbolos.',
        l: ['Manter escritas tradicionais', { povo: 8, ceu: 4 }],
        r: ['Adotar a escrita nos selos', { ceu: 12, tesouro: -8, exercito: 4 }],
      },
      branchLeft: {
        char: 'emissario',
        prompt: 'Mensageiros de reinos distantes ainda erram nomes e cargos ao traduzir decretos em quatro línguas.',
        l: ['Contratar mais tradutores', { tesouro: -6, povo: 4 }],
        r: ['Usar a escrita nos passaportes', { ceu: 10, tesouro: 4 }],
      },
      branchRight: {
        char: 'chanceler',
        prompt: 'A escrita aparece em moedas, tábuas postais e editos oficiais, simbolizando a unidade de tantos povos.',
        l: ['Exigir nos exames públicos', { ceu: 6, povo: -8 }],
        r: ['Manter uso lado a lado', { povo: 12, ceu: 10 }],
      },
      climax: {
        char: 'astrologo',
        prompt: 'Mosteiros e bibliotecas trocam obras espirituais traduzidas com precisão crescente.',
        l: ['Apoiar tradução de clássicos', { ceu: 12, povo: 8 }],
        r: ['Reservar ao selo diplomático', { exercito: 8, ceu: 6 }],
      },
      epilogue: {
        char: 'emissario',
        prompt: 'Um único emblema abre portas desde as neves do Tibete até as areias da Ásia Central.',
        l: ['Preservar placas oficiais', { ceu: 10, tesouro: 4 }],
        r: ['Honrar a diversidade cultural', { povo: 12, ceu: 6 }],
      },
    },
  },
  // 13. A Caçada Real com Falcões e Leopardos
  {
    id: 'cacada_falcoes',
    title: 'A Grande Caçada Real',
    stages: {
      intro: {
        char: 'general',
        prompt: 'Milhares de arqueiros, falcões treinados e leopardos de caça aguardam sinal para a marcha de primavera nas estepes.',
        l: ['Cancelar e poupar provisões', { povo: 10, tesouro: 8, exercito: -6 }],
        r: ['Liderar a grande caçada', { exercito: 14, tesouro: -10 }],
      },
      branchLeft: {
        char: 'campones',
        prompt: 'Os aldeões agradecem pelas lavouras poupadas e oferecem trigo e cordeiros frescos à guarnição.',
        l: ['Distribuir carne às vilas', { povo: 12, tesouro: -4 }],
        r: ['Guardar reservas no forte', { exercito: 8, povo: 4 }],
      },
      branchRight: {
        char: 'emissario',
        prompt: 'Embaixadores estrangeiros assombram-se com a precisão e disciplina da cavalaria movendo-se como um único rio.',
        l: ['Oferecer caça aos hóspedes', { ceu: 10, tesouro: -4 }],
        r: ['Exibir manobra de cerco', { exercito: 14, ceu: 4 }],
      },
      climax: {
        char: 'general',
        prompt: 'A festa ao redor das fogueiras reúne todos os clãs sob juramento renovado ao céu eterno.',
        l: ['Recompensar jovens arqueiros', { exercito: 12, tesouro: -4 }],
        r: ['Partilhar o banquete com vilas', { povo: 12, ceu: 6 }],
      },
      epilogue: {
        char: 'general',
        prompt: 'A memória das estepes segue viva mesmo entre os muros altos da grande capital.',
        l: ['Manter cavalos bem treinados', { exercito: 10, tesouro: 2 }],
        r: ['Limitar áreas às terras reais', { povo: 12, ceu: 4 }],
      },
    },
  },
  // 14. Os Mercadores Ortogh das Estepes
  {
    id: 'mercadores_ortogh',
    title: 'As Sociedades Ortogh',
    stages: {
      intro: {
        char: 'mercador',
        prompt: 'Parcerias comerciais Ortogh unem capital da nobreza mongol a caravanas experientes para cruzar toda a Eurásia.',
        l: ['Manter comércio sem favores', { povo: 8, tesouro: -4 }],
        r: ['Financiar caravanas Ortogh', { tesouro: 16, povo: -4 }],
      },
      branchLeft: {
        char: 'mercador',
        prompt: 'Sem garantia real, pequenos mercadores temem atravessar desertos distantes por causa de assaltos.',
        l: ['Escoltar por conta própria', { exercito: 8, tesouro: -6 }],
        r: ['Apoiar seguro de caravana', { tesouro: 12, povo: 6 }],
      },
      branchRight: {
        char: 'campones',
        prompt: 'Empréstimos abusivos cobrados por alguns sócios endividam aldeões quando a safra falha.',
        l: ['Cobrar juros sem perdão', { tesouro: 14, povo: -12 }],
        r: ['Limitar juros por decreto', { povo: 12, ceu: 8, tesouro: -4 }],
      },
      climax: {
        char: 'mercador',
        prompt: 'As rotas terrestres da Pax Mongolica trazem seda, especiarias e joias com segurança inédita.',
        l: ['Taxar lucros de luxo', { tesouro: 16, povo: -2 }],
        r: ['Abrir pousadas a todos', { povo: 12, tesouro: 8 }],
      },
      epilogue: {
        char: 'chanceler',
        prompt: 'O fluxo constante de mercadorias une o Oriente e o Ocidente sob a sombra da mesma paz.',
        l: ['Auditar sociedades todo ano', { ceu: 10, tesouro: 6 }],
        r: ['Manter estradas vigiadas', { exercito: 10, tesouro: 2 }],
      },
    },
  },
  // 15. A Expedição a Java
  {
    id: 'expedicao_java',
    title: 'A Expedição aos Mares do Sul',
    stages: {
      intro: {
        char: 'general',
        prompt: 'Um rei insular desrespeitou nosso enviado diplomático. Generais exigem uma frota punitiva rumo às ilhas de Java.',
        l: ['Responder apenas com bloqueio', { tesouro: 8, exercito: -4 }],
        r: ['Enviar frota ao sul', { exercito: 12, tesouro: -14 }],
      },
      branchLeft: {
        char: 'mercador',
        prompt: 'O bloqueio encarece pimenta e cravo nos portos de Quanzhou, mas evita perdas em águas desconhecidas.',
        l: ['Manter pressão comercial', { tesouro: 10, povo: -4 }],
        r: ['Negociar troca de embaixadores', { ceu: 8, tesouro: 8 }],
      },
      branchRight: {
        char: 'general',
        prompt: 'A esquadra vence a primeira fortaleza insular, mas o calor úmido e os rios sinuosos desgastam os cavaleiros.',
        l: ['Retornar com tributo e ouro', { tesouro: 14, exercito: 4 }],
        r: ['Tentar ocupar toda a ilha', { exercito: -8, tesouro: -10 }],
      },
      climax: {
        char: 'emissario',
        prompt: 'Um novo rei insular aceita retomar o comércio de especiarias sob respeito mútuo.',
        l: ['Exigir presentes anuais', { tesouro: 12, ceu: 6 }],
        r: ['Selar amizade portuária', { povo: 10, tesouro: 10 }],
      },
      epilogue: {
        char: 'mercador',
        prompt: 'Juncos chegam carregados de noz-moscada e sândalo aos portos meridionais.',
        l: ['Taxar especiarias raras', { tesouro: 12, povo: -2 }],
        r: ['Fortalecer faróis do sul', { povo: 10, ceu: 6 }],
      },
    },
  },
  // 16. As Óperas Zaju nos Teatros da Capital
  {
    id: 'opera_zaju',
    title: 'As Óperas Zaju',
    stages: {
      intro: {
        char: 'imperatriz',
        prompt: 'Afastados de cargos burocráticos, brilhantes dramaturgos criam as óperas Zaju misturando canto, dança e sátira.',
        l: ['Vigiá-las por causa de sátiras', { ceu: 6, povo: -8 }],
        r: ['Patrocinar palcos de Zaju', { povo: 14, ceu: 8, tesouro: -6 }],
      },
      branchLeft: {
        char: 'campones',
        prompt: 'O povo reúne-se nos pátios para ouvir versos de justiça e heroísmo mesmo quando os salões fecham.',
        l: ['Proibir reuniões noturnas', { exercito: 8, povo: -8 }],
        r: ['Permitir espetáculos diurnos', { povo: 10, tesouro: 4 }],
      },
      branchRight: {
        char: 'chanceler',
        prompt: 'Uma peça comovente sobre uma jovem inocente injustiçada emociona até os juízes da capital.',
        l: ['Rever condenações do ano', { ceu: 12, povo: 12 }],
        r: ['Apenas aplaudir o dramaturgo', { povo: 10, tesouro: 4 }],
      },
      climax: {
        char: 'imperatriz',
        prompt: 'Músicos mongóis e cantores Han criam juntos melodias de beleza inédita para o Festival das Lanternas.',
        l: ['Trazer ao palácio imperial', { ceu: 12, tesouro: -6 }],
        r: ['Apresentar nas praças', { povo: 14, ceu: 6 }],
      },
      epilogue: {
        char: 'imperatriz',
        prompt: 'O teatro Zaju torna-se a maior joia literária de toda a era Yuan.',
        l: ['Imprimir os melhores textos', { ceu: 10, povo: 8 }],
        r: ['Isentar companhias itinerantes', { povo: 12, tesouro: 2 }],
      },
    },
  },
  // 17. A Disputa pelo Kurultai da Sucessão
  {
    id: 'kurultai',
    title: 'O Grande Kurultai',
    stages: {
      intro: {
        char: 'general',
        prompt: 'Príncipes de todas as alas reúnem-se para o conselho Kurultai onde se debate a sucessão e as campanhas futuras.',
        l: ['Impor escolha sem debate', { exercito: 10, ceu: -10 }],
        r: ['Ouvir a assembleia dos clãs', { ceu: 10, exercito: 8, tesouro: -6 }],
      },
      branchLeft: {
        char: 'emissario',
        prompt: 'Clãs do oeste recusam-se a enviar cavalos alegando que antigas tradições da estepe foram ignoradas.',
        l: ['Ameaçar com força militar', { exercito: 8, povo: -6 }],
        r: ['Convocar nova reunião pacífica', { ceu: 10, povo: 6 }],
      },
      branchRight: {
        char: 'chanceler',
        prompt: 'Os príncipes chegam com séquitos enormes; a corte teme divisões entre o ramo sedentário e o nômade.',
        l: ['Reduzir presentes e festas', { tesouro: 10, ceu: -4 }],
        r: ['Honrar todos os clãs igualmente', { ceu: 12, tesouro: -10, povo: 4 }],
      },
      climax: {
        char: 'general',
        prompt: 'Diante da bandeira branca de nove caudas, todos erguem suas taças selando união sob o Céu Eterno.',
        l: ['Fixar regras claras de herança', { ceu: 14, povo: 8 }],
        r: ['Consagrar aliança militar', { exercito: 14, ceu: 4 }],
      },
      epilogue: {
        char: 'chanceler',
        prompt: 'O acordo pacifica as fronteiras internas e garante mais anos de prosperidade às estradas.',
        l: ['Reduzir guardas de escolta', { tesouro: 10, povo: 4 }],
        r: ['Manter embaixadores fixos', { ceu: 10, exercito: 4 }],
      },
    },
  },
  // 18. As Frotas de Grãos pelo Mar Amarelo
  {
    id: 'frotas_mar_amarelo',
    title: 'Os Juncos de Grãos',
    stages: {
      intro: {
        char: 'mercador',
        prompt: 'Levar arroz do sul pelo mar aberto custa menos e leva metade do tempo — mas tufões ameaçam os comboios.',
        l: ['Usar só rios e carroças', { povo: 6, tesouro: -8 }],
        r: ['Lançar frotas de grãos', { tesouro: 12, povo: 8, exercito: -4 }],
      },
      branchLeft: {
        char: 'campones',
        prompt: 'O frete terrestre lento encarece o saco de arroz nos mercados de inverno do norte.',
        l: ['Subsidiar o transporte', { povo: 8, tesouro: -8 }],
        r: ['Testar barcos costeiros', { tesouro: 10, povo: 6 }],
      },
      branchRight: {
        char: 'astrologo',
        prompt: 'Marinheiros experientes mapeiam correntes favoráveis e juncos gigantes trazem milhões de sacas intactas!',
        l: ['Cobrar taxa naval de apoio', { tesouro: 12, povo: -2 }],
        r: ['Armazenar excedente em Dadu', { povo: 14, ceu: 4 }],
      },
      climax: {
        char: 'general',
        prompt: 'Corsários tentam interceptar o último comboio de outono junto às ilhas rochosas.',
        l: ['Escoltar com barcos armados', { exercito: 12, tesouro: -6 }],
        r: ['Pagar passagem segura', { tesouro: -8, povo: 6 }],
      },
      epilogue: {
        char: 'mercador',
        prompt: 'As velas quadradas sobre o Mar Amarelo tornam-se pulso confiável da capital.',
        l: ['Ampliar faróis costeiros', { povo: 10, ceu: 6 }],
        r: ['Premiar os capitães fiéis', { tesouro: 12, exercito: 4 }],
      },
    },
  },
  // 19. O Comércio de Lápis-Lazúli e Tapetes
  {
    id: 'lapis_lazuli',
    title: 'O Azul de Lápis-Lazúli',
    stages: {
      intro: {
        char: 'mercador',
        prompt: 'Caravanas das montanhas trazem pedras puras de lápis-lazúli e tapetes profundos que encantam toda a corte.',
        l: ['Limitar gastos em luxo', { tesouro: 10, ceu: -4 }],
        r: ['Adquirir para palácios e templos', { ceu: 12, tesouro: -10 }],
      },
      branchLeft: {
        char: 'imperatriz',
        prompt: 'Pintores imploram por pó de azul puro para ilustrar novos mapas e estandartes cerimoniais.',
        l: ['Usar pigmentos locais', { tesouro: 6, ceu: -2 }],
        r: ['Comprar pequena cota azul', { ceu: 10, tesouro: -6 }],
      },
      branchRight: {
        char: 'mercador',
        prompt: 'O pigmento azul é também aplicado em novas cerâmicas e vidros que valem fortunas no exterior.',
        l: ['Taxar oficinas de pigmento', { tesouro: 14, povo: -2 }],
        r: ['Incentivar mestres locais', { povo: 10, tesouro: 8 }],
      },
      climax: {
        char: 'astrologo',
        prompt: 'As abóbadas azul-profundo refletem a vastidão do céu das estepes nos salões imperiais.',
        l: ['Consagrar ao Céu Eterno', { ceu: 14, povo: 4 }],
        r: ['Presentear embaixadores', { ceu: 10, tesouro: 6 }],
      },
      epilogue: {
        char: 'mercador',
        prompt: 'A aliança entre azul da montanha e branco da porcelana cria beleza jamais esquecida.',
        l: ['Proteger rota do oeste', { exercito: 10, tesouro: 4 }],
        r: ['Exportar vasos pintados', { tesouro: 14, povo: 4 }],
      },
    },
  },
  // 20. A Restauração Parcial dos Exames Keju
  {
    id: 'restauracao_keju',
    title: 'O Retorno dos Exames',
    stages: {
      intro: {
        char: 'chanceler',
        prompt: 'Após décadas suspensos, sábios pedem restaurar os Exames Imperiais Keju para atrair talentos de todo o império.',
        l: ['Manter nomeação hereditária', { exercito: 8, ceu: -6, povo: -6 }],
        r: ['Restaurar os Exames Keju', { ceu: 14, povo: 12, tesouro: -8 }, { addFlags: ['exames_keju'] }],
      },
      branchLeft: {
        char: 'chanceler',
        prompt: 'Jovens estudiosos desistem do serviço público e a administração perde experiência nos condados.',
        l: ['Pagar salários extras', { tesouro: -8, exercito: 4 }],
        r: ['Abrir provas experimentais', { ceu: 10, povo: 8 }, { addFlags: ['exames_keju'] }],
      },
      branchRight: {
        char: 'campones',
        prompt: 'A notícia traz esperança às aldeias: mérito e leitura voltam a abrir portas até aos humildes.',
        l: ['Reservar cotas à nobreza', { exercito: 6, povo: -4 }],
        r: ['Avaliar todos por justiça', { ceu: 12, povo: 12 }],
      },
      climax: {
        char: 'astrologo',
        prompt: 'Os primeiros aprovados combinam domínio dos clássicos com respeito às leis multiculturais da corte.',
        l: ['Distribuí-los nas províncias', { povo: 12, tesouro: 6 }],
        r: ['Convidar à chancelaria', { ceu: 12, tesouro: 4 }],
      },
      epilogue: {
        char: 'chanceler',
        prompt: 'Os exames voltam a entrelaçar o saber ancestral à energia da nova dinastia.',
        l: ['Garantir bolsas aos pobres', { povo: 12, tesouro: -4 }],
        r: ['Rever provas a cada três anos', { ceu: 10, tesouro: 6 }],
      },
    },
  },
  // 21. As Enchentes Devastadoras do Rio Amarelo
  {
    id: 'enchentes_amarelo',
    title: 'As Cheias do Rio Amarelo',
    stages: {
      intro: {
        char: 'campones',
        prompt: 'O Rio Amarelo rompe diques antigos e muda de curso, afogando centenas de aldeias em lama amarela.',
        l: ['Adiar reparos para o verão', { tesouro: 10, povo: -14 }, { addFlags: ['fome_ativa'] }],
        r: ['Mobilizar reparos urgentes', { povo: 14, tesouro: -14 }, { addFlags: ['diques_reforcados'] }],
      },
      branchLeft: {
        char: 'campones',
        prompt: 'A lama impede o plantio de outono e gera protestos amargos nas cidades ribeirinhas.',
        l: ['Mandar patrulhas conter fúria', { exercito: 8, povo: -10 }],
        r: ['Enviar grãos e engenheiros', { povo: 12, tesouro: -12 }, { removeFlags: ['fome_ativa'] }],
      },
      branchRight: {
        char: 'chanceler',
        prompt: 'Cento e cinquenta mil homens reerguem as margens com esteiras de salgueiro e terra compactada.',
        l: ['Cobrar tributo de obra', { tesouro: 10, povo: -6 }],
        r: ['Pagar salários em arroz', { povo: 14, tesouro: -8 }],
      },
      climax: {
        char: 'astrologo',
        prompt: 'Ao fim do inverno, as águas voltam ao leito seguro e deixam terra fértil nas margens.',
        l: ['Consagrar rito ao rio', { ceu: 12, povo: 4 }],
        r: ['Distribuir sementes grátis', { povo: 14, tesouro: -6 }],
      },
      epilogue: {
        char: 'chanceler',
        prompt: 'A obra monumental salva o canal principal e restaura a esperança no vale.',
        l: ['Criar corpo fixo de diques', { povo: 10, tesouro: -4 }],
        r: ['Vigiar chuvas nas nascentes', { ceu: 10, povo: 6 }],
      },
    },
  },
  // 22. O Ministro Bayan e a Linha Dura
  {
    id: 'ministro_bayan',
    title: 'A Linha Dura de Bayan',
    stages: {
      intro: {
        char: 'general',
        prompt: 'O ministro conservador Bayan propõe suspender reformas, reforçar privilégios antigos e impor disciplina severa.',
        l: ['Moderar o rigor de Bayan', { ceu: 10, povo: 10, exercito: -4 }],
        r: ['Apoiar a linha dura', { exercito: 14, povo: -12, ceu: -6 }],
      },
      branchLeft: {
        char: 'chanceler',
        prompt: 'A postura equilibrada acalma os mercados e reduz boatos de motim no sul.',
        l: ['Manter reformas graduais', { povo: 12, tesouro: 6 }],
        r: ['Dar cargo militar a Bayan', { exercito: 10, ceu: 4 }],
      },
      branchRight: {
        char: 'campones',
        prompt: 'Proibições de porte de ferro e reuniões pesam demais sobre artesãos e pequenos comerciantes.',
        l: ['Apertar fiscalização', { exercito: 10, povo: -10 }],
        r: ['Abrandar para evitar revolta', { povo: 12, ceu: 6 }],
      },
      climax: {
        char: 'chanceler',
        prompt: 'Uma petição assinada por ministros jovens pede renovação pacífica da administração.',
        l: ['Ouvir e renovar o conselho', { ceu: 12, povo: 12 }],
        r: ['Manter velha guarda unida', { exercito: 12, tesouro: 4 }],
      },
      epilogue: {
        char: 'imperatriz',
        prompt: 'A corte aprende que firmeza sem compaixão quebra antes do esperado.',
        l: ['Cultivar conciliação', { povo: 12, ceu: 6 }],
        r: ['Preservar disciplina justa', { exercito: 10, ceu: 4 }],
      },
    },
  },
  // 23. As Reformas do Chanceler Toqto'a
  {
    id: 'toqtoa',
    title: 'As Reformas de Toqto\'a',
    stages: {
      intro: {
        char: 'chanceler',
        prompt: 'O enérgico chanceler Toqto\'a propõe compilar as histórias Song, Liao e Jin e retomar obras públicas urgentes.',
        l: ['Poupar prata nas obras', { tesouro: 10, ceu: -4 }],
        r: ['Apoiar Toqto\'a integralmente', { ceu: 12, povo: 10, tesouro: -10 }],
      },
      branchLeft: {
        char: 'astrologo',
        prompt: 'Os escribas pedem ao menos verba para finalizar as crônicas antes que arquivos se percam.',
        l: ['Copiar só os principais', { ceu: 6, tesouro: 4 }],
        r: ['Aprovar a compilação completa', { ceu: 12, tesouro: -6 }],
      },
      branchRight: {
        char: 'general',
        prompt: 'Com o rio contido e os livros prontos, Toqto\'a também lidera tropas disciplinadas restaurando a ordem no sul.',
        l: ['Celebrar e mantê-lo no cargo', { exercito: 12, ceu: 10 }],
        r: ['Pedir que priorize finanças', { tesouro: 12, povo: 6 }],
      },
      climax: {
        char: 'eunuco',
        prompt: 'Rivais invejosos sussurram acusações contra o chanceler no auge de sua popularidade.',
        l: ['Acreditar nos boatos', { exercito: -10, ceu: -10 }],
        r: ['Proteger o ministro fiel', { ceu: 14, povo: 10, exercito: 8 }],
      },
      epilogue: {
        char: 'chanceler',
        prompt: 'As três histórias oficiais e os diques renovados permanecem legado vivo do governo Toqto\'a.',
        l: ['Honrá-lo nos anais', { ceu: 12, povo: 6 }],
        r: ['Consolidar as obras feitas', { povo: 10, tesouro: 4 }],
      },
    },
  },
  // 24. Os Embaixadores do Papa em Dadu
  {
    id: 'embaixadores_papa',
    title: 'Os Enviados do Ocidente',
    stages: {
      intro: {
        char: 'emissario',
        prompt: 'Monges enviados do distante ocidente chegam a Dadu com presentes de vidro e cavalos altos pedindo paz e diálogo.',
        l: ['Receber com breve formalidade', { ceu: 6, tesouro: 6 }],
        r: ['Acolher em audiência aberta', { ceu: 12, povo: 8, tesouro: -4 }],
      },
      branchLeft: {
        char: 'mercador',
        prompt: 'Os comerciantes europeus reclamam de taxas duplas nas fronteiras da Pérsia e pedem cartas seguras.',
        l: ['Deixar por conta local', { tesouro: 4, ceu: -2 }],
        r: ['Conceder salvo-conduto real', { tesouro: 12, ceu: 8 }],
      },
      branchRight: {
        char: 'astrologo',
        prompt: 'Os visitantes encantam-se com o correio rápido, a tolerância religiosa e o tamanho dos jardins imperiais.',
        l: ['Trocar livros de astronomia', { ceu: 12, tesouro: -4 }],
        r: ['Enviar presentes de seda', { ceu: 10, tesouro: -6, povo: 4 }],
      },
      climax: {
        char: 'chanceler',
        prompt: 'A diplomacia continental reduz tensões nas rotas de comércio entre a China e o Mediterrâneo.',
        l: ['Firmar acordo de passagem', { tesouro: 14, povo: 6 }],
        r: ['Manter embaixada permanente', { ceu: 12, povo: 8 }],
      },
      epilogue: {
        char: 'emissario',
        prompt: 'Mensagens cruzam seis mil milhas levando respeito ao nome da Grande Yuan.',
        l: ['Apoiar estradas ocidentais', { tesouro: 12, povo: 4 }],
        r: ['Reforçar ritos da corte', { ceu: 12, povo: 2 }],
      },
    },
  },
  // 25. A Peste nas Rotas das Caravanas
  {
    id: 'peste_caravanas',
    title: 'A Peste das Rotas',
    stages: {
      intro: {
        char: 'campones',
        prompt: 'Uma doença grave acompanha caravanas vindas da estepe oeste. Portos e pousadas temem abrirem suas portas.',
        l: ['Manter comércio sem parar', { tesouro: 12, povo: -14 }],
        r: ['Impor quarentena e remédios', { povo: 12, tesouro: -12 }],
      },
      branchLeft: {
        char: 'mercador',
        prompt: 'Os mercados esvaziam-se em pânico e cidades vizinhas fecham estradas às caravanas da capital.',
        l: ['Reabrir mercados à força', { exercito: 6, povo: -10 }],
        r: ['Suspender feiras e ajudar', { povo: 12, tesouro: -10 }],
      },
      branchRight: {
        char: 'astrologo',
        prompt: 'Médicos fervem vinagre e ervas nas pousadas Yam enquanto isolam cargas suspeitas por quarenta dias.',
        l: ['Manter só preces rituais', { ceu: 10, povo: -6 }],
        r: ['Combinar ritos e higiene', { povo: 14, ceu: 8 }],
      },
      climax: {
        char: 'campones',
        prompt: 'Com rigor e paciência, a febre enfim cede antes da primavera deixando as vilas aliviadas.',
        l: ['Isentar famílias enlutadas', { povo: 14, tesouro: -8 }],
        r: ['Reabrir estradas devagar', { tesouro: 10, povo: 6 }],
      },
      epilogue: {
        char: 'chanceler',
        prompt: 'Os registros da quarentena salvam futuras gerações nas rotas longas da Ásia.',
        l: ['Fixar postos de saúde Yam', { povo: 12, tesouro: -4 }],
        r: ['Armazenar ervas secas', { tesouro: 8, povo: 6 }],
      },
    },
  },
  // 26. A Porcelana Branca e Azul de Exportação
  {
    id: 'porcelana_yuan',
    title: 'A Porcelana Azul Yuan',
    stages: {
      intro: {
        char: 'mercador',
        prompt: 'Oleiros de Jingdezhen combinam caulim puro e cobalto azul importado para criar pratos imensos para o oeste.',
        l: ['Produzir apenas peças simples', { tesouro: 6, ceu: 2 }],
        r: ['Exportar grandes pratos azuis', { tesouro: 16, povo: 6 }],
      },
      branchLeft: {
        char: 'mercador',
        prompt: 'Sultões lamentam não encontrar porcelana fina capaz de durar grandes banquetes de verão.',
        l: ['Exportar celadon comum', { tesouro: 8, povo: 2 }],
        r: ['Lançar linha azul-branca', { tesouro: 14, povo: 6 }],
      },
      branchRight: {
        char: 'emissario',
        prompt: 'Dragões de três garras, ondas e flores pintadas em azul correm pelas caravanas até Damasco e Cairo.',
        l: ['Controlar qualidade no porto', { ceu: 10, tesouro: 8 }],
        r: ['Expandir fornos noturnos', { tesouro: 16, povo: 6 }],
      },
      climax: {
        char: 'campones',
        prompt: 'As famílias oleiras enriquecem e erguem pontes e escolas ao redor dos fornos.',
        l: ['Cobrar imposto sobre lucro', { tesouro: 12, povo: -2 }],
        r: ['Deixar lucro nas vilas', { povo: 14, ceu: 6 }],
      },
      epilogue: {
        char: 'mercador',
        prompt: 'A porcelana azul Yuan abre o caminho para o auge mundial da arte cerâmica chinesa.',
        l: ['Manter rotas de cobalto', { tesouro: 12, povo: 4 }],
        r: ['Guardar obras-primas na corte', { ceu: 12, tesouro: 2 }],
      },
    },
  },
  // 27. Os Guardas Imperiais Keshig
  {
    id: 'guarda_keshig',
    title: 'Os Guardas Keshig',
    stages: {
      intro: {
        char: 'general',
        prompt: 'Os doze mil guardas Keshig juram proteção pessoal dia e noite. Pedem mais rações de inverno e novos cavalos.',
        l: ['Cortar despesas da guarda', { tesouro: 10, exercito: -8 }],
        r: ['Fortalecer o corpo Keshig', { exercito: 14, tesouro: -10 }],
      },
      branchLeft: {
        char: 'eunuco',
        prompt: 'A redução gerou descontentamento nos pátios noturnos e atraso na troca das sentinelas.',
        l: ['Exigir disciplina gratuita', { exercito: -6, ceu: -4 }],
        r: ['Repor rações essenciais', { exercito: 10, tesouro: -6 }],
      },
      branchRight: {
        char: 'chanceler',
        prompt: 'A guarda de elite é invencível, mas alguns comandantes intrometem-se em disputas fiscais.',
        l: ['Deixar exercerem vigilância', { exercito: 8, povo: -6 }],
        r: ['Limitar à proteção do trono', { ceu: 12, exercito: 6 }],
      },
      climax: {
        char: 'general',
        prompt: 'Em uma noite gelada, os Keshig frustram uma emboscada no jardim do norte com absoluta precisão.',
        l: ['Premiar com cintos de prata', { exercito: 12, tesouro: -6 }],
        r: ['Elevar capitães fiéis', { exercito: 12, ceu: 8 }],
      },
      epilogue: {
        char: 'imperatriz',
        prompt: 'Com a guarda firme e discreta, o palácio descansa sob as estrelas de inverno.',
        l: ['Garantir revezamento anual', { exercito: 10, povo: 4 }],
        r: ['Celebrar lealdade no banquete', { ceu: 10, exercito: 6 }],
      },
    },
  },
  // 28. A Rebelião dos Barqueiros de Sal
  {
    id: 'barqueiros_sal',
    title: 'Os Barqueiros de Sal',
    stages: {
      intro: {
        char: 'mercador',
        prompt: 'A alta taxa sobre o sal deixou barqueiros sem ganho e gerou contrabando armado no delta do Yangtzé.',
        l: ['Mandar tropas apreender barcos', { exercito: 8, povo: -12 }],
        r: ['Reduzir taxa do sal no sul', { povo: 12, tesouro: -10 }],
      },
      branchLeft: {
        char: 'campones',
        prompt: 'Aldeias inteiras escondem sacas de sal branco e desafiam os fiscais durante a maré alta.',
        l: ['Multar vilas suspeitas', { tesouro: 8, povo: -10 }],
        r: ['Oferecer perdão e ajuste', { povo: 12, ceu: 6 }],
      },
      branchRight: {
        char: 'mercador',
        prompt: 'Com o imposto menor, o contrabando desaparece e o volume legal acaba mantendo a arrecadação!',
        l: ['Manter taxa justa fixa', { povo: 12, tesouro: 10 }],
        r: ['Subir só para mercadores ricos', { tesouro: 12, povo: 4 }],
      },
      climax: {
        char: 'general',
        prompt: 'Os barqueiros agradecidos oferecem escoltar gratuitamente cargas de emergência quando há enchentes.',
        l: ['Aceitar aliança cívica', { povo: 14, exercito: 6 }],
        r: ['Manter fiscalização armada', { exercito: 10, tesouro: 4 }],
      },
      epilogue: {
        char: 'chanceler',
        prompt: 'O sal volta a ser fonte de sustento pacífico em todo o litoral oriental.',
        l: ['Auditar salinas todo ano', { ceu: 10, tesouro: 6 }],
        r: ['Proteger famílias barqueiras', { povo: 12, ceu: 4 }],
      },
    },
  },
  // 29. O Cerco às Cidades do Yangtzé
  {
    id: 'cerco_yangtze',
    title: 'As Fortalezas do Rio',
    stages: {
      intro: {
        char: 'general',
        prompt: 'Senhores locais fortificam cidades muradas às margens do Yangtzé e retêm impostos alegando insegurança.',
        l: ['Conceder perdão e autonomia', { povo: 8, ceu: -6, tesouro: -4 }],
        r: ['Marchar para restaurar ordem', { exercito: 12, tesouro: -10 }],
      },
      branchLeft: {
        char: 'chanceler',
        prompt: 'A concessão acalma a região, mas incentiva outros governadores a atrasarem suas contas.',
        l: ['Tolerar atraso neste ciclo', { tesouro: -8, povo: 4 }],
        r: ['Enviar inspetor firme', { ceu: 10, tesouro: 8 }],
      },
      branchRight: {
        char: 'general',
        prompt: 'As cidades rendem-se rapidamente ao ver as catapultas e barcas de fogo posicionadas no rio.',
        l: ['Poupar cidadãos e mercados', { povo: 12, ceu: 8 }],
        r: ['Confiscar armas dos fortes', { exercito: 12, tesouro: 8 }],
      },
      climax: {
        char: 'chanceler',
        prompt: 'É preciso nomear magistrados respeitados que unam rigor fiscal e diálogo com o povo do sul.',
        l: ['Escolher letrados locais', { povo: 14, ceu: 8 }],
        r: ['Mesclar civis e militares', { exercito: 10, tesouro: 6 }],
      },
      epilogue: {
        char: 'mercador',
        prompt: 'O fluxo do arroz e da seda retoma seu compasso calmo ao longo do grande rio.',
        l: ['Reduzir taxas de travessia', { povo: 12, tesouro: 4 }],
        r: ['Manter patrulha fluvial', { exercito: 10, tesouro: 2 }],
      },
    },
  },
  // 30. A Divisão dos Príncipes do Norte
  {
    id: 'principes_norte',
    title: 'Os Príncipes do Norte',
    stages: {
      intro: {
        char: 'emissario',
        prompt: 'Irmãos rivais disputam o controle das pastagens do norte e enviam cartas buscando apoio do Trono Central.',
        l: ['Apoiar o irmão mais velho', { exercito: 10, ceu: 4 }],
        r: ['Mediar acordo entre ambos', { ceu: 12, povo: 8, tesouro: -6 }],
      },
      branchLeft: {
        char: 'general',
        prompt: 'O ramo preterido bloqueia estradas de cavalos e desafia a decisão em campo aberto.',
        l: ['Enviar cavalaria pacificadora', { exercito: 12, tesouro: -8 }],
        r: ['Oferecer terras a oeste', { tesouro: -8, povo: 6 }],
      },
      branchRight: {
        char: 'emissario',
        prompt: 'Sob a tenda de conselho, os príncipes partem uma flecha ao meio prometendo não lutar mais.',
        l: ['Fixar fronteiras claras', { ceu: 12, exercito: 6 }],
        r: ['Celebrar grande festa de paz', { povo: 12, tesouro: -6 }],
      },
      climax: {
        char: 'chanceler',
        prompt: 'Com o norte unido, nenhuma ameaça externa ousa testar as estepes durante a estação fria.',
        l: ['Renovar alianças anuais', { ceu: 12, povo: 6 }],
        r: ['Aumentar comércio de cavalos', { exercito: 10, tesouro: 10 }],
      },
      epilogue: {
        char: 'astrologo',
        prompt: 'O vento limpo da estepe sopra calmo sobre as tendas brancas e os estandartes em paz.',
        l: ['Registrar acordo nos anais', { ceu: 10, povo: 4 }],
        r: ['Fortalecer postos de fronteira', { exercito: 10, tesouro: 2 }],
      },
    },
  },
  // 31. A Retirada para a Estepe Setentrional
  {
    id: 'retirada_estepe',
    title: 'Os Ventos da Estepe',
    stages: {
      intro: {
        char: 'general',
        prompt: 'Com as cidades do sul em agitação, generais debatem se devemos resistir nas muralhas ou reforçar o refúgio da estepe.',
        l: ['Reforçar reservas no norte', { exercito: 12, tesouro: -6, povo: -4 }],
        r: ['Defender as cidades unidas', { povo: 12, ceu: 8, tesouro: -8 }],
      },
      branchLeft: {
        char: 'emissario',
        prompt: 'As tribos ancestrais do norte acolhem o estandarte com respeito, mas exigem respeito aos velhos ritos.',
        l: ['Preservar costumes nômades', { exercito: 12, ceu: 4 }],
        r: ['Unir ritos da corte e estepe', { ceu: 12, povo: 6 }],
      },
      branchRight: {
        char: 'chanceler',
        prompt: 'As cidades respondem positivamente quando os impostos são justos e a lei protege todos os povos.',
        l: ['Reduzir encargos rurais', { povo: 14, tesouro: -6 }],
        r: ['Fortalecer guarnições urbanas', { exercito: 12, tesouro: -6 }],
      },
      climax: {
        char: 'imperatriz',
        prompt: 'Sob um céu de estrelas claras, lembramos que o horizonte pertence a quem sabe unir firmeza e prudência.',
        l: ['Cultivar a memória ancestral', { ceu: 14, exercito: 6 }],
        r: ['Buscar paz com vizinhos', { povo: 14, ceu: 6 }],
      },
      epilogue: {
        char: 'astrologo',
        prompt: 'Os cavalos relincham ao amanhecer diante do sol dourado — a jornada ainda continua.',
        l: ['Preparar nova estratégia', { exercito: 10, tesouro: 4 }],
        r: ['Preservar a harmonia interna', { povo: 12, ceu: 6 }],
      },
    },
  },
  // 32. O Último Estandarte da Grande Yuan
  {
    id: 'ultimo_estandarte',
    title: 'O Estandarte da Grande Yuan',
    stages: {
      intro: {
        char: 'astrologo',
        prompt: 'Quatro mares e dez mil li curvam-se sob a memória do grande império que ligou Oriente e Ocidente pela primeira vez.',
        l: ['Honrar a coragem das estepes', { exercito: 12, ceu: 8 }],
        r: ['Honrar a paz das estradas', { povo: 12, ceu: 10 }],
      },
      branchLeft: {
        char: 'general',
        prompt: 'Os velhos comandantes erguem as espadas sob o estandarte branco jurando proteger o nome da casa.',
        l: ['Reforçar guarda imperial', { exercito: 12, tesouro: 4 }],
        r: ['Promover disciplina e justiça', { exercito: 8, ceu: 10 }],
      },
      branchRight: {
        char: 'mercador',
        prompt: 'As rotas abertas por esta era trouxeram bússolas, papel, seda e porcelana ao encontro de todo o mundo.',
        l: ['Manter portos sempre abertos', { tesouro: 14, povo: 8 }],
        r: ['Consagrar paz entre nações', { ceu: 12, povo: 10 }],
      },
      climax: {
        char: 'chanceler',
        prompt: 'Os cronistas fecham o volume dourado da Grande Yuan perguntando qual lição brilhará para a eternidade.',
        l: ['A força de um império unido', { exercito: 12, ceu: 8 }],
        r: ['A ponte entre muitos povos', { ceu: 14, povo: 10 }],
      },
      epilogue: {
        char: 'astrologo',
        prompt: 'Sob o céu azul infinito, o ciclo gira calmo para a próxima dinastia do Dragão.',
        l: ['Vigilância para o futuro', { exercito: 10, tesouro: 4 }],
        r: ['Gratidão pela jornada', { povo: 12, ceu: 8 }],
      },
    },
  },
  // 33. Os Ventos sobre o Japão
  {
    id: 'ventos_japao',
    title: 'Os Ventos sobre o Japão',
    weight: 1.45,
    stages: {
      intro: {
        char: 'emissario',
        prompt: 'O xogunato japonês recusou nossas cartas e executou os enviados Yuan. O Grande Khan exige punição através do mar.',
        l: ['Adiar e negociar por mar', { povo: 8, tesouro: 6, exercito: -6 }],
        r: ['Construir grande frota naval', { exercito: 10, tesouro: -14, povo: -8 }],
      },
      branchLeft: {
        char: 'general',
        prompt: 'Os príncipes das estepes chamam a hesitação de fraqueza e cobram mais recrutamento nos estaleiros da Coreia e de Fujian.',
        l: ['Ordenar apenas patrulhas', { exercito: 6, tesouro: -4, ceu: -4 }],
        r: ['Erguer a armada em silêncio', { exercito: 12, tesouro: -12, povo: -6 }],
      },
      branchRight: {
        char: 'campones',
        prompt: 'Madeireiros e remadores protestam nos estaleiros: os navios foram erguidos às pressas, com madeira verde e casco raso.',
        l: ['Forçar a partida imediata', { exercito: 6, povo: -10, ceu: -4 }],
        r: ['Atrasar para reforçar os cascos', { tesouro: -10, exercito: 8, povo: 6 }],
      },
      climax: {
        char: 'astrologo',
        prompt: 'Na baía de Hakata, os samurais resistem atrás de muros de pedra quando um tufão descomunal desaba sobre a frota.',
        l: ['Recolher os sobreviventes', { exercito: -10, povo: 10, ceu: -4 }],
        r: ['Planejar terceira expedição', { exercito: 8, tesouro: -14, povo: -10 }],
      },
      epilogue: {
        char: 'chanceler',
        prompt: 'Os japoneses chamam a tormenta de vento divino. Nos portos de Dadu, o silêncio pesa sobre as famílias dos marinheiros.',
        l: ['Indenizar as famílias do mar', { povo: 12, tesouro: -8, ceu: 8 }],
        r: ['Voltar a atenção ao comércio', { tesouro: 12, ceu: 6 }],
      },
    },
  },
  // 34. O Casamento Real com a Coreia
  {
    id: 'casamento_goryeo',
    title: 'O Casamento Real com a Coreia',
    weight: 1.4,
    stages: {
      intro: {
        char: 'imperatriz',
        prompt: 'A casa real coreana de Goryeo, unida a Dadu por casamentos imperiais, suplica alívio nos pesados tributos de ouro e navios.',
        l: ['Manter as cotas exigidas', { tesouro: 10, exercito: 6, povo: -6 }],
        r: ['Conceder alívio aos aliados', { povo: 10, ceu: 8, tesouro: -6 }],
      },
      branchLeft: {
        char: 'emissario',
        prompt: 'O príncipe herdeiro de Goryeo, criado em nossa corte, lembra que a fome esvazia as vilas costeiras da península.',
        l: ['Aceitar pagamento em ginseng', { tesouro: 8, povo: 6 }],
        r: ['Cortar metade dos impostos', { povo: 12, ceu: 8, tesouro: -8 }],
      },
      branchRight: {
        char: 'chanceler',
        prompt: 'Nobres coreanos elogiam a paz trazida pelos matrimônios e oferecem artesãos navais e sábios astrônomos para Dadu.',
        l: ['Acolhê-los no observatório', { ceu: 12, tesouro: -4 }],
        r: ['Integrá-los às docas do sul', { exercito: 8, tesouro: 8 }],
      },
      climax: {
        char: 'imperatriz',
        prompt: 'Um novo enlace matrimonial entre a princesa imperial e o trono de Goryeo reforçará a estabilidade do flanco oriental.',
        l: ['Impor cortesãos mongóis lá', { exercito: 10, ceu: 6, povo: -6 }],
        r: ['Celebrar aliança de confiança', { ceu: 12, povo: 10, tesouro: -4 }],
      },
      epilogue: {
        char: 'mercador',
        prompt: 'Do papel de amoreira ao celadon, os produtos coreanos chegam em abundância aos palácios e mercados de Dadu.',
        l: ['Taxar artigos de luxo', { tesouro: 12, povo: -2 }],
        r: ['Valorizar a união dos tronos', { ceu: 10, povo: 8 }],
      },
    },
  },
  // 35. As Selvas de Đại Việt
  {
    id: 'selvas_dai_viet',
    title: 'As Selvas de Đại Việt',
    weight: 1.4,
    stages: {
      intro: {
        char: 'general',
        prompt: 'O reino vietnamita de Đại Việt nega passagem às nossas tropas rumo a Champa e prepara emboscadas nos vales úmidos.',
        l: ['Invadir pelo rio Vermelho', { exercito: 8, tesouro: -12, povo: -6 }],
        r: ['Negociar livre trânsito', { ceu: 6, tesouro: -4, exercito: -4 }],
      },
      branchLeft: {
        char: 'general',
        prompt: 'A cavalaria mongol sofre com o calor asfixiante e o terreno alagado; o general vietnamita Trần Hưng Đạo esvazia as cidades.',
        l: ['Queimar reservas para avançar', { exercito: 6, povo: -10, ceu: -6 }],
        r: ['Recuar antes das monções', { exercito: 6, povo: 6, tesouro: -6 }],
      },
      branchRight: {
        char: 'emissario',
        prompt: 'Os vietnamitas prometem tributo simbólico anual de elefantes e ouro se retirarmos os exércitos das suas províncias.',
        l: ['Exigir o rei em pessoa', { ceu: 8, exercito: 4, tesouro: -6 }],
        r: ['Aceitar o tributo honroso', { tesouro: 12, povo: 8, ceu: 6 }],
      },
      climax: {
        char: 'general',
        prompt: 'Na foz do rio Bạch Đằng, estacas de ferro afiadas aguardam sob a maré baixa para encurralar nossas barcas pesadas.',
        l: ['Tentar romper na maré cheia', { exercito: -10, tesouro: -10, ceu: -4 }],
        r: ['Desviar a frota e pactuar paz', { exercito: 8, povo: 8, tesouro: -4 }],
      },
      epilogue: {
        char: 'chanceler',
        prompt: 'A sabedoria das fronteiras tropicais se confirma: nem toda terra rende-se à carga de cavalaria das estepes.',
        l: ['Assegurar os tributos do sul', { tesouro: 12, ceu: 6 }],
        r: ['Reforçar os fortes de Yunnan', { exercito: 10, povo: 4 }],
      },
    },
  },
  // 36. Os Tributos da Rus' e da Horda
  {
    id: 'tributos_rus_horda',
    title: 'Os Tributos da Rus\' e da Horda',
    weight: 1.4,
    stages: {
      intro: {
        char: 'emissario',
        prompt: 'Cavaleiros da Horda de Ouro escoltam enviados dos principados russos (Rus\') até Dadu com peles de zibelina e prata.',
        l: ['Tratá-los como tributários', { ceu: 8, tesouro: 10, povo: -4 }],
        r: ['Acolhê-los no banquete real', { ceu: 10, tesouro: -6, povo: 6 }],
      },
      branchLeft: {
        char: 'chanceler',
        prompt: 'Os príncipes russos pedem patentes de ouro (paiza) que garantam passagem livre pela rede postal Yam entre Volga e Dadu.',
        l: ['Cobrar altas taxas de trânsito', { tesouro: 14, ceu: -4 }],
        r: ['Emitir as placas imperiais', { ceu: 10, tesouro: 8, exercito: 4 }],
      },
      branchRight: {
        char: 'general',
        prompt: 'Um regimento de guerreiros da Rus\' oferece servir na guarda pessoal do imperador em troca de terras e soldo regular.',
        l: ['Recusar tropas estrangeiras', { ceu: 6, exercito: -4, povo: 4 }],
        r: ['Criar a guarda russa imperial', { exercito: 14, tesouro: -10 }],
      },
      climax: {
        char: 'mercador',
        prompt: 'As peles siberianas e o âmbar do norte vendem-se por fortunas nos mercados de Dadu, unindo a Europa oriental à China.',
        l: ['Reservar as peles à nobreza', { tesouro: 10, ceu: 8, povo: -4 }],
        r: ['Abrir leilões aos mercadores', { tesouro: 16, povo: 8 }],
      },
      epilogue: {
        char: 'astrologo',
        prompt: 'Das neves da Rus\' às águas do mar da China, o correio Yam sustenta o maior império terrestre já visto sob o céu.',
        l: ['Expandir as estações postais', { exercito: 8, tesouro: 6, ceu: 6 }],
        r: ['Celebrar a paz da Pax Mongolica', { povo: 12, ceu: 10 }],
      },
    },
  },
];

export const YUAN_DECK = buildDynastyDeck('yuan', YUAN_EVENTS);
