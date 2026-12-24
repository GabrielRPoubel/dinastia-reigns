import { buildDynastyDeck } from './builder.js';

const HAN_EVENTS = [
  // 1. A Missão de Zhang Qian
  {
    id: 'zhang_qian',
    title: 'A Missão de Zhang Qian',
    weight: 1.5,
    stages: {
      intro: {
        id: 'han_zhang_qian_1',
        char: 'emissario',
        prompt: 'Zhang Qian propõe cruzar as dunas do oeste em busca de aliados contra os Xiongnu. A travessia pode levar anos.',
        l: ['Focar na fronteira norte', { exercito: 10, tesouro: 6, ceu: -4 }],
        r: ['Despachar Zhang Qian', { tesouro: -12, exercito: -4, ceu: 10 }],
      },
      branchLeft: {
        id: 'han_zhang_qian_2',
        char: 'general',
        prompt: 'Mesmo sem apoio real, Zhang Qian partiu com poucos batedores e foi cercado pelas tribos das estepes.',
        l: ['Deixar que negocie sozinho', { exercito: 6, ceu: -6 }],
        r: ['Enviar escolta de resgate', { tesouro: -10, exercito: -4, ceu: 8 }],
      },
      branchRight: {
        id: 'han_zhang_qian_2b',
        char: 'emissario',
        prompt: 'Chegam notícias de Taklamakan: Zhang Qian sobreviveu ao cativeiro Xiongnu e ouviu falar de reinos ricos no oeste.',
        l: ['Ordenar seu retorno', { exercito: 6, ceu: -4 }],
        r: ['Mandar seda e provisões', { tesouro: -12, povo: 6, ceu: 8 }],
      },
      climax: {
        id: 'han_zhang_qian_3',
        char: 'mercador',
        prompt: 'Zhang Qian regressa trazendo mapas de Bactria, uvas e relatos de caravanas que ligam a China ao mar distante.',
        l: ['Reservar rotas ao trono', { tesouro: 16, exercito: 6, povo: -6 }, { addFlags: ['rota_aberta'] }],
        r: ['Abrir o caminho aos mercadores', { tesouro: 12, povo: 10, ceu: 8 }, { addFlags: ['rota_aberta'] }],
      },
      epilogue: {
        char: 'chanceler',
        prompt: 'Os escribas batizam o novo trajeto de estrada das sedas. Restam apenas as guarnições nos oásis mais ermos.',
        l: ['Cobrar pedágio nos oásis', { tesouro: 12, povo: -6 }],
        r: ['Manter postos livres e seguros', { povo: 10, ceu: 8, tesouro: -8 }],
      },
    },
  },
  // 2. O Papel de Cai Lun
  {
    id: 'papel_cai_lun',
    title: 'O Papel de Cai Lun',
    stages: {
      intro: {
        char: 'eunuco',
        prompt: 'Cai Lun prensou casca de amoreira, cânhamo e redes velhas em folhas leves para substituir as tábuas de bambu.',
        l: ['Guardar o bambu tradicional', { ceu: 8, tesouro: 6 }],
        r: ['Financiar oficinas de papel', { tesouro: -12, ceu: 10, povo: 6 }],
      },
      branchLeft: {
        char: 'chanceler',
        prompt: 'Arquivistas reclamam que o peso do bambu atrasa os editos fiscais. O método de Cai Lun ainda desperta curiosidade.',
        l: ['Reduzir o volume de cartas', { tesouro: 6, ceu: -6 }],
        r: ['Testar folhas na chancelaria', { tesouro: -8, ceu: 8 }],
      },
      branchRight: {
        char: 'mercador',
        prompt: 'As oficinas perto do rio produzem folhas alvas e macias. Escolas e mercadores disputam os primeiros fardos.',
        l: ['Restringir o uso ao palácio', { ceu: 10, tesouro: 6 }],
        r: ['Liberar a venda às províncias', { tesouro: 12, povo: 8 }],
      },
      climax: {
        char: 'astrologo',
        prompt: 'Mestres pedem copiar os clássicos inteiros nas novas folhas, mas puristas temem que o papel apodreça na umidade.',
        l: ['Selar cópias em cofres secos', { ceu: 12, tesouro: -8 }],
        r: ['Espalhar pergaminhos às escolas', { povo: 12, ceu: 8, tesouro: -10 }],
      },
      epilogue: {
        char: 'eunuco',
        prompt: 'O nome de Cai Lun corre pelas oficinas de todo o império. Devemos premiá-lo com terras ou com um título de corte?',
        l: ['Conceder pensão modesta', { tesouro: 8, ceu: 4 }],
        r: ['Elevar o mestre à nobreza', { ceu: 12, tesouro: -8, povo: 6 }],
      },
    },
  },
  // 3. Aliança Heqin com os Xiongnu
  {
    id: 'alianca_heqin',
    title: 'Aliança Heqin com os Xiongnu',
    stages: {
      intro: {
        char: 'chanceler',
        prompt: 'O líder Xiongnu exige o tratado Heqin: uma princesa imperial, seda e grãos em troca de silêncio no passo norte.',
        l: ['Responder com cavalaria', { exercito: 12, tesouro: -8, povo: -8 }, { addFlags: ['guerra_norte'] }],
        r: ['Negociar o tratado de paz', { povo: 10, tesouro: -12, ceu: -6 }],
      },
      branchLeft: {
        char: 'general',
        prompt: 'Os batedores Xiongnu incendiaram celeiros em Shanxi e provocam nossa guarda a cruzar as dunas geladas.',
        l: ['Segurar as muralhas de barro', { exercito: 8, povo: -6 }],
        r: ['Perseguir até a estepe aberta', { exercito: -10, ceu: 10, tesouro: -8 }],
      },
      branchRight: {
        char: 'imperatriz',
        prompt: 'Uma dama da família real prepara o séquito para o norte. A corte chora, mas pede que o tributo não se torne humilhação.',
        l: ['Enviar dote apenas de seda', { tesouro: -10, ceu: -4 }],
        r: ['Juntar músicos e letrados', { tesouro: -12, ceu: 10, povo: 6 }],
      },
      climax: {
        char: 'emissario',
        prompt: 'Nas tendas do norte, os anciãos debatem se o acordo durará uma geração ou cairá no próximo inverno seco.',
        l: ['Reforçar torres na fronteira', { exercito: 12, tesouro: -10 }],
        r: ['Abrir feiras de cavalos e chá', { tesouro: 12, povo: 10, exercito: -6 }],
      },
      epilogue: {
        char: 'chanceler',
        prompt: 'Os sinos do passo anunciam um outono sem fumaça. O tratado Heqin marca o equilíbrio tênue entre ouro e espada.',
        l: ['Poupar a prata do próximo ano', { tesouro: 12, exercito: -6 }],
        r: ['Renovar votos de amizade', { povo: 8, ceu: 8, tesouro: -8 }],
      },
    },
  },
  // 4. Os Anais de Sima Qian
  {
    id: 'sima_qian',
    title: 'Os Anais de Sima Qian',
    stages: {
      intro: {
        char: 'chanceler',
        prompt: 'O historiador Sima Qian ousa registrar erros dos antigos soberanos no Grande Livro dos Anais. Tolera a verdade?',
        l: ['Censurar passagens severas', { exercito: 6, ceu: -10 }],
        r: ['Proteger a escrita fiel', { ceu: 14, povo: 6, tesouro: -6 }],
      },
      branchLeft: {
        char: 'eunuco',
        prompt: 'Cortesãos sugerem punir o escriba por defender um general derrotado no norte. A sala aguarda seu veredito.',
        l: ['Comutar em multa pesada', { tesouro: 10, ceu: -8 }],
        r: ['Permitir que conclua no exílio', { ceu: 10, povo: 6 }],
      },
      branchRight: {
        char: 'astrologo',
        prompt: 'Sima Qian reúne crônicas de dinastias extintas e tabelas astronômicas. Pede acesso às câmaras seladas do palácio.',
        l: ['Permitir só cópias externas', { ceu: 6, tesouro: 4 }],
        r: ['Abrir os arquivos sagrados', { ceu: 12, tesouro: -6 }],
      },
      climax: {
        char: 'imperatriz',
        prompt: 'Os cento e trinta capítulos estão prontos. O retrato nu do poder pode tanto educar príncipes quanto ferir o orgulho real.',
        l: ['Guardar em cofre de bronze', { ceu: 8, exercito: 6 }],
        r: ['Ler trechos na corte aberta', { povo: 10, ceu: 10, exercito: -6 }],
      },
      epilogue: {
        char: 'chanceler',
        prompt: 'Gerações futuras lerão este reinado pela tinta de Sima Qian. Como deseja encerrar seu prefácio imperial?',
        l: ['Destacar as grandes obras', { exercito: 8, tesouro: 6 }],
        r: ['Honrar a humildade perante o Céu', { ceu: 12, povo: 6 }],
      },
    },
  },
  // 5. Monopólio de Sal e Ferro
  {
    id: 'sal_ferro',
    title: 'Monopólio de Sal e Ferro',
    stages: {
      intro: {
        char: 'mercador',
        prompt: 'Ministros propõem estatizar as salinas costeiras e forjas de ferro para custear o exército sem taxar mais os camponeses.',
        l: ['Preservar guildas privadas', { povo: 10, tesouro: -10 }],
        r: ['Estatizar sal e ferro', { tesouro: 16, povo: -12, exercito: 6 }],
      },
      branchLeft: {
        char: 'general',
        prompt: 'Sem fundições estatais, o preço das pontas de lança disparou entre os armeiros privados de Henan.',
        l: ['Comprar lotes menores', { exercito: -8, tesouro: 8 }],
        r: ['Requisitar forjas em emergência', { exercito: 12, povo: -8 }],
      },
      branchRight: {
        char: 'campones',
        prompt: 'Aldeões queixam-se de enxadas caras e sal de baixa pureza vendido pelos novos inspetores da coroa.',
        l: ['Manter fiscais rigorosos', { tesouro: 12, povo: -10 }],
        r: ['Subsidiar ferramentas agrícolas', { povo: 12, tesouro: -10 }],
      },
      climax: {
        char: 'chanceler',
        prompt: 'Contrabandistas transportam sacas de sal branco por rios escuros durante a noite. Os cofres perdem prata a cada lua.',
        l: ['Reforçar patrulhas nos canais', { exercito: 8, tesouro: 8, povo: -8 }],
        r: ['Baixar preço e reduzir o lucro', { povo: 12, tesouro: -6 }],
      },
      epilogue: {
        char: 'mercador',
        prompt: 'As grandes salinas estabilizam as finanças do ano. Os mercadores pedem licenças fixas para evitar novas reformas.',
        l: ['Conceder alvarás anuais', { tesouro: 12, povo: -4 }],
        r: ['Partilhar gestão com conselhos', { povo: 10, ceu: 6 }],
      },
    },
  },
  // 6. Os Cavalos Celestiais de Ferghana
  {
    id: 'cavalos_ferghana',
    title: 'Os Cavalos Celestiais de Ferghana',
    stages: {
      intro: {
        char: 'general',
        prompt: 'Garanhões velozes de Ferghana prometem transformar nossa cavalaria, mas o rei local recusa vendê-los por ouro.',
        l: ['Criar cavalos nas estepes', { tesouro: 8, exercito: -6 }],
        r: ['Organizar expedição ao oeste', { exercito: 14, tesouro: -14 }],
      },
      branchLeft: {
        char: 'emissario',
        prompt: 'Um criador exilado oferece vinte éguas nobres em troca de abrigo e terras perto das pastagens de Gansu.',
        l: ['Recusar o pacto suspeito', { ceu: 6, exercito: -6 }],
        r: ['Acolher o criador estrangeiro', { exercito: 10, tesouro: -8 }],
      },
      branchRight: {
        char: 'general',
        prompt: 'Após cruzar montanhas áridas, nossos soldados cercam a cidade murada de Dayuan. Os poços começam a secar.',
        l: ['Exigir tributo e recuar', { exercito: 8, tesouro: -6 }],
        r: ['Forçar rendição com água desviada', { exercito: 14, povo: -8, ceu: -6 }],
      },
      climax: {
        char: 'astrologo',
        prompt: 'Os cavalos celestes chegam ao estábulo real sob chuvas de primavera. Os poetas cantam o augúrio de vitória.',
        l: ['Consagrar os melhores ao rito', { ceu: 12, exercito: 4 }],
        r: ['Formar a guarda de elite', { exercito: 14, tesouro: -6 }],
      },
      epilogue: {
        char: 'emissario',
        prompt: 'Reinos vizinhos curvaram-se ao alcance da nossa montaria. Um enviado pede paz em nome do vale distante.',
        l: ['Cobrar cavalos por ano', { exercito: 10, tesouro: 6 }],
        r: ['Estabelecer mercado equino', { tesouro: 12, povo: 8 }],
      },
    },
  },
  // 7. A Revolta dos Sete Estados
  {
    id: 'sete_estados',
    title: 'A Revolta dos Sete Estados',
    stages: {
      intro: {
        char: 'chanceler',
        prompt: 'Príncipes vassalos conspiram contra o corte de suas terras feudais. Sete estandartes ameaçam marchar sobre a capital.',
        l: ['Adiar a redução dos feudos', { povo: 6, exercito: -8, tesouro: 6 }],
        r: ['Impor a autoridade central', { ceu: 12, exercito: -6, tesouro: -8 }],
      },
      branchLeft: {
        char: 'eunuco',
        prompt: 'Os príncipes enxergaram hesitação e passaram a cunhar moedas próprias nas províncias orientais.',
        l: ['Exigir lealdade por carta', { ceu: -8, tesouro: 6 }],
        r: ['Enviar o exército imperial', { exercito: 10, tesouro: -12 }],
      },
      branchRight: {
        char: 'general',
        prompt: 'Os rebeldes de Wu e Chu bloqueiam os barcos de trigo vindos do sul. A capital prepara defesas às pressas.',
        l: ['Cortar os víveres do inimigo', { exercito: 12, povo: -8 }],
        r: ['Romper o cerco em batalha', { exercito: -10, ceu: 10, tesouro: -6 }],
      },
      climax: {
        char: 'chanceler',
        prompt: 'Um príncipe traído oferece abrir as portas de sua cidade se o senhor sacrificar o conselheiro que sugeriu o decreto.',
        l: ['Recusar trair seu ministro', { ceu: 12, exercito: -8 }],
        r: ['Ceder ao acordo amargo', { exercito: 12, ceu: -10, povo: 4 }],
      },
      epilogue: {
        char: 'imperatriz',
        prompt: 'Os feudos derrotados foram divididos em pequenos condados leais. Resta decidir o destino das famílias nobres.',
        l: ['Reintegrar herdeiros fiéis', { povo: 10, ceu: 8 }],
        r: ['Trazer todos sob vigilância', { exercito: 10, tesouro: 8, povo: -6 }],
      },
    },
  },
  // 8. O Sismógrafo de Zhang Heng
  {
    id: 'zhang_heng',
    title: 'O Sismógrafo de Zhang Heng',
    stages: {
      intro: {
        char: 'astrologo',
        prompt: 'O sábio Zhang Heng forjou um vaso de bronze com oito dragões e sapos para detectar tremores a milhares de li.',
        l: ['Tratar como curiosidade cara', { tesouro: 8, ceu: -6 }],
        r: ['Instalar no pátio astronômico', { ceu: 12, tesouro: -10 }],
      },
      branchLeft: {
        char: 'chanceler',
        prompt: 'Um tremor silencioso derrubou telhas no oeste sem aviso prévio. A corte lembra do instrumento recusado.',
        l: ['Apenas mandar víveres', { tesouro: -8, povo: 6 }],
        r: ['Convocar Zhang Heng com urgência', { ceu: 10, tesouro: -6 }],
      },
      branchRight: {
        char: 'astrologo',
        prompt: 'Certa manhã a esfera do dragão ocidental caiu na boca do sapo, mas ninguém em Chang\'an sentiu a terra tremer.',
        l: ['Rir do alarme falso', { ceu: -8, exercito: 4 }],
        r: ['Mandar cavaleiros ao oeste', { tesouro: -8, povo: 8, ceu: 8 }],
      },
      climax: {
        char: 'campones',
        prompt: 'Um mensageiro confirma que um grande terremoto abalou Longxi exatamente na hora indicada pelo bronze!',
        l: ['Enviar tropas para ordem', { exercito: 8, povo: 6 }],
        r: ['Abrir celeiros para as vítimas', { povo: 14, tesouro: -10, ceu: 8 }],
      },
      epilogue: {
        char: 'astrologo',
        prompt: 'O vaso de dragões torna-se maravilha da corte. Zhang Heng pede agora verba para um globo celeste movido a água.',
        l: ['Conservar só o sismógrafo', { tesouro: 10, ceu: 2 }],
        r: ['Financiar o globo celeste', { ceu: 14, tesouro: -10 }],
      },
    },
  },
  // 9. A Conquista do Corredor Hexi
  {
    id: 'corredor_hexi',
    title: 'A Conquista do Corredor Hexi',
    stages: {
      intro: {
        char: 'general',
        prompt: 'As estreitas terras de Hexi são a chave do oeste. Expulsar os nômades garantirá passagem segura para nossas sedas.',
        l: ['Manter tropas aquém do rio', { tesouro: 8, exercito: -6 }],
        r: ['Marchar pelo Corredor Hexi', { exercito: 12, tesouro: -12, povo: -6 }],
      },
      branchLeft: {
        char: 'mercador',
        prompt: 'Caravanas reclamam de ataques constantes nos desfiladeiros e ameaçam abandonar a rota ocidental.',
        l: ['Tributar escoltas privadas', { tesouro: 8, povo: -6 }],
        r: ['Retomar o avanço militar', { exercito: 10, tesouro: -10 }],
      },
      branchRight: {
        char: 'general',
        prompt: 'Nossa vanguarda tomou Dunhuang e os vales nevados. Precisamos colonizar os oásis antes que o inverno chegue.',
        l: ['Deixar apenas guarnições', { exercito: 10, tesouro: -8 }],
        r: ['Assentar famílias de lavradores', { povo: 10, tesouro: -10, exercito: 6 }],
      },
      climax: {
        char: 'emissario',
        prompt: 'Tribos Qiang observam das montanhas e oferecem cavalos em troca de livre acesso às nascentes de água.',
        l: ['Proibir descida aos vales', { exercito: 10, ceu: -6 }],
        r: ['Partilhar as águas em paz', { povo: 10, tesouro: 6, ceu: 8 }],
      },
      epilogue: {
        char: 'chanceler',
        prompt: 'Quatro prefeituras floridas agora protegem o oeste do império. Qual será o lema das novas cidades?',
        l: ['Fortaleza e Glória Militar', { exercito: 12, tesouro: 4 }],
        r: ['Fé e Comércio entre Povos', { tesouro: 10, povo: 8 }],
      },
    },
  },
  // 10. A Corte da Imperatriz Lü
  {
    id: 'imperatriz_lu',
    title: 'A Corte da Imperatriz Lü',
    stages: {
      intro: {
        char: 'imperatriz',
        prompt: 'O clã da Imperatriz solicita cargos-chave na guarda e nas finanças, alegando proteger o jovem trono contra rivais.',
        l: ['Limitar cargos ao mérito', { ceu: 10, exercito: 6 }],
        r: ['Confiar no clã da Imperatriz', { tesouro: 10, ceu: -8, povo: -6 }],
      },
      branchLeft: {
        char: 'eunuco',
        prompt: 'Parentes da Imperatriz reúnem-se à noite nos pavilhões internos. Rumores falam de selos duplicados.',
        l: ['Silenciar os boatos na corte', { ceu: -6, exercito: 6 }],
        r: ['Vigiá-los com a guarda fiel', { exercito: 10, tesouro: -8 }],
      },
      branchRight: {
        char: 'chanceler',
        prompt: 'Ministros veteranos ameaçam renunciar juntos se os parentes da Imperatriz controlarem o exército da capital.',
        l: ['Substituir os ministros', { exercito: 8, ceu: -10 }],
        r: ['Partilhar comandos com prudência', { ceu: 10, povo: 6 }],
      },
      climax: {
        char: 'imperatriz',
        prompt: 'No banquete do solstício, a Imperatriz ergue a taça diante dos dois partidos. Uma única frase evitará sangue.',
        l: ['Juramento às leis ancestrais', { ceu: 12, povo: 6 }],
        r: ['Perdão amplo sob espada firme', { exercito: 12, tesouro: 6 }],
      },
      epilogue: {
        char: 'chanceler',
        prompt: 'A crise palaciana esfriou sem incendiar a capital. Os escribas pedem discrição ao narrar aqueles meses.',
        l: ['Arquivar em sigilo imperial', { ceu: 6, tesouro: 6 }],
        r: ['Advertir futuros consortes', { ceu: 10, povo: 4 }],
      },
    },
  },
  // 11. A Escola Imperial Taixue
  {
    id: 'escola_taixue',
    title: 'A Escola Imperial Taixue',
    stages: {
      intro: {
        char: 'chanceler',
        prompt: 'Eruditos pedem fundar a Academia Taixue para formar administradores leais nos clássicos confucionistas.',
        l: ['Manter mestres particulares', { tesouro: 10, ceu: -6 }],
        r: ['Erguer a Academia Taixue', { ceu: 14, povo: 8, tesouro: -12 }],
      },
      branchLeft: {
        char: 'astrologo',
        prompt: 'Sem escola central, províncias interpretam os ritos de maneiras opostas e conflitos jurídicos se multiplicam.',
        l: ['Enviar juízes itinerantes', { tesouro: -8, exercito: 4 }],
        r: ['Unificar textos em Taixue', { ceu: 12, tesouro: -8 }],
      },
      branchRight: {
        char: 'campones',
        prompt: 'Filhos de lavradores caminham semanas até a capital buscando bolsas na nova escola. Os alojamentos lotaram.',
        l: ['Restringir vagas aos nobres', { tesouro: 8, povo: -8 }],
        r: ['Ampliar dormitórios e bolsas', { povo: 12, ceu: 8, tesouro: -10 }],
      },
      climax: {
        char: 'chanceler',
        prompt: 'Estudantes de Taixue realizam protestos em frente ao palácio denunciando a ganância de magistrados corruptos.',
        l: ['Dispersar a marcha com guardas', { exercito: 8, povo: -10, ceu: -6 }],
        r: ['Ouvir as petições e punir culpados', { povo: 12, ceu: 12, tesouro: -6 }],
      },
      epilogue: {
        char: 'astrologo',
        prompt: 'Os primeiros formados partem para governar cidades longínquas levando a tinta e o rigor da capital.',
        l: ['Exigir relatórios trimestrais', { tesouro: 10, ceu: 4 }],
        r: ['Confiar na virtude dos sábios', { ceu: 12, povo: 6 }],
      },
    },
  },
  // 12. O Levante dos Turbantes Amarelos
  {
    id: 'levante_turbantes',
    title: 'O Levante dos Turbantes Amarelos',
    stages: {
      intro: {
        char: 'astrologo',
        prompt: 'Irmãos curandeiros distribuem água abençoada e pregam sob lenços amarelos que o Céu Azul já cumpriu seu tempo.',
        l: ['Tolerar os ritos das aldeias', { povo: 10, ceu: -12 }, { addFlags: ['seita_ativa'] }],
        r: ['Prender os pregadores agora', { ceu: 10, povo: -10, exercito: -4 }, { addFlags: ['seita_ativa'] }],
      },
      branchLeft: {
        char: 'campones',
        prompt: 'A mensagem espalhou-se por oito províncias famintas. Aldeões já tecem panos amarelos para o dia do solstício.',
        l: ['Distribuir arroz em segredo', { povo: 10, tesouro: -12 }],
        r: ['Cercar os templos rurais', { exercito: 10, povo: -10 }],
      },
      branchRight: {
        char: 'general',
        prompt: 'A prisão dos líderes antecipou a revolta! Camponeses enfurecidos incendiaram armazéns de impostos no leste.',
        l: ['Defender apenas as cidades', { exercito: 6, povo: -6 }],
        r: ['Mobilizar generais provinciais', { exercito: 12, tesouro: -10 }],
      },
      climax: {
        char: 'general',
        prompt: 'A grande batalha decide o vale do Rio Amarelo. Os insurgentes lutam com fervor religioso e foices afiadas.',
        l: ['Oferecer anistia aos que recuam', { povo: 14, exercito: -10, tesouro: -8 }, { removeFlags: ['seita_ativa'] }],
        r: ['Esmagar o núcleo da seita', { exercito: 14, ceu: 8, povo: -14 }, { removeFlags: ['seita_ativa'] }],
      },
      epilogue: {
        char: 'chanceler',
        prompt: 'Os lenços amarelos desapareceram, mas os generais provinciais ganharam poder próprio. Como freá-los?',
        l: ['Chamá-los para banquetes reais', { ceu: 8, tesouro: -8 }],
        r: ['Redistribuir suas guarnições', { exercito: -6, ceu: 10, tesouro: 6 }],
      },
    },
  },
  // 13. O Caminho de Jade de Khotan
  {
    id: 'jade_khotan',
    title: 'O Caminho de Jade de Khotan',
    stages: {
      intro: {
        char: 'mercador',
        prompt: 'Nas margens secas de Khotan, mergulhadores colhem pedras de jade branco. A corte disputa cada bloco esculpido.',
        l: ['Proibir importações caras', { tesouro: 10, ceu: -6 }],
        r: ['Financiar compra imperial', { tesouro: -12, ceu: 12 }],
      },
      branchLeft: {
        char: 'imperatriz',
        prompt: 'Artesãos queixam-se da falta de jade para os pingentes cerimoniais da família real no outono.',
        l: ['Reaproveitar peças antigas', { ceu: 4, tesouro: 6 }],
        r: ['Encomendar lote de jade verde', { tesouro: -8, ceu: 8 }],
      },
      branchRight: {
        char: 'emissario',
        prompt: 'Um rei do oásis propõe trocar dez carroças de jade puro por tecelãs chinesas que ensinem o segredo da seda.',
        l: ['Recusar revelar o ofício', { ceu: 10, tesouro: -4 }],
        r: ['Trocar apenas fios e brocados', { tesouro: 10, ceu: 6 }],
      },
      climax: {
        char: 'mercador',
        prompt: 'A caravana carregada de pedras puras atravessa uma tempestade de areia. Metade dos camelos se extraviou.',
        l: ['Abandonar parte da carga', { tesouro: -6, povo: 6 }],
        r: ['Pagar guias locais para resgate', { tesouro: -10, ceu: 10 }],
      },
      epilogue: {
        char: 'astrologo',
        prompt: 'Com o jade de Khotan, lapidares esculpem um novo selo de cerimônia que brilha como neve sob a lua.',
        l: ['Exibir no templo ancestral', { ceu: 12, povo: 4 }],
        r: ['Guardar na câmara do trono', { exercito: 6, tesouro: 8 }],
      },
    },
  },
  // 14. A Expedição ao Reino de Nanyue
  {
    id: 'nanyue',
    title: 'A Expedição ao Reino de Nanyue',
    stages: {
      intro: {
        char: 'general',
        prompt: 'No sul úmido, o reino de Nanyue controla portos de pérolas e marfim. Um general pede ordem para anexar o litoral.',
        l: ['Manter comércio pacífico', { tesouro: 8, povo: 6, exercito: -4 }],
        r: ['Despachar frota fluvial', { exercito: 12, tesouro: -12 }],
      },
      branchLeft: {
        char: 'emissario',
        prompt: 'Embaixadores de Nanyue trazem tartarugas raras e prometem pagar tributo se respeitarmos sua autonomia.',
        l: ['Aceitar a vassalagem leve', { tesouro: 10, ceu: 6 }],
        r: ['Exigir guarnição imperial', { exercito: 8, povo: -6 }],
      },
      branchRight: {
        char: 'general',
        prompt: 'As febres tropicais debilitam nossos lanceiros nos manguezais. Precisamos de guias locais e barcos leves.',
        l: ['Contratar barqueiros nativos', { tesouro: -10, exercito: 8 }],
        r: ['Recuar para o alto rio', { exercito: -8, povo: 6 }],
      },
      climax: {
        char: 'mercador',
        prompt: 'As muralhas de Panyu caíram sem incêndio. Os mercadores estrangeiros perguntam se os portos continuarão abertos.',
        l: ['Taxar cada junco estrangeiro', { tesouro: 14, povo: -6 }],
        r: ['Manter porto livre por cinco anos', { tesouro: 10, povo: 12 }],
      },
      epilogue: {
        char: 'chanceler',
        prompt: 'O sul tropical agora fornece canela, pérolas e arroz em duas colheitas ao ano.',
        l: ['Construir armazéns reais', { tesouro: 12, povo: 2 }],
        r: ['Abrir escolas de língua comum', { ceu: 10, povo: 8 }],
      },
    },
  },
  // 15. A Reforma Agrária das Colônias Tuntian
  {
    id: 'colonias_tuntian',
    title: 'As Colônias Agrárias Tuntian',
    stages: {
      intro: {
        char: 'chanceler',
        prompt: 'Milhares de hectares perto das guarnições dormem abandonados. Podemos transformá-los em fazendas militares.',
        l: ['Deixar terras aos pastores', { povo: 8, exercito: -6 }],
        r: ['Implantar colônias Tuntian', { exercito: 10, povo: 8, tesouro: -10 }],
      },
      branchLeft: {
        char: 'general',
        prompt: 'Comboios de grãos levam meses para cruzar montanhas até o norte. As tropas passam racionamento severo.',
        l: ['Cortar rações no inverno', { exercito: -10, tesouro: 8 }],
        r: ['Iniciar plantios junto aos fortes', { exercito: 8, tesouro: -8 }],
      },
      branchRight: {
        char: 'campones',
        prompt: 'Soldados-lavradores pedem bois e arados de ferro para que a terra endurecida renda antes das geadas.',
        l: ['Exigir trabalho manual', { povo: -10, tesouro: 8 }],
        r: ['Distribuir bois do tesouro', { povo: 12, tesouro: -10 }],
      },
      climax: {
        char: 'mercador',
        prompt: 'A colheita das fronteiras superou o esperado! Sobram sacas de painço para abastecer três acampamentos.',
        l: ['Vender excedente às cidades', { tesouro: 14, povo: 4 }],
        r: ['Guardar reserva para secas', { povo: 12, exercito: 8 }],
      },
      epilogue: {
        char: 'general',
        prompt: 'O sistema Tuntian reduz os gastos de guerra pela metade. Generais sugerem expandi-lo ao sul.',
        l: ['Manter apenas nas fronteiras', { exercito: 8, tesouro: 6 }],
        r: ['Estender às províncias vazias', { povo: 12, tesouro: 6, exercito: -4 }],
      },
    },
  },
  // 16. O Debate sobre o Sal e o Ferro
  {
    id: 'debate_sal_ferro',
    title: 'O Debate do Sal e Ferro',
    stages: {
      intro: {
        char: 'chanceler',
        prompt: 'Sessenta eruditos confucionistas enfrentam ministros legalistas num grande debate sobre riqueza e virtude no palácio.',
        l: ['Apoiar os ministros pragmáticos', { tesouro: 12, ceu: -8 }],
        r: ['Escutar os sábios confucionistas', { ceu: 12, povo: 8, tesouro: -8 }],
      },
      branchLeft: {
        char: 'mercador',
        prompt: 'Os legalistas defendem que o comércio estatal financia muros e protege o povo das invasões nômades.',
        l: ['Aumentar cotas das oficinas', { tesouro: 12, povo: -8 }],
        r: ['Corrigir excessos dos fiscais', { povo: 8, tesouro: 4 }],
      },
      branchRight: {
        char: 'campones',
        prompt: 'Os eruditos lembram que a ganância do Estado afasta a bondade e sufoca as aldeias com papelada e taxas.',
        l: ['Cortar taxas sobre o vinho', { povo: 10, tesouro: -8 }],
        r: ['Reduzir o gasto da corte', { tesouro: 8, ceu: 10 }],
      },
      climax: {
        char: 'chanceler',
        prompt: 'No último dia do debate, ambos os lados entregam editos opostos à sua mesa. A escolha moldará a próxima década.',
        l: ['Manter equilíbrio rígido fiscal', { tesouro: 12, exercito: 6, povo: -6 }],
        r: ['Relaxar impostos e ritos', { povo: 14, ceu: 8, tesouro: -10 }],
      },
      epilogue: {
        char: 'astrologo',
        prompt: 'As atas do debate foram copiadas em centenas de tábuas para guiar futuros chanceleres.',
        l: ['Destacar a força do império', { exercito: 10, tesouro: 4 }],
        r: ['Destacar a paz do povo', { povo: 10, ceu: 8 }],
      },
    },
  },
  // 17. As Caravanas da Pártia
  {
    id: 'caravanas_partia',
    title: 'As Caravanas da Pártia',
    stages: {
      intro: {
        char: 'mercador',
        prompt: 'Embaixadores da Pártia trazem ovos de avestruz, leões domesticados e tapetes tecidos em ouro até a capital.',
        l: ['Receber com frieza formal', { ceu: 4, tesouro: 6 }],
        r: ['Oferecer grande banquete', { tesouro: -10, ceu: 10, povo: 6 }],
      },
      branchLeft: {
        char: 'emissario',
        prompt: 'Os partos cobram altos pedágios para impedir que nossos mercadores negociem diretamente com o ocidente.',
        l: ['Aceitar intermediários', { tesouro: 6, exercito: -4 }],
        r: ['Buscar rota pelo mar do sul', { tesouro: -10, ceu: 8 }],
      },
      branchRight: {
        char: 'imperatriz',
        prompt: 'Damas da corte encantam-se com perfumes e vidros translúcidos vindos do deserto ocidental.',
        l: ['Proibir luxo excessivo', { ceu: 10, tesouro: 6 }],
        r: ['Permitir o comércio no palácio', { tesouro: 10, povo: 4, ceu: -4 }],
      },
      climax: {
        char: 'mercador',
        prompt: 'Um pacto comercial permite trocar dez mil rolos de seda por cavalos árabes e moedas de prata.',
        l: ['Exigir pagamento só em prata', { tesouro: 14, povo: -4 }],
        r: ['Aceitar prata, joias e mapas', { tesouro: 10, ceu: 10 }],
      },
      epilogue: {
        char: 'emissario',
        prompt: 'Os partos retornam ao oeste levando sinos de bronze e porcelanas raras como presente do Dragão.',
        l: ['Enviar carta de paz eterna', { ceu: 10, povo: 4 }],
        r: ['Cobrar tributo honorário', { exercito: 8, tesouro: 8 }],
      },
    },
  },
  // 18. A Intriga dos Clãs Consortes
  {
    id: 'clas_consortes',
    title: 'A Intriga dos Clãs Consortes',
    stages: {
      intro: {
        char: 'imperatriz',
        prompt: 'Duas linhagens nobres disputam o título de herdeiro imperial e presenteiam eunucos com cofres de seda.',
        l: ['Afastar ambos os partidos', { ceu: 10, exercito: -4, povo: 6 }],
        r: ['Ouvir as propostas dos clãs', { tesouro: 10, ceu: -8 }],
      },
      branchLeft: {
        char: 'eunuco',
        prompt: 'Rejeitados, os parentes das consortes sussurram nos salões que o trono ignora antigas promessas de sangue.',
        l: ['Transferir nobres às províncias', { exercito: 8, ceu: 6 }],
        r: ['Vigiar cartas secretamente', { tesouro: -6, ceu: -4 }, { addFlags: ['eunucos_fortes'] }],
      },
      branchRight: {
        char: 'chanceler',
        prompt: 'Um documento suspeito acusa o irmão da favorita de desviar impostos de uma província inteira.',
        l: ['Arquivar por paz doméstica', { tesouro: 8, ceu: -10 }],
        r: ['Investigar em tribunal aberto', { ceu: 12, povo: 8, tesouro: -6 }],
      },
      climax: {
        char: 'imperatriz',
        prompt: 'Chegou a hora de anunciar o herdeiro diante da corte silenciosa. Uma escolha prudente impedirá guerras futuras.',
        l: ['Honrar o primogênito legítimo', { ceu: 12, exercito: 6 }],
        r: ['Escolher o mais sábio e firme', { povo: 10, ceu: 8, exercito: -4 }],
      },
      epilogue: {
        char: 'chanceler',
        prompt: 'Os sinos do palácio celebram a sucessão definida. Os clãs rivais baixam os olhos diante do selo de jade.',
        l: ['Reduzir guardas particulares', { exercito: 10, ceu: 4 }],
        r: ['Unir os clãs em casamento', { povo: 8, tesouro: 8 }],
      },
    },
  },
  // 19. O Canal de Zhengguo
  {
    id: 'canal_zhengguo',
    title: 'O Canal de Zhengguo',
    stages: {
      intro: {
        char: 'campones',
        prompt: 'Engenheiros propõem desviar as águas barrentas para irrigar a planície seca. Milhares de hectares podem florescer.',
        l: ['Adiar obra pela falta de prata', { tesouro: 10, povo: -8 }],
        r: ['Iniciar escavação do canal', { tesouro: -14, povo: 10, ceu: 6 }],
      },
      branchLeft: {
        char: 'astrologo',
        prompt: 'A estiagem aperta e rachaduras cobrem as lavouras. Os camponeses imploram por água antes da semeadura.',
        l: ['Realizar preces ao rio', { ceu: 8, povo: -8 }],
        r: ['Abrir frente emergencial', { tesouro: -12, povo: 10 }],
      },
      branchRight: {
        char: 'general',
        prompt: 'Escavadores encontram pedras duras sob a encosta. O general sugere empregar recrutas para acelerar o trabalho.',
        l: ['Manter ritmo com operários', { povo: 6, tesouro: -8 }],
        r: ['Enviar soldados às pás', { exercito: -6, tesouro: -6, povo: 10 }],
      },
      climax: {
        char: 'campones',
        prompt: 'As comportas de madeira abrem-se pela primeira vez e a água fértil corre pelos sulcos de trigo recém-abertos!',
        l: ['Cobrar pequena taxa pela água', { tesouro: 14, povo: -4 }],
        r: ['Água livre nos primeiros anos', { povo: 16, tesouro: -6 }],
      },
      epilogue: {
        char: 'chanceler',
        prompt: 'A região seca tornou-se o celeiro dourado do império. Que monumento marcará o feito?',
        l: ['Estela aos engenheiros', { ceu: 10, povo: 6 }],
        r: ['Novos diques de reforço', { povo: 10, tesouro: -6 }, { addFlags: ['diques_reforcados'] }],
      },
    },
  },
  // 20. Os Escribas de Chang'an
  {
    id: 'escribas_changan',
    title: 'Os Escribas de Chang\'an',
    stages: {
      intro: {
        char: 'chanceler',
        prompt: 'Os escribas pedem padronizar a caligrafia clerical nos editos para que nenhum magistrado alegue não entender a lei.',
        l: ['Permitir estilos regionais', { povo: 6, ceu: -6 }],
        r: ['Padronizar editos imperiais', { ceu: 10, tesouro: -8, exercito: 4 }],
      },
      branchLeft: {
        char: 'eunuco',
        prompt: 'Um erro de leitura atrasou impostos em duas cidades inteiras. O chanceler pede mais rigor nos documentos.',
        l: ['Multar o escriba culpado', { tesouro: 8, povo: -4 }],
        r: ['Criar manual oficial de selos', { ceu: 10, tesouro: -6 }],
      },
      branchRight: {
        char: 'astrologo',
        prompt: 'Mestres pincelam os novos modelos em pedra negra para que qualquer aprendiz copie as letras sem erro.',
        l: ['Guardar pedras no arquivo', { ceu: 8, tesouro: 4 }],
        r: ['Erguer no pátio da academia', { ceu: 12, povo: 8, tesouro: -6 }],
      },
      climax: {
        char: 'chanceler',
        prompt: 'As ordens chegam agora às fronteiras com clareza absoluta, reduzindo mal-entendidos e atrasos judiciais.',
        l: ['Demitir fiscais supérfluos', { tesouro: 12, povo: 6 }],
        r: ['Promover os melhores calígrafos', { ceu: 12, tesouro: -6 }],
      },
      epilogue: {
        char: 'mercador',
        prompt: 'Até contratos de caravanas passam a seguir o traço oficial de Chang\'an, fortalecendo a confiança no comércio.',
        l: ['Selo fiscal em todo contrato', { tesouro: 12, povo: -4 }],
        r: ['Incentivar registros abertos', { povo: 10, ceu: 6 }],
      },
    },
  },
  // 21. O Cometa da Era Yuanding
  {
    id: 'cometa_yuanding',
    title: 'O Cometa da Era Yuanding',
    stages: {
      intro: {
        char: 'astrologo',
        prompt: 'Um cometa de cauda branca cruzou o norte por sete noites. Os monges temem que anuncie mudanças no Mandato.',
        l: ['Tratar como fenômeno natural', { ceu: -10, tesouro: 8 }],
        r: ['Convocar vigília dos astrólogos', { ceu: 12, tesouro: -8 }],
      },
      branchLeft: {
        char: 'campones',
        prompt: 'Boatos sobre o astro agitam mercados e tavernas; famílias estocam farinha aguardando o fim da estação.',
        l: ['Proibir boatos nas praças', { exercito: 8, povo: -8 }],
        r: ['Publicar explicação serena', { povo: 10, ceu: 6 }],
      },
      branchRight: {
        char: 'astrologo',
        prompt: 'Os sábios propõem alterar o nome da era e oferecer sacrifícios no Monte Sagrado para renovar a boa fortuna.',
        l: ['Apenas ritos na capital', { ceu: 8, tesouro: -4 }],
        r: ['Peregrinação solene ao monte', { ceu: 14, tesouro: -12, povo: 6 }],
      },
      climax: {
        char: 'imperatriz',
        prompt: 'Uma chuva suave caiu ao fim do ciclo lunar e o cometa desapareceu no horizonte. O povo aguarda sua palavra.',
        l: ['Conceder indulto aos presos', { povo: 12, ceu: 10, exercito: -6 }],
        r: ['Celebrar com cortejo dourado', { ceu: 12, tesouro: -8 }],
      },
      epilogue: {
        char: 'astrologo',
        prompt: 'Os registros da estrela foram gravados em seda. Agora todos veem o sinal como bênção de clareza.',
        l: ['Estudar órbitas com rigor', { ceu: 10, tesouro: -4 }],
        r: ['Encerrar o assunto em paz', { povo: 8, tesouro: 6 }],
      },
    },
  },
  // 22. A Praga das Margens do Huai
  {
    id: 'praga_huai',
    title: 'A Praga das Margens do Huai',
    stages: {
      intro: {
        char: 'campones',
        prompt: 'Uma febre de verão abate aldeias ao longo do rio Huai. Curandeiros pedem ervas caras e isolamento das barcas.',
        l: ['Manter comércio fluvial ativo', { tesouro: 10, povo: -12 }],
        r: ['Isolar portos e enviar médicos', { povo: 12, tesouro: -12 }],
      },
      branchLeft: {
        char: 'mercador',
        prompt: 'Barcos infectados trouxeram a doença mais perto da capital. Agora o pânico esvazia feiras e oficinas.',
        l: ['Fechar os portões ao cair da noite', { exercito: 6, povo: -8 }],
        r: ['Pagar remédios com urgência', { povo: 12, tesouro: -12 }],
      },
      branchRight: {
        char: 'astrologo',
        prompt: 'Os médicos fervem decocções de absinto e ervas amargas enquanto sacerdotes queimam incenso purificador.',
        l: ['Confiar somente nos incensos', { ceu: 10, povo: -8 }],
        r: ['Unir ritos e quarentena real', { povo: 12, ceu: 8, tesouro: -8 }],
      },
      climax: {
        char: 'campones',
        prompt: 'Com a chegada do vento frio de outono, os casos caem rapidamente. Famílias sobreviventes precisam recomeçar.',
        l: ['Isentar impostos das aldeias', { povo: 14, tesouro: -10 }],
        r: ['Fornecer sementes e ferramentas', { povo: 12, tesouro: -8, ceu: 4 }],
      },
      epilogue: {
        char: 'chanceler',
        prompt: 'As lições do rio Huai foram compiladas num decreto de saúde pública para futuras cheias.',
        l: ['Criar estoque de ervas', { tesouro: -6, povo: 10 }],
        r: ['Apenas arquivar as receitas', { tesouro: 8, ceu: 4 }],
      },
    },
  },
  // 23. O Tesouro das Tumbas de Mawangdui
  {
    id: 'mawangdui',
    title: 'As Relíquias de Mawangdui',
    stages: {
      intro: {
        char: 'eunuco',
        prompt: 'Em uma antiga tumba nobre ao sul, operários acharam túnicas de seda levíssima e mapas pintados em laca vermelha.',
        l: ['Selar novamente em respeito', { ceu: 12, tesouro: -4 }],
        r: ['Trazer as relíquias ao palácio', { tesouro: 12, ceu: -6 }],
      },
      branchLeft: {
        char: 'astrologo',
        prompt: 'Os escribas pedem ao menos copiar os antigos mapas celestes antes de fechar a câmara para sempre.',
        l: ['Proibir qualquer entrada', { ceu: 10, povo: 4 }],
        r: ['Copiar só os mapas em seda', { ceu: 8, tesouro: -4 }],
      },
      branchRight: {
        char: 'imperatriz',
        prompt: 'As peças de laca maravilham a corte, mas antigos sacerdotes temem que perturbar ancestrais traga má sorte.',
        l: ['Devolver objetos rituais', { ceu: 10, tesouro: -4 }],
        r: ['Expor em galeria real', { ceu: 6, tesouro: 10 }],
      },
      climax: {
        char: 'chanceler',
        prompt: 'Entre os rolos há receitas médicas antigas e cartas estelares mais precisas que os tratados da biblioteca.',
        l: ['Guardar no arquivo secreto', { ceu: 6, exercito: 6 }],
        r: ['Distribuir aos mestres médicos', { povo: 12, ceu: 8 }],
      },
      epilogue: {
        char: 'astrologo',
        prompt: 'As relíquias inspiram uma nova geração de artesãos de laca e seda em todo o império.',
        l: ['Incentivar oficinas de arte', { tesouro: 10, povo: 6 }],
        r: ['Honrar a memória ancestral', { ceu: 12, povo: 4 }],
      },
    },
  },
  // 24. Os Emissários de Daqin (Roma)
  {
    id: 'emissarios_daqin',
    title: 'Os Emissários de Daqin',
    stages: {
      intro: {
        char: 'emissario',
        prompt: 'Navegantes que alegam vir do longínquo Império de Daqin desembarcam trazendo marfim, chifre de rinoceronte e vidro.',
        l: ['Receber como simples mercadores', { tesouro: 8, ceu: -4 }],
        r: ['Conceder audiência imperial', { ceu: 12, tesouro: -6, povo: 6 }],
      },
      branchLeft: {
        char: 'mercador',
        prompt: 'Os forasteiros pedem permissão para comprar seda crua diretamente sem passar pelos intermediários da estepe.',
        l: ['Recusar para evitar rivais', { ceu: 6, tesouro: -4 }],
        r: ['Vender excedente por prata', { tesouro: 14, povo: 6 }],
      },
      branchRight: {
        char: 'chanceler',
        prompt: 'Perguntam sobre nossas leis, pontes e correios. Admira-os a ordem de tantos povos sob um único selo.',
        l: ['Manter segredos de estado', { exercito: 8, ceu: 4 }],
        r: ['Presentear mapas das províncias', { ceu: 10, tesouro: 6 }],
      },
      climax: {
        char: 'astrologo',
        prompt: 'A troca revela que existe outro grande império além do deserto, igualmente fascinado pela paz e pelas estrelas.',
        l: ['Retribuir com sedas bordadas', { ceu: 10, tesouro: -6 }],
        r: ['Enviar emissário de retorno', { tesouro: -10, ceu: 12, povo: 6 }],
      },
      epilogue: {
        char: 'mercador',
        prompt: 'Os barcos partem com as velas cheias prometendo regressar quando a próxima monção soprar do sul.',
        l: ['Preparar entreposto marítimo', { tesouro: 12, povo: 6 }],
        r: ['Anotar nas crônicas do mar', { ceu: 10, povo: 4 }],
      },
    },
  },
  // 25. A Revolta das Sobrancelhas Vermelhas
  {
    id: 'sobrancelhas_vermelhas',
    title: 'As Sobrancelhas Vermelhas',
    stages: {
      intro: {
        char: 'campones',
        prompt: 'Famintos após as enchentes do Rio Amarelo, bandos camponeses pintam as sobrancelhas de vermelho para se reconhecerem na luta.',
        l: ['Enviar tropas rapidamente', { exercito: 10, povo: -12 }],
        r: ['Prometer alívio e terras', { povo: 12, tesouro: -12 }],
      },
      branchLeft: {
        char: 'general',
        prompt: 'A repressão apressada só uniu aldeias desesperadas sob um único clamor: pão ou espada.',
        l: ['Cercar as estradas do norte', { exercito: 8, povo: -8 }],
        r: ['Recuar e abrir negociação', { povo: 10, exercito: -6 }],
      },
      branchRight: {
        char: 'chanceler',
        prompt: 'As promessas acalmam metade dos bandos, mas chefes rebeldes ainda saqueiam armazéns de províncias vizinhas.',
        l: ['Recompensa pela captura', { tesouro: -8, exercito: 8 }],
        r: ['Anistia a quem depuser armas', { povo: 12, ceu: 6 }],
      },
      climax: {
        char: 'general',
        prompt: 'Em uma planície enevoada, o exército imperial enfrenta os últimos contingentes vermelhos sob forte chuva.',
        l: ['Ataque veloz de cavalaria', { exercito: 12, povo: -10 }],
        r: ['Render pela fome e clemência', { povo: 12, tesouro: -8, ceu: 8 }],
      },
      epilogue: {
        char: 'campones',
        prompt: 'A paz volta às lavouras devastadas. Os aldeões plantam novamente enquanto reconstruímos as margens.',
        l: ['Isentar tributos por dois anos', { povo: 14, tesouro: -8 }],
        r: ['Cobrar tributo leve de madeira', { tesouro: 10, povo: 4 }],
      },
    },
  },
  // 26. A Restauração de Luoyang
  {
    id: 'restauracao_luoyang',
    title: 'A Restauração de Luoyang',
    stages: {
      intro: {
        char: 'chanceler',
        prompt: 'A velha capital está ferida pelas guerras. Transferir o trono para Luoyang, no leste, renovaria o vigor da dinastia.',
        l: ['Reconstruir a antiga Chang\'an', { ceu: 10, tesouro: -12 }],
        r: ['Mudar a corte para Luoyang', { tesouro: -10, povo: 10, exercito: 6 }],
      },
      branchLeft: {
        char: 'campones',
        prompt: 'Obras no oeste exigem madeira das montanhas e milhares de carroças. A população sente o peso da reconstrução.',
        l: ['Acelerar o ritmo das obras', { ceu: 8, povo: -10 }],
        r: ['Reconstruir apenas o essencial', { povo: 8, tesouro: 6 }],
      },
      branchRight: {
        char: 'mercador',
        prompt: 'Luoyang floresce junto aos rios comerciais do leste; guildas celebram a aproximação da corte.',
        l: ['Cobrar impostos dos novos lotes', { tesouro: 12, povo: -4 }],
        r: ['Conceder terrenos a artesãos', { povo: 12, tesouro: -6 }],
      },
      climax: {
        char: 'astrologo',
        prompt: 'A primeira cerimônia do solstício na nova praça reúne milhares de lanternas. Todos aguardam sinais de prosperidade.',
        l: ['Proclamar perdão geral', { povo: 12, ceu: 10 }],
        r: ['Exibir o esplendor militar', { exercito: 12, ceu: 6 }],
      },
      epilogue: {
        char: 'chanceler',
        prompt: 'Com a corte renovada, os registros declaram a abertura de uma segunda era dourada Han.',
        l: ['Reabrir escolas nas províncias', { ceu: 10, povo: 6 }],
        r: ['Fortalecer os arsenais do norte', { exercito: 12, tesouro: -4 }],
      },
    },
  },
  // 27. O Tratado de Medicina de Zhang Zhongjing
  {
    id: 'zhang_zhongjing',
    title: 'A Medicina de Zhang Zhongjing',
    stages: {
      intro: {
        char: 'astrologo',
        prompt: 'O médico Zhang Zhongjing compila anos de experiência contra febres de inverno num tratado de ervas e diagnósticos.',
        l: ['Tratar como assunto privado', { tesouro: 6, povo: -6 }],
        r: ['Patrocinar cópias oficiais', { povo: 12, tesouro: -10, ceu: 8 }],
      },
      branchLeft: {
        char: 'campones',
        prompt: 'Uma onda de frio atinge as aldeias do norte. Sem fórmulas claras, boticários vendem poções ineficazes.',
        l: ['Punir charlatães nas feiras', { exercito: 6, povo: 4 }],
        r: ['Chamar Zhang Zhongjing à corte', { povo: 10, tesouro: -6 }],
      },
      branchRight: {
        char: 'mercador',
        prompt: 'As fórmulas exigem gengibre, canela e raízes raras. Mercadores oferecem colher os estoques das montanhas.',
        l: ['Tabelar preços das ervas', { povo: 10, tesouro: -4 }],
        r: ['Incentivar cultivo em hortas', { tesouro: 8, povo: 8 }],
      },
      climax: {
        char: 'campones',
        prompt: 'As receitas simples salvam incontáveis crianças durante a geada. Mães trazem incenso aos portões do palácio.',
        l: ['Nomear médico-chefe do reino', { ceu: 12, tesouro: -6 }],
        r: ['Criar postos de chá medicinal', { povo: 14, tesouro: -8 }],
      },
      epilogue: {
        char: 'chanceler',
        prompt: 'O livro das febres frias torna-se guia permanente para os médicos das prefeituras imperiais.',
        l: ['Exigir exames aos boticários', { ceu: 10, povo: 6 }],
        r: ['Manter prática livre e sábia', { povo: 10, tesouro: 4 }],
      },
    },
  },
  // 28. Os Dez Atendentes Eunucos
  {
    id: 'dez_eunucos',
    title: 'Os Dez Atendentes Eunucos',
    stages: {
      intro: {
        char: 'eunuco',
        prompt: 'Um círculo de dez atendentes próximos oferece assumir a triagem das petições para poupar o cansaço de Vossa Majestade.',
        l: ['Recusar delegar as audiências', { ceu: 10, povo: 6, tesouro: -4 }],
        r: ['Confiar a triagem aos eunucos', { tesouro: 10, ceu: -10 }, { addFlags: ['eunucos_fortes'] }],
      },
      branchLeft: {
        char: 'chanceler',
        prompt: 'Agradecido, o chanceler alerta que os dez tentaram subornar os porteiros para interceptar cartas das fronteiras.',
        l: ['Advertir com severidade', { ceu: 8, exercito: 4 }],
        r: ['Destituir os envolvidos', { ceu: 12, exercito: 6, tesouro: -6 }],
      },
      branchRight: {
        char: 'eunuco',
        prompt: 'Sob pretexto de manter a paz, os dez passaram a cobrar ouro de cada governador que pede audiência.',
        l: ['Tolerar pelo ouro que trazem', { tesouro: 14, povo: -10, ceu: -8 }],
        r: ['Auditar suas contas em segredo', { ceu: 10, tesouro: -4 }],
      },
      climax: {
        char: 'general',
        prompt: 'Os ministros e generais reúnem-se em armas às portas do pátio exigindo a expulsão imediata do grupo.',
        l: ['Proteger os atendentes fiéis', { exercito: -12, tesouro: 8, ceu: -10 }],
        r: ['Entregar os corruptos à justiça', { exercito: 12, ceu: 12, povo: 6 }, { removeFlags: ['eunucos_fortes'] }],
      },
      epilogue: {
        char: 'chanceler',
        prompt: 'Restaura-se a harmonia entre o salão externo e a corte interior. Um novo edito define os limites de acesso.',
        l: ['Separar finanças da casa real', { ceu: 10, tesouro: 6 }],
        r: ['Rever cargos anualmente', { povo: 8, ceu: 8 }],
      },
    },
  },
  // 29. A Guarda dos Portões de Jade
  {
    id: 'portoes_jade',
    title: 'A Guarda dos Portões de Jade',
    stages: {
      intro: {
        char: 'general',
        prompt: 'No limite do deserto, o Passo de Jade vigia todas as caravanas. Os oficiais pedem mais arqueiros e reservas de água.',
        l: ['Manter a guarnição reduzida', { tesouro: 10, exercito: -8 }],
        r: ['Reforçar o Passo de Jade', { exercito: 12, tesouro: -10 }],
      },
      branchLeft: {
        char: 'mercador',
        prompt: 'Salteadores rápidos atacaram uma fila de camelos ao poente, roubando seda antes que a torre soasse o gongo.',
        l: ['Compensar perdas em prata', { tesouro: -8, povo: 6 }],
        r: ['Enviar patrulha de reforço', { exercito: 10, tesouro: -6 }],
      },
      branchRight: {
        char: 'general',
        prompt: 'Com mais guardas, os sinais de fumaça ligam o posto mais distante à capital em menos de uma jornada.',
        l: ['Exigir rondas noturnas rígidas', { exercito: 10, povo: -4 }],
        r: ['Abrir pousada aos viajantes', { povo: 10, tesouro: 8 }],
      },
      climax: {
        char: 'emissario',
        prompt: 'Um príncipe ocidental chega ao portão pedindo abrigo durante uma guerra civil em suas terras natais.',
        l: ['Negar passagem ao estrangeiro', { exercito: 8, ceu: -6 }],
        r: ['Acolher sob palavra imperial', { ceu: 12, tesouro: -6, povo: 4 }],
      },
      epilogue: {
        char: 'astrologo',
        prompt: 'O Passo de Jade ergue-se firme como símbolo da fronteira serena sob o céu imenso.',
        l: ['Erguer lanterna permanente', { ceu: 10, tesouro: -4 }],
        r: ['Taxar caravanas estrangeiras', { tesouro: 12, exercito: 4 }],
      },
    },
  },
  // 30. A Seca da Planície Central
  {
    id: 'seca_central',
    title: 'A Seca da Planície Central',
    stages: {
      intro: {
        char: 'campones',
        prompt: 'Há quatro luas não cai chuva nas colinas de Henan. O trigo amarela cedo e os poços secam um a um.',
        l: ['Confiar nas reservas locais', { tesouro: 10, povo: -12 }, { addFlags: ['fome_ativa'] }],
        r: ['Abrir celeiros e cavar poços', { povo: 14, tesouro: -14 }],
      },
      branchLeft: {
        char: 'astrologo',
        prompt: 'Procissões de aldeões marcham descalças pedindo chuva ao Dragão Celeste. A fome cresce nas estradas.',
        l: ['Ordenar jejum na corte', { ceu: 10, povo: 4 }],
        r: ['Transportar grãos do sul', { povo: 12, tesouro: -12 }, { removeFlags: ['fome_ativa'] }],
      },
      branchRight: {
        char: 'chanceler',
        prompt: 'A água dos poços profundos salva as aldeias mais atingidas, mas o custo pesa nos pagamentos da primavera.',
        l: ['Adiar obras de palácio', { tesouro: 10, ceu: -4 }],
        r: ['Pedir ajuda aos mercadores', { tesouro: 8, povo: 6 }],
      },
      climax: {
        char: 'campones',
        prompt: 'Nuvens escuras enfim cobrem o vale e a primeira chuva forte lava o pó das telhas. Hora de replantar.',
        l: ['Emprestar sementes com juro baixo', { tesouro: 10, povo: 6 }],
        r: ['Distribuir sementes grátis', { povo: 14, tesouro: -8, ceu: 6 }],
      },
      epilogue: {
        char: 'chanceler',
        prompt: 'Os escribas registram a seca vencida e propõem manter dois anos de trigo guardado em cada condado.',
        l: ['Instituir celeiros perenes', { povo: 10, tesouro: -6 }],
        r: ['Usar excedentes no comércio', { tesouro: 12, povo: 2 }],
      },
    },
  },
  // 31. O Banquete de Ban Chao no Oeste
  {
    id: 'ban_chao',
    title: 'O Banquete de Ban Chao',
    stages: {
      intro: {
        char: 'emissario',
        prompt: 'Com apenas trinta e seis homens, o diplomata Ban Chao propõe assegurar cinquenta cidades do oeste pela audácia e diplomacia.',
        l: ['Ordenar que aguarde exército', { exercito: 6, tesouro: -4 }],
        r: ['Confiar-lhe selo e carta branca', { ceu: 10, exercito: 8, tesouro: -6 }],
      },
      branchLeft: {
        char: 'general',
        prompt: 'O atraso permitiu que emissários rivais persuadissem reis dos oásis a fechar suas portas às nossas sedas.',
        l: ['Retomar contato com presentes', { tesouro: -10, ceu: 6 }],
        r: ['Autorizar Ban Chao a agir', { exercito: 10, tesouro: -6 }],
      },
      branchRight: {
        char: 'emissario',
        prompt: 'Num ousado banquete noturno, Ban Chao desarmou enviados inimigos e garantiu o juramento de três reinos vizinhos.',
        l: ['Pedir moderação diplomática', { ceu: 8, povo: 6 }],
        r: ['Aprovar a ousadia com títulos', { exercito: 12, ceu: 8 }],
      },
      climax: {
        char: 'mercador',
        prompt: 'Os caminhos de Shanshan e Kashgar voltam a ver sinos de camelo em paz. A seda flui sem interrupção.',
        l: ['Tributar os oásis protegidos', { tesouro: 14, povo: -4 }],
        r: ['Manter aliança de honra mútua', { ceu: 10, povo: 10, tesouro: 6 }],
      },
      epilogue: {
        char: 'imperatriz',
        prompt: 'Após três décadas no deserto, o velho Ban Chao pede apenas morrer dentro do Portão de Jade em sua terra natal.',
        l: ['Conceder retorno com honra', { ceu: 12, povo: 8 }],
        r: ['Pedir que instrua seu sucessor', { exercito: 10, ceu: 6 }],
      },
    },
  },
  // 32. Os Senhores da Guerra do Crepúsculo
  {
    id: 'senhores_crepusculo',
    title: 'Os Senhores do Crepúsculo',
    stages: {
      intro: {
        char: 'general',
        prompt: 'Governadores regionais reúnem exércitos particulares alegando proteger o trono de rebeliões. Quem manda nas províncias?',
        l: ['Tolerar para manter a paz', { exercito: 10, ceu: -10 }],
        r: ['Reclamar o comando das tropas', { ceu: 12, exercito: -8 }],
      },
      branchLeft: {
        char: 'chanceler',
        prompt: 'Dois senhores da guerra dividiram entre si os impostos das barcas do Yangtzé e ignoram seus últimos editos.',
        l: ['Conceder títulos honoríficos', { ceu: -6, tesouro: 6 }],
        r: ['Jogar um rival contra o outro', { exercito: 8, ceu: -8 }],
      },
      branchRight: {
        char: 'general',
        prompt: 'Oficiais leais respondem ao chamado da capital, mas os cofres tremem para pagar tantas guarnições reunidas.',
        l: ['Licenciar metade após o verão', { tesouro: 10, exercito: -8 }],
        r: ['Manter alerta contra traições', { exercito: 12, tesouro: -10 }],
      },
      climax: {
        char: 'chanceler',
        prompt: 'Sob chuva de outono, os comandantes reúnem-se em sua sala para jurar fidelidade diante do altar ancestral.',
        l: ['Selar o pacto com terras', { exercito: 10, tesouro: -10, povo: 6 }],
        r: ['Selar pela autoridade do Céu', { ceu: 14, exercito: 6, povo: -6 }],
      },
      epilogue: {
        char: 'astrologo',
        prompt: 'As lanternas de pedra acendem-se em silêncio. O equilíbrio do império ainda repousa sobre a força do seu selo.',
        l: ['Preparar o próximo ciclo', { ceu: 10, povo: 6 }],
        r: ['Consolidar a guarda da capital', { exercito: 10, tesouro: 4 }],
      },
    },
  },
  // 33. O Selo de Ouro do Rei de Wa (Japão)
  {
    id: 'selo_wa_japao',
    title: 'O Selo de Ouro do Rei de Wa',
    weight: 1.4,
    stages: {
      intro: {
        char: 'emissario',
        prompt: 'Embaixadores do longínquo reino de Wa, no arquipélago japonês, chegam após longa travessia pedindo reconhecimento do trono Han.',
        l: ['Recebê-los com cautela', { ceu: 4, tesouro: -4, exercito: 4 }],
        r: ['Acolhê-los com honras reais', { ceu: 10, tesouro: -8, povo: 6 }],
      },
      branchLeft: {
        char: 'chanceler',
        prompt: 'Os enviados de Wa entregam pérolas e tecidos finos, insistindo que a bênção imperial apaziguaria rivalidades entre suas ilhas.',
        l: ['Dar apenas um edito escrito', { ceu: 6, tesouro: 4 }],
        r: ['Convidar seus escribas à corte', { ceu: 10, tesouro: -6, povo: 4 }],
      },
      branchRight: {
        char: 'eunuco',
        prompt: 'Ourives da corte fundiram um selo maciço de ouro com a inscrição “Rei de Wa, vassalo de Han”. O presente é raro e custoso.',
        l: ['Substituir por bronze dourado', { tesouro: 8, ceu: -6 }],
        r: ['Outorgar o selo de ouro puro', { ceu: 14, tesouro: -10, povo: 4 }],
      },
      climax: {
        char: 'mercador',
        prompt: 'Marinheiros que acompanharam os japoneses propõem abrir uma rota regular de seda, espelhos de bronze e pérolas pelo Mar Amarelo.',
        l: ['Limitar à navegação oficial', { tesouro: 8, exercito: 6, povo: -4 }],
        r: ['Autorizar barcos mercantes', { tesouro: 14, povo: 8, ceu: 4 }],
      },
      epilogue: {
        char: 'astrologo',
        prompt: 'Nos anais imperiais fica gravada a primeira embaixada do Japão, prova de que a virtude Han alcança as ilhas do sol nascente.',
        l: ['Celebrar no templo ancestral', { ceu: 12, povo: 6 }],
        r: ['Mapear as ilhas orientais', { exercito: 8, tesouro: 6 }],
      },
    },
  },
  // 34. As Comendas da Coreia
  {
    id: 'comendas_coreia',
    title: 'As Comendas da Coreia',
    weight: 1.4,
    stages: {
      intro: {
        char: 'general',
        prompt: 'A comenda de Lelang, na península coreana, enfrenta ataques do jovem reino de Goguryeo, que expande suas muralhas nas montanhas.',
        l: ['Reforçar as guarnições Han', { exercito: 10, tesouro: -10, povo: -4 }],
        r: ['Enviar diplomata a Goguryeo', { ceu: 8, tesouro: -6, exercito: -4 }],
      },
      branchLeft: {
        char: 'general',
        prompt: 'Os guerreiros de Goguryeo dominam os desfiladeiros frios do norte e ameaçam cortar o fornecimento de grãos de Lelang.',
        l: ['Enviar frota pelo litoral', { exercito: 10, tesouro: -12, povo: 4 }],
        r: ['Defender apenas a cidadela', { exercito: 6, tesouro: -4, ceu: -4 }],
      },
      branchRight: {
        char: 'emissario',
        prompt: 'Nobres coreanos admiram a escrita e os livros Han, mas desejam tributos menores e maior autonomia sobre as aldeias costeiras.',
        l: ['Manter impostos integrais', { tesouro: 10, povo: -6, exercito: 4 }],
        r: ['Reduzir o tributo por aliança', { povo: 10, ceu: 8, tesouro: -6 }],
      },
      climax: {
        char: 'chanceler',
        prompt: 'As comendas servem de ponte vital entre China, Coreia e Japão. É preciso decidir o futuro da administração na península.',
        l: ['Torná-la fortaleza militar', { exercito: 12, tesouro: -8, ceu: 4 }],
        r: ['Fazer dela porto de cultura', { tesouro: 12, povo: 8, ceu: 8 }],
      },
      epilogue: {
        char: 'mercador',
        prompt: 'Espelhos de bronze, laca e sedas Han seguem da Coreia para todo o leste, retornando com peles e pérolas raras.',
        l: ['Arrecadar tarifas no porto', { tesouro: 12, povo: -4 }],
        r: ['Manter a rota em paz', { povo: 10, ceu: 8 }],
      },
    },
  },
  // 35. As Irmãs Trưng de Jiaozhi (Vietnã)
  {
    id: 'irmas_trung',
    title: 'As Irmãs Trưng de Jiaozhi',
    weight: 1.4,
    stages: {
      intro: {
        char: 'emissario',
        prompt: 'Em Jiaozhi, no norte do Vietnã, as irmãs Trưng lideram dezenas de cidades em revolta contra os impostos abusivos dos prefeitos Han.',
        l: ['Despachar o general Ma Yuan', { exercito: 10, tesouro: -12, povo: -8 }],
        r: ['Investigar os abusos locais', { povo: 10, ceu: 6, tesouro: -6 }],
      },
      branchLeft: {
        char: 'general',
        prompt: 'As colunas han marcham sob chuvas contínuas e terreno alagado; tropas locais conhecem cada dique e curva do Rio Vermelho.',
        l: ['Impor cerco às cidadelas', { exercito: 8, tesouro: -10, povo: -8 }],
        r: ['Prometer perdão aos desertores', { povo: 8, exercito: 6, ceu: 4 }],
      },
      branchRight: {
        char: 'chanceler',
        prompt: 'As lideranças vietnamitas exigem a punição do prefeito corrupto e o direito de preservar os costumes matrilineares das aldeias.',
        l: ['Recusar concessões ao sul', { ceu: 8, exercito: 6, povo: -8 }],
        r: ['Punir o prefeito e negociar', { povo: 12, ceu: 8, tesouro: -6 }],
      },
      climax: {
        char: 'imperatriz',
        prompt: 'A crise de Jiaozhi ensina à corte que conquistar pela força sem justiça custa sangue e transforma tributários em inimigos.',
        l: ['Assentar colonos e fortalezas', { exercito: 12, tesouro: -8, povo: -4 }],
        r: ['Construir escolas e respeitar ritos', { povo: 12, ceu: 10, tesouro: -8 }],
      },
      epilogue: {
        char: 'campones',
        prompt: 'O Rio Vermelho volta a refletir as velas de comércio, embora os tambores de bronze das aldeias nunca mais sejam esquecidos.',
        l: ['Reforçar os celeiros do sul', { povo: 10, tesouro: 6 }],
        r: ['Vigiar os portos meridionais', { exercito: 10, tesouro: 4 }],
      },
    },
  },
  // 36. Os Guardiões do Planalto Qiang
  {
    id: 'planalto_qiang',
    title: 'Os Guardiões do Planalto Qiang',
    weight: 1.35,
    stages: {
      intro: {
        char: 'emissario',
        prompt: 'Tribos Qiang das montanhas tibetanas cercam o corredor de Hexi, disputando os pastos e o controle da entrada para a Rota da Seda.',
        l: ['Enviar cavalaria pesada', { exercito: 10, tesouro: -10, povo: -4 }],
        r: ['Oferecer chá e sal em acordo', { tesouro: -8, povo: 8, ceu: 6 }],
      },
      branchLeft: {
        char: 'general',
        prompt: 'Nos vales altos de Gansu, emboscadas partem de cada penhasco e os cavalos das planícies sofrem com o ar rarefeito.',
        l: ['Comprar montarias das tribos', { tesouro: -10, exercito: 10 }],
        r: ['Recuar para os fortes do vale', { exercito: 6, povo: 4, ceu: -4 }],
      },
      branchRight: {
        char: 'mercador',
        prompt: 'Os chefes do planalto descobrem o sabor do chá prensado Han e aceitam escoltar nossas caravanas em troca de carregamentos.',
        l: ['Estabelecer monopólio real', { tesouro: 12, povo: -4 }],
        r: ['Abrir feiras nas encostas', { tesouro: 10, povo: 8, ceu: 6 }],
      },
      climax: {
        char: 'chanceler',
        prompt: 'Um acordo estável no planalto garante tanto a proteção das caravanas quanto a paz nas comendas ocidentais.',
        l: ['Erguer postos fortificados', { exercito: 12, tesouro: -8, ceu: 4 }],
        r: ['Selar o pacto Chá e Cavalos', { tesouro: 12, exercito: 6, povo: 8 }],
      },
      epilogue: {
        char: 'campones',
        prompt: 'As mulas sobem os desfiladeiros carregando fardos de chá enquanto descem cavalos robustos para os estábulos imperiais.',
        l: ['Fortalecer a cavalaria Han', { exercito: 10, tesouro: 4 }],
        r: ['Enriquecer as vilas da rota', { povo: 12, tesouro: 6 }],
      },
    },
  },
];

export const HAN_DECK = buildDynastyDeck('han', HAN_EVENTS);
