'use strict';
const descobrirFontes={
  jornal:['Jornal Opção · o debate sobre o tricentenário','https://www.jornalopcao.com.br/colunas-e-blogs/bolha/o-que-se-pode-esperar-depois-de-300-anos-de-historia-em-goias-so-o-passado-importa-901541/'],
  serenata:['FICA · Desde Sempre: serestas e serenatas','https://fica.go.gov.br/p/58123-desde-sempre-serestas-e-serenatas-atraves-dos-tempos-na-cidade-de-goias'],
  biapo:['Instituto Biapó · Museus e música','https://www.biapo.com.br/wp-content/uploads/2022/07/info_biapo_jul_2022.pdf#page=12'],
  culinaria:['Ministério do Turismo · Sabores, tradições e mercados','https://www.gov.br/turismo/pt-br/assuntos/noticias/conheca-o-centro-historico-da-cidade-de-goias-onde-historia-poesia-e-tradicoes-permanecem-vivas/'],
  doces:['Assembleia Legislativa de Goiás · Pastelinho e alfenim','https://portal.al.go.leg.br/noticias/168082'],
  gastronomia:['Estado de Goiás · Festival Gastronômico, plano de trabalho','https://goias.gov.br/retomada/wp-content/uploads/sites/22/2025/11/DOCUMENTOS-TERMO-DE-FOMENTO-12.pdf#page=11'],
  coralinas:['Mulheres Coralinas · Apresentação da associação no Mapa Goiano','https://mapagoiano.cultura.go.gov.br/agente/11467/mulherescoralinas'],
  fav:['UFG · Design de Moda com as Mulheres Coralinas','https://centrocultural.ufg.br/n/178117-14-fav-fashion-mulheres-coralinas-a-moda-encontra-a-tradicao'],
  artesao:['Sebrae · Formação com artesãos da Cidade de Goiás','https://go.agenciasebrae.com.br/cultura-empreendedora/cidade-de-goias-valoriza-artesaos-visando-economia-criativa/'],
  presenca:['Iphan · Rota da Presença Negra e oficinas no Alto Santana','https://www.gov.br/iphan/pt-br/assuntos/noticias/projeto-leva-historia-da-resistencia-negra-na-cidade-de-goias-go-a-estudantes'],
  fica:['FICA · Balanço da edição de 2026','https://fica.go.gov.br/n/202075-fica-2026-celebra-vencedores-e-encerra-edicao-historica-na-cidade-de-goias'],
  mostras:['Secult Goiás · Mostras local, indígena e de povos tradicionais','https://goias.gov.br/cultura/fica-2026-registra-crescimento-expressivo-em-mostras-tematicas-e-amplia-visibilidade-de-producoes-locais-e-indigenas/'],
  npd:['IFG · Núcleo de Produção Digital e acervo','https://extensao.ifg.edu.br/npdgoias/'],
  projecao:['Agência Brasil Central · Projeções no casario e abertura do FICA','https://goias.gov.br/abc/fica-comeca-em-goias-com-projecoes-nas-paredes-do-casario-historico/'],
  mural:['MPT-GO · Formação da Galeria a Céu Aberto no Setor Rio Vermelho','https://www.prt18.mpt.mp.br/informe-se/noticias-do-mpt-go/1152-projeto-custeado-pelo-mpt-go-certifica-13-jovens-em-arte-urbana-na-cidade-de-goias'],
  ceramistas:['MPT-GO · Livro e site de autoras ceramistas','https://prt18.mpt.mp.br/informe-se/noticias-do-mpt-go/899-apoiada-por-destinacoes-do-mpt-associacao-de-mulheres-da-cidade-de-goias-lanca-livro-e-site'],
  figurino:['IFG · Ateliê de Figurino, criação, costura e bordado','https://www.ifg.edu.br/eventos-realizados-campus-goiania/130-ifg/campus/cidade-de-goias/noticias-campus-cidade-de-goias/48267-aberta-chamada-publica-de-acao-de-extensao-de-curso-de-figurino'],
  vila:['Vila Esperança · Ojó Odé e Porancê Poranga','https://www.vilaesperanca.org/?page_id=1563'],
  biblioteca:['Vila Esperança · Biblioteca Obá Biyi','https://www.vilaesperanca.org/?page_id=13'],
  doceTrabalho:['IFG · Feira de Economia Solidária, Mercado Municipal (2025)','https://www.ifg.edu.br/attachments/article/228/Edital%20n%C2%BA%2029-2025-PROEX-IFG%20-%20Feira%20de%20Economia%20Solida%CC%81ria.pdf#page=1'],
  leiArtes:['Prefeitura · Lei nº 500/2026, Mulheres Coralinas','https://www.publicacoes.goias.go.gov.br/p/lei-500-2026'],
  terra:['Incra · Registro de Lavrinha e Varjão (2022)','https://www.gov.br/incra/pt-br/assuntos/noticias/goias-entregou-189-titulos-definitivos-em-outubro-e-novembro/'],
  fogo:['Iphan · Sítio histórico da Cidade de Goiás','https://www.gov.br/iphan/pt-br'],
  ensino:['SMC · Registro de Cidade que Ensina','https://www.cultura.goias.go.gov.br/acervo/audiovisual/3']
};
const descobrirHist=[
 {id:'musica',photo:'musica',cat:['som','territorio'],refs:['serenata','biapo'],more:[['#mapa','atlas'],['#imagens','images']]},
 {id:'mesa',photo:'mesa',cat:['fazer','territorio'],refs:['doces','culinaria','gastronomia','doceTrabalho'],more:[['#terra','fair'],['#visitar','visit']]},
 {id:'oficios',photo:'oficios',cat:['fazer','territorio'],refs:['coralinas','leiArtes','fav','artesao','presenca'],more:[['#pesquisas','research'],['#ods/18','equality']]},
 {id:'cinema',photo:'cinema',cat:['som','territorio'],refs:['fica','mostras','projecao','npd'],more:[['#visitar','visit'],['#aprender','learn']]},
 {id:'rua',photo:'rua',cat:['fazer','territorio'],refs:['mural','ceramistas','presenca'],more:[['#inicio/monumentos','monuments'],['#mapa/6','alto']]},
 {id:'aprende',photo:'aprende',cat:['som','fazer','territorio'],refs:['vila','biblioteca','figurino','ensino'],more:[['#leitura','reading'],['#patrimonio','heritage']]}
];
const descobrirPt={
 musica:[
 'Quando as ruas cantam','Serenatas, repertório e escuta',
 'Davina de Medeiros Veiga e Valdercy Alencastro Veiga contam em Desde Sempre como as serenatas atravessam gerações. A Cidade de Goiás também se conhece de ouvido.',
 'Uma tradição com nome e voz','O documentário do FICA registra as lembranças das seresteiras e o percurso de Um Luar, um violão, uma serenata. Quem canta, quem acompanha e quem escuta da janela participa da mesma cena de maneiras diferentes.',
 'Do repertório ao trabalho cultural','Centro histórico não é só cenário. Ensaiar, tocar, gravar e organizar encontros são formas de trabalho. O Instituto Biapó registra, em 2022, a articulação entre a Casa de Cora e o Grupo de Choro Vila Boa. Serenata e choro são expressões distintas de uma vida musical que reúne a cidade.',
 'Experimente escutar','Qual música alguém da sua família ensinou de ouvido? Se quiser registrar uma lembrança, combine com a pessoa onde ela pode circular. Para acompanhar a serenata, confira a programação local.'
 ],
 mesa:[
 'A cidade à mesa','Alimento, memória e renda',
 'Do pastelinho de doce de leite ao alfenim moldado, uma receita carrega as escolhas de quem a faz e de quem a ensina. O Mercado Municipal e a feira do João Francisco abrem portas diferentes para essa história.',
 'Receitas têm autoras','Pastelinho e alfenim da Cidade de Goiás receberam reconhecimento estadual como patrimônios gastronômicos em 2026. A tradição dos doces se mantém com trabalho: preparar, moldar, vender e transmitir o jeito de fazer. Não cabe reduzir esse patrimônio a uma única doceira, família ou marca.',
 'Quem se beneficia quando a cidade recebe','O Festival Gastronômico aproxima cozinhas, comércio e visitação. O plano de trabalho prevê fortalecer empreendimentos locais. O Mercado também recebeu programação de economia solidária do IFG em 2025. A melhor pergunta não é só quantas pessoas chegaram, mas onde compraram e quem conseguiu vender.',
 'Siga um ingrediente','Da feira à cozinha, procure quem plantou, quem preparou e quem vendeu. O capítulo sobre o João Francisco mostra como o Vale Feira liga consumo e agricultura familiar.'
 ],
 oficios:[
 'O que as mãos sabem','Artesanato, moda e design',
 'Barro, bordado, palha e fibras do Cerrado não contam todos a mesma história. As Mulheres Coralinas e as mestras ceramistas do Alto Santana apontam caminhos diferentes para preservar técnicas e decidir o que fazer com elas.',
 'Técnica que muda de forma','As Mulheres Coralinas descrevem seu trabalho com bordado, cerâmica, fibras e gastronomia. Na 14ª edição do FAV Fashion, a UFG documentou uma colaboração entre estudantes de Design de Moda e artesãs vilaboenses. Quando uma técnica entra num desfile, é importante dizer quem ensinou e reconhecer a autoria das peças.',
 'Ofício, território e condições de trabalho','Na Rota da Presença Negra, Dona Xica e Dona Didi conduziram oficinas de cerâmica no Alto Santana. É outra trajetória, ligada a um território quilombola, não um apêndice da produção do centro. Formação, insumos, remuneração e acesso a espaços de venda fazem parte da continuidade de cada ofício.',
 'Olhe para além da peça','Escolha um objeto e procure o nome de quem o criou, o material e a procedência. Em vez de perguntar só quanto custa, vale perguntar como se aprendeu a fazê-lo.'
 ],
 cinema:[
 'O cerrado entra em cena','Cinema, formação e tecnologia',
 'As paredes do casario receberam projeções na abertura do 27º FICA, em 2026. No Cine Teatro São Joaquim, a sessão de abertura exibiu A Curva do Rio, do diretor goiano Kassio Pires.',
 'Quem está atrás da câmera?','Becos da Minha Terra abre espaço para filmes vilaboenses. A Mostra de Cinema Indígena e de Povos Tradicionais tem recorte próprio. As duas mostras ampliam as perspectivas do festival, sem tratar como equivalentes a produção do município e a de povos e comunidades de diferentes territórios.',
 'Um festival dura dias. Fazer filmes leva o ano.','O Núcleo de Produção Digital do IFG na Cidade de Goiás mantém formação e acervo audiovisual. Entre uma edição do FICA e outra, escrever, montar, gravar som e exibir mantém a possibilidade de contar histórias a partir daqui, e não apenas de receber filmes de fora.',
 'Abra os créditos','Ao ver um filme, repare nos nomes de quem captou o som, editou e escolheu as locações. Encontre no acervo do IFG uma obra e observe como o lugar muda com a montagem.'
 ],
 rua:[
 'Quem tem direito à parede?','Arte urbana, autoria e presença negra',
 'No Setor Rio Vermelho, a Galeria a Céu Aberto das Mulheres Coralinas juntou grafite e literatura goiana. A cidade que inspira livros também pode ser lida nos muros do bairro.',
 'O bairro escreve em escala de rua','Em novembro de 2026, o MPT-GO registrou a formação de 13 jovens na segunda turma, com trabalho a partir de obras literárias. Aprender a criar coletivamente e disputar a própria representação é diferente de pintar o bairro para o visitante ver.',
 'Nem toda memória está no mesmo lugar','As esculturas de Cora, Leodegária e Hugo são um convite à leitura do espaço público. A Rota da Presença Negra do Iphan, distinta dos monumentos e da galeria, liga o Centro Histórico ao Quilombo Urbano Alto Santana e torna legíveis técnicas, trabalho e resistência negra.',
 'Leia duas paisagens','Compare uma escultura e um mural: quem assina? Quem escolheu o lugar? Se fotografar obras e pessoas, verifique crédito e autorização. O atlas ajuda a localizar territórios, sem transformar a comunidade em atração.'
 ],
 aprende:[
 'A cidade que ensina do seu jeito','Educação, livro e invenção',
 'Uma biblioteca, um ateliê e uma escola criam condições para artistas e leitores de idades diferentes. Conheça iniciativas com autoria própria, não um único modelo de aprender.',
 'Comece por quem guarda e partilha saberes','Na Vila Esperança, Ojó Odé e Porancê Poranga reúnem vivências africanas, afro-brasileiras e indígenas com linguagens como grafismo, música e trançado. A Biblioteca Obá Biyi é outra porta do mesmo espaço. Cada atividade tem contexto e formas próprias de participação.',
 'Formar é sustentar trabalho criativo','O Ateliê de Figurino do IFG anunciou formação em criação, costura e bordado. Já Cidade que Ensina aproxima escolas, leitura e patrimônio. Juntas, essas experiências mostram que a economia criativa começa antes do produto pronto: no tempo de aprender, tentar e transmitir.',
 'Faça uma pergunta ao território','Que ofício você gostaria de aprender com alguém da cidade? Relacione sua pergunta a um lugar de leitura ou a uma pesquisa. Ao contar o que descobriu, credite quem partilhou o conhecimento.'
 ]
};
Object.assign(descobrirFontes,{
  conviver:['Iphan · Conexões do Patrimônio e Programa Conviver','https://www.gov.br/iphan/pt-br/assuntos/noticias/conexoes-do-patrimonio-levou-oficinas-e-saberes-tradicionais-a-cidade-de-goias'],
  memoria:['Ibram · Cia Express’Arte e Museu da Memória de Goyaz','https://cadastro.museus.gov.br/pontos-de-memoria/cia-expressarte/'],
  congo:['Iphan e UFG · Café e Cultura na Casa do Patrimônio','https://www.gov.br/iphan/pt-br/assuntos/noticias/iphan-e-ufg-divulgam-selecionados-do-projeto-201ccafe-e-cultura-na-casa-do-patrimonio201d/'],
  artesIFG:['IFG · Festival de Artes, circo, teatro, dança e artes visuais','https://www.ifg.edu.br/contato-ensino/130-ifg/campus/cidade-de-goias/noticias-campus-cidade-de-goias/40295-ifg-realiza-xvii-festival-de-artes-propondo-dialogo-sensorial-e-privilegiando-as-expressoes-locais'],
  fotoFeira:['UEG · Fotografias da feira, Júlio Cezar Milhomens Pereira, 2022','https://www.bdtd.ueg.br/bitstream/tede/1192/2/DISSERTACAO_JULIO_CEZAR_MILHOMENS_PEREIRA.pdf#page=75']
});
descobrirHist.find(x=>x.id==='musica').refs.push('congo');
descobrirHist.find(x=>x.id==='cinema').refs.push('memoria');
descobrirHist.find(x=>x.id==='aprende').refs.push('artesIFG');
descobrirHist.push({id:'morar',photo:'morar',cat:['fazer','territorio'],refs:['conviver','presenca','jornal'],more:[['#patrimonio','heritage'],['#imagens','images']]});
descobrirPt.morar=[
 'Preservar para continuar morando','Arquitetura, restauro e direito à cidade',
 'Uma parede de adobe não se conserva sozinha. Para preservar casas e manter moradores, é preciso apoiar os ofícios da construção, garantir assistência técnica e reconhecer saberes que já existem no território.',
 'Tijolo, tinta, argila','Em junho de 2025, no Conexões do Patrimônio, o Iphan registrou uma oficina em Goiás com o Ybipitanga – Canteiro Modelo Vila Boa (UFG). Gerações diferentes trabalharam com tijolos de adobe, tinta natural e argila. A técnica foi praticada, não só descrita.',
 'Morar faz parte da preservação','O Programa Conviver prevê assistência técnica gratuita a famílias de baixa renda em imóveis protegidos. Manter uma casa habitável requer projeto, materiais, gente que sabe reparar e recursos. A continuidade dos ofícios importa tanto quanto o resultado visível da obra.',
 'Observe com outra pergunta','Quando passar por uma casa, olhe menos para a fachada como imagem e mais para o trabalho que a sustenta. Quem tem acesso a essa assistência? Quem pode aprender o ofício? Procure os critérios do programa na fonte oficial.'
];
descobrirPt.musica[6]+=' O Iphan e a UFG também registram a Associação do Congo Vilaboense na programação Café e Cultura de 2026. O Congo tem história e autoria próprias; não é uma variação da serenata.';
descobrirPt.cinema[6]+=' A Cia Express’Arte também passou do teatro com jovens à produção audiovisual e ao Museu da Memória de Goyaz, um acervo digital.';
descobrirPt.aprende[6]+=' O Festival de Artes do IFG oferece outra frente de circulação, com circo, teatro, dança e artes visuais.';
