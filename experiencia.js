'use strict';
const goFiles={
 panorama:['panorama','Vista aérea da Cidade de Goiás, com o casario entre morros','Pablo Regino / MTur','https://commons.wikimedia.org/wiki/File:PabloRegino_CentroHistorico_Goias_GO_(40077881725).jpg','Domínio público','https://creativecommons.org/publicdomain/mark/1.0/'],
 coraEscultura:['cora-bronze','Escultura de bronze de Cora Coralina em pé, segurando um livro, com a Ponte da Lapa e o Museu Casa de Cora ao fundo','Pedro Arthur Crivello Neves Pedreira / GeoLiterArt (USP) · Cleider José de Souza (escultura, 2020)','https://revistas.usp.br/geoliterart/pt_BR/article/download/213401/202653#page=21','CC BY 4.0','https://creativecommons.org/licenses/by/4.0/'],
 cora:['cora','Casa de Cora Coralina e a ponte sobre o Rio Vermelho','Pablo Regino / MTur','https://commons.wikimedia.org/wiki/File:PabloRegino_CasaDeCoraCoralina_Goias_GO_(26099941807).jpg','Domínio público','https://creativecommons.org/publicdomain/mark/1.0/'],
 bandeiras:['bandeiras','Edifício do Museu das Bandeiras na Cidade de Goiás','Ministério da Cultura','https://commons.wikimedia.org/wiki/File:Museu_das_Bandeiras_01.jpg','CC BY 2.0','https://creativecommons.org/licenses/by/2.0/'],
 rosario:['rosario','Rua do Centro Histórico da Cidade de Goiás','Pablo Regino / MTur','https://commons.wikimedia.org/wiki/File:PabloRegino_CentroHistorico_Goias_GO_(27100445708).jpg','Domínio público','https://creativecommons.org/publicdomain/mark/1.0/'],
 mercado:['mercado','Prédio do Mercado Municipal na Cidade de Goiás','Ministério da Cultura','https://commons.wikimedia.org/wiki/File:PAC_Cidades_Hist%C3%B3ricas_-_Cidade_de_Goi%C3%A1s_(31085881763).jpg','CC BY 2.0','https://creativecommons.org/licenses/by/2.0/'],
};
function goFile(k){return goFiles[k]??goFiles.panorama;}
function goCredit(k){
 const [file,title,by,source,license,licenseUrl]=goFile(k);
 return esc(by)+(source?' · '+href(source,'Original'):'')+' · '+(licenseUrl?href(licenseUrl,license):esc(license))+(source?(k==='coraEscultura'?' · orientação ajustada e imagem redimensionada em WebP':' · recorte de exibição'):'');
}
function goPhoto(k,opts={}){
 const [file,title]=goFile(k), priority=opts.priority?' fetchpriority="high"':' loading="lazy"';
 return '<figure class="go-photo '+(opts.cls??'')+'"><img src="'+file+'.webp" alt="'+esc(title)+'" decoding="async"'+priority+'><figcaption>'+goCredit(k)+'</figcaption></figure>';
}
const goLinks={
 bancoVisual:['Explorar o banco de imagens','#imagens'],
 coraMonumento:['Cora de bronze | registro acadêmico e fotografia','https://periodicos.ufal.br/ritur/article/download/13233/10410#page=15'],
 monumentos:['Ver os três monumentos','#inicio/monumentos'],
 acervoSMC:['Acervo audiovisual da SMC','https://cultura.goias.go.gov.br/acervo/audiovisual'],
 esculturas:['Esculturas na Praça do Coreto','https://cultura.goias.go.gov.br/agenda/10'],
 ensino:['1º Encontro Cidade que Ensina','https://www.cultura.goias.go.gov.br/acervo/audiovisual/3'],
 mural:['Galeria e formação de jovens | MPT-GO','https://www.prt18.mpt.mp.br/informe-se/noticias-do-mpt-go/1152-projeto-custeado-pelo-mpt-go-certifica-13-jovens-em-arte-urbana-na-cidade-de-goias'],
 autoria:['Livro das ceramistas | MPT-GO','https://prt18.mpt.mp.br/informe-se/noticias-do-mpt-go/899-apoiada-por-destinacoes-do-mpt-associacao-de-mulheres-da-cidade-de-goias-lanca-livro-e-site'],
 becotexto:['Estudo sobre o poema | revista da UFCat','https://periodicos.ufcat.edu.br/index.php/Opsis/article/view/9345'],
 circuito:['Página municipal Circuito Literário','https://www.cultura.goias.go.gov.br/circuito-literario'],
 mapa:['Abrir o atlas literário','#mapa'],
 presenca:['Rota da Presença Negra | Iphan','https://www.gov.br/iphan/pt-br/assuntos/noticias/projeto-leva-historia-da-resistencia-negra-na-cidade-de-goias-go-a-estudantes'],
 poesia:['E-book gratuito | Editora IFG','https://editora.ifg.edu.br/editoraifg/catalog/book/poesiagoiana'],
 prestigio:['Seleção nacional anterior | MTur','https://www.gov.br/turismo/pt-br/assuntos/noticias/termina-nesta-sexta-feira-04-o-prazo-para-candidatura-ao-titulo-de-cidade-criativa-da-unesco'],
 oficial:['Chamadas e orientações | UNESCO','https://www.unesco.org/en/creative-cities/call-applications'],
 catedra:['IFG e Neabinuances na Cátedra UNESCO','https://www.ifg.edu.br/proximos-eventos-campus-jatai/130-ifg/campus/cidade-de-goias/noticias-campus-cidade-de-goias/47915-ifg-campus-cidade-de-goias-com-neabinuances-e-membro-de-catedra-unesco-em-saberes-patrimoniais-biodiversidade-e-cidadania-inaugurada-na-ufg'],
 alto:['Projeto com comunidade do Alto Santana','https://www.ifg.edu.br/editais-pesquisa-e-pos-graduacao/pesquisa-inovacao-em-andamento/130-ifg/campus/cidade-de-goias/noticias-campus-cidade-de-goias/33268-realizada-primeira-atividade-do-projeto-tem-um-quilombo-nas-trilhas-da-cidade-de-goias']
};
const goRefs=keys=>'<div class="go-refs">'+keys.filter(k=>goLinks[k]).map(k=>{const [t,u]=goLinks[k];return u.startsWith('#')?'<a href="'+u+'">'+esc(t)+'</a>':href(u,t);}).join('')+'</div>';
const chap=[
 {tag:'Cartas do rio',name:'Onde Cora escreveu a cidade',pic:'cora',lead:'A ponte não é só paisagem: ela liga uma casa, um rio e a memória que virou literatura.',body:'Na Casa de Cora, a palavra nasce de coisas do cotidiano: trabalho, vizinhança, becos, quintais. No mapa, experimente sair da ponte e abrir o território do Rosário. Há mais de uma história no mesmo lugar.',url:'#mapa/4',cta:'Abrir Rosário e Ponte da Lapa',pesquisa:'cora-becos'},
 {tag:'Três monumentos',name:'Da ponte à praça, três leituras de Goiás',pic:'coraEscultura',lead:'Cora Coralina à beira do Rio Vermelho; Leodegária de Jesus e Hugo de Carvalho Ramos no Coreto.',body:'As duas esculturas inauguradas em 2026 no Coreto se somam à de Cora, junto à Ponte da Lapa. A distância entre os dois lugares é um convite para percorrer a cidade a pé e ler três escritas distintas, sem confundir as datas de instalação.',url:'#inicio/monumentos',cta:'Abrir as três paradas',pesquisa:'leodegaria'},
 {tag:'Vozes que continuam',name:'Quem escolhe o que contar',pic:'panorama',lead:'Uma cidade literária não vive só dos nomes que já entraram nos livros.',body:'No Alto Santana, crianças e adolescentes da comunidade escolheram o que registrar numa atividade com a Associação Quilombola e o IFG. No Setor Rio Vermelho, a Galeria das Mulheres Coralinas aproxima literatura goiana e muralismo. São experiências distintas, com autoria e território próprios.',url:'#mapa/6',cta:'Explorar Alto Santana e Lajes',pesquisa:'inventario-alto'}
];
const literMonuments=[
 ['coraEscultura','Cora Coralina','Ponte da Lapa · Rio Vermelho','A Cora de bronze, obra de Cleider José de Souza inaugurada em 2020, está em pé com um livro nas mãos, junto à Ponte da Lapa, em frente ao Museu Casa de Cora.',40],
 ['leodegaria','Leodegária de Jesus','Praça do Coreto','A poesia de <em>Coroa de lírios</em> convida a reencontrar uma autora negra que marcou a história literária goiana.',37],
 ['hugo','Hugo de Carvalho Ramos','Praça do Coreto','Em <em>Tropas e boiadas</em>, o interior vira matéria de ficção. No banco da praça, o escritor aparece com um livro nas mãos.',38]
];
function monumentosSection(){
 return '<section id="monumentos" class="city-highlight" aria-labelledby="monumentos-head"><div class="split-heading"><div><p class="eyebrow">LITERATURA NA RUA</p><h2 id="monumentos-head" tabindex="-1">Três monumentos, uma cidade que lê.</h2></div><p>Da Ponte da Lapa à Praça do Coreto, duas paradas aproximam três trajetórias. As esculturas foram instaladas em momentos diferentes.</p></div><div class="monuments-gallery">'+literMonuments.map(([photo,name,place,body,id])=>'<article>'+(photo==='coraEscultura'?goPhoto(photo):'')+'<div class="monument-copy"><p class="eyebrow">'+esc(place)+'</p><h3>'+esc(name)+'</h3><p>'+body+'</p><a class="site-btn" href="#mapa/ponto-'+id+'">Encontrar no atlas</a></div></article>').join('')+'</div>'+goRefs(['coraMonumento','esculturas','bancoVisual'])+'</section>';
}
function explorarPage(target){
 const [file,alt]=goFile('coraEscultura');
 main.innerHTML='<section class="book-cover monument-cover"><div class="monument-cover-image"><img class="cover-photo" src="'+file+'.webp" alt="'+esc(alt)+'" width="450" height="599" fetchpriority="high"><span aria-hidden="true">Cora de bronze · Ponte da Lapa</span></div><div class="book-spread"><div class="cover-copy"><p class="eyebrow">CIDADE DE GOIÁS · CANDIDATURA EM PREPARAÇÃO</p><h1>A palavra<br>mora aqui.</h1><p>Cora Coralina à beira do rio. Leodegária de Jesus e Hugo de Carvalho Ramos no Coreto. Três monumentos que convidam a ler a cidade a pé.</p><div class="cover-actions"><a href="#inicio/monumentos" class="lit-button">Ver os três monumentos</a><a href="#jogos" class="lit-button glass">Jogar</a><a href="#aprender" class="lit-button glass">Aprender</a><a href="#visitar" class="lit-button glass">Visitar</a></div></div></div></section><p class="photo-line">'+goCredit('coraEscultura')+'</p>'+monumentosSection()+'<section class="chapters-wrap" aria-labelledby="cap-head"><div class="split-heading"><div><p class="eyebrow">LEIA A CIDADE</p><h2 id="cap-head">Por onde você entra?</h2></div><p>Abra uma história. Cada uma leva a outro jeito de olhar a cidade.</p></div><div class="chapter-buttons" aria-label="Escolher uma história"></div><div class="chapter-spread" id="chapter-view" aria-live="polite"></div></section><section class="terra-home"><div><p class="eyebrow">NOVA HISTÓRIA · CAMPO E CIDADE</p><h2>A palavra faz feira.</h2><p>Na Praça do João Francisco, a literatura divide espaço com a agricultura familiar e com uma história de luta pela terra.</p><a class="site-btn" href="#terra">Abrir a história da feira</a></div><img src="feira-ilustracao.svg" alt="Ilustração de uma banca, um livro e um microfone"></section><section class="reading-strip"><div><p class="eyebrow">ABRA UM LIVRO</p><h2>Leve um pedaço de Goiás para a sua estante.</h2></div><div><p>Em <em>Apresentação da poesia goiana: de 1948 a 2000</em>, a Editora IFG reúne leituras sobre autores de diferentes décadas. O e-book é gratuito.</p><a class="site-btn" href="https://editora.ifg.edu.br/editoraifg/catalog/book/poesiagoiana" target="_blank" rel="noopener noreferrer">Ler na Editora IFG</a></div></section><section class="enter-campaign"><p class="eyebrow">O PRÓXIMO CAPÍTULO</p><h2>O Brasil precisa conhecer<br>esta cidade que escreve.</h2><p>No caminho dos 300 anos da Cidade de Goiás, uma coisa é defender a indicação brasileira. Outra é comprovar a candidatura no formulário da UNESCO. As duas frentes começam na cidade real.</p><a class="lit-button" href="#campanha">Conhecer a campanha brasileira</a></section>';
 const pick=idx=>{
  const c=chap[idx];
  main.querySelector('.chapter-buttons').innerHTML=chap.map((d,i)=>'<button class="chapter-choice" data-chapter="'+i+'" type="button" aria-pressed="'+(i===idx)+'"><span>0'+(i+1)+'</span>'+esc(d.tag)+'</button>').join('');
  main.querySelector('#chapter-view').innerHTML=goPhoto(c.pic)+'<div><p class="eyebrow">'+esc(c.tag)+'</p><h3>'+esc(c.name)+'</h3><p class="chapter-lead">'+esc(c.lead)+'</p><p>'+esc(c.body)+'</p><a class="site-btn" href="'+c.url+'">'+esc(c.cta)+'</a><p class="chapter-source"><a href="#pesquisas/'+c.pesquisa+'">Ler uma pesquisa sobre esta história</a></p></div>';
 };
 pick(0);
 if(target==='monumentos') requestAnimationFrame(()=>{const title=document.getElementById('monumentos-head');title?.focus({preventScroll:true});title?.scrollIntoView({block:'start'});});
 main.addEventListener('click',e=>{const b=e.target.closest('[data-chapter]');if(b){pick(Number(b.dataset.chapter));main.querySelector('[data-chapter="'+b.dataset.chapter+'"]')?.focus({preventScroll:true});}},{signal:experienceRouteSignal});
}
function campanhaPage(){
 main.innerHTML='<div class="feature-banner">'+goPhoto('rosario')+'<div><p class="eyebrow">CAMPANHA BRASILEIRA</p><h1>Primeiro, convencer o Brasil.</h1><p>O argumento não é só que Goiás tem uma tradição literária. É que a cidade põe a palavra para circular hoje: na praça, nas escolas, nos bairros e nas comunidades.</p><a class="lit-button" href="#entregas/cidade">Ver o que sustenta essa defesa</a></div></div><section class="two-fronts" aria-labelledby="two-fronts"><h2 id="two-fronts">Duas frentes, duas perguntas</h2><div class="front-grid"><article><p class="eyebrow">INDICAÇÃO NACIONAL</p><h3>Por que Goiás deve representar o Brasil?</h3><p>A campanha apresenta a força literária da cidade, articula apoios no país e mostra entregas verificáveis. As regras e o calendário devem ser consultados nas publicações oficiais de cada ciclo.</p>'+goRefs(['prestigio'])+'</article><article><p class="eyebrow">PROCESSO INTERNACIONAL</p><h3>O que Goiás entrega à Rede?</h3><p>O dossiê transforma a narrativa em evidências, cooperação e um plano de quatro anos, com metas, responsáveis e orçamento. A indicação brasileira não é designação pela UNESCO.</p>'+goRefs(['oficial'])+'</article></div></section><section class="case-section"><div class="split-heading"><div><p class="eyebrow">ARGUMENTOS DA CAMPANHA</p><h2>O que já dá para mostrar</h2></div><p>Três histórias que merecem estar na conversa nacional.</p></div><div class="front-grid">'+[
 ['01','A palavra ocupa espaços públicos','Os monumentos a Cora Coralina, Leodegária de Jesus e Hugo de Carvalho Ramos ligam a Ponte da Lapa ao Coreto e convidam a encontrar a literatura no cotidiano da cidade.', ['monumentos','coraMonumento','esculturas']],
 ['02','O bairro também escreve','A Galeria a Céu Aberto das Mulheres Coralinas formou jovens em grafite e literatura goiana. Os murais tornam visível a produção criativa para além do Centro Histórico.', ['mural','autoria']],
 ['03','A escola e a comunidade são autoras','Cidade que Ensina liga escola, leitura e patrimônio. O trabalho do IFG com a Associação Quilombola do Alto Santana é outro caso concreto de autoria comunitária, com metodologia e parceiros próprios.', ['ensino','alto']]
 ].map(([i,t,b,l])=>'<article><span class="case-number">'+i+'</span><h3>'+esc(t)+'</h3><p>'+esc(b)+'</p>'+goRefs(l)+'</article>').join('')+'</div></section>';
}
const entregaList=[
 {id:'coreto',area:'cidade',label:'Literatura no espaço público',title:'Cora, Leodegária e Hugo: três monumentos',deck:'Da Ponte da Lapa à Praça do Coreto, três esculturas aproximam três escritas.',who:'Prefeitura de Goiás, com SMC, Planejamento e Ministério da Cultura, conforme agenda municipal.',done:'A escultura de bronze de Cora, inaugurada em 2020, fica junto à Ponte da Lapa. As de Leodegária de Jesus e Hugo de Carvalho Ramos foram inauguradas na Praça do Coreto em 17 de julho de 2026.',refs:['monumentos','coraMonumento','esculturas'],photo:'coraEscultura'},
 {id:'galeria',area:'cidade',label:'Formação realizada · 2026',title:'Galeria a Céu Aberto das Mulheres Coralinas',deck:'Literatura goiana que ganha paredes no Setor Rio Vermelho.',who:'Associação Mulheres Coralinas, com custeio do MPT-GO e apoio municipal.',done:'O MPT-GO registrou 13 formandos na segunda turma, com aulas de grafite e literatura goiana e murais inspirados em obras locais.',refs:['mural','autoria']},
 {id:'escola',area:'cidade',label:'Realizado · 10/08/2026',title:'1º Encontro Cidade que Ensina',deck:'A escola lê a cidade e participa da produção de sua memória.',who:'SMC e SME, no programa Educação e Cultura em Rede.',done:'Formação sobre leitura e patrimônio, com registros audiovisuais publicados pela Cultura.',refs:['ensino','acervoSMC']},
 {id:'presenca',area:'cidade',label:'Realizada · abril de 2026',title:'Rota da Presença Negra',deck:'Um percurso entre o Centro Histórico e o Quilombo Urbano do Alto Santana.',who:'Iphan, em parceria com SME, Universidade Federal de Goiás, MinC e Secretaria Municipal de Equidade Étnica e Racial.',done:'Mais de 150 adolescentes participaram das visitas. O Iphan registra 1.500 mapas impressos distribuídos.',refs:['presenca']}
];
function entregasPage(target){
 let current='todas';
 const filters=[['todas','Tudo'],['leitura','Leitura e educação'],['territorio','Território e memória']];
 main.innerHTML='<header class="scene-head"><p class="eyebrow">CAMPANHA EM CONSTRUÇÃO</p><h1>Entregas</h1><p>Conheça ações de leitura, educação e patrimônio registradas em fontes públicas.</p></header><div class="deliver-tabs"></div><div class="deliver-grid" id="deliver-items"></div>';
 const redraw=()=>{
  main.querySelector('.deliver-tabs').innerHTML=filters.map(([x,t])=>'<button type="button" class="site-btn" data-deliver="'+x+'" aria-pressed="'+(x===current)+'">'+esc(t)+'</button>').join('');
  main.querySelector('#deliver-items').innerHTML=entregaList.filter(o=>current==='todas'||(current==='leitura'?['escola','galeria','literatura-feira'].includes(o.id):!['escola','galeria','literatura-feira'].includes(o.id))).map(o=>'<article class="deliver-card '+o.area+'">'+(o.photo?goPhoto(o.photo):'')+'<div class="deliver-body"><p class="eyebrow">'+(o.area==='cidade'?'REALIZAÇÃO NA CIDADE':'PRODUTO DA CAMPANHA')+'</p><span class="delivery-state">'+esc(o.label)+'</span><h2>'+esc(o.title)+'</h2><p>'+esc(o.deck)+'</p><details id="entrega-'+o.id+'"><summary>Ver detalhes e fontes</summary><dl><dt>Quem</dt><dd>'+esc(o.who)+'</dd><dt>O que existe</dt><dd>'+esc(o.done)+'</dd></dl>'+goRefs(o.refs)+'</details></div></article>').join('');
 };
 redraw();
 main.addEventListener('click',e=>{const b=e.target.closest('[data-deliver]');if(b){current=b.dataset.deliver;redraw();main.querySelector('[data-deliver="'+current+'"]')?.focus({preventScroll:true});}},{signal:experienceRouteSignal});
 if(target && !['cidade','produtos'].includes(target)){
  const d=document.getElementById('entrega-'+target);
  if(d){d.open=true;requestAnimationFrame(()=>d.scrollIntoView({block:'center'}));}
 }
}
