'use strict';
const mapaGoogle=q=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(q+', Cidade de Goiás, GO');
const panoramaGoogle=(lat,lon)=>'https://www.google.com/maps/@?api=1&map_action=pano&viewpoint='+encodeURIComponent(Number(lat).toFixed(6)+','+Number(lon).toFixed(6));
const guiaTurismo='https://goias.go.gov.br/public/secretarias/smtde';
const cartaTurismo='https://goias.go.gov.br/publicacoes/carta_servicos_2021_2028.pdf#page=71';
const leiaNav=dest=>'<nav class="aula-nav" aria-label="Preparar a visita">'+[['visitar','Passear e se hospedar'],['leitura','Onde ler'],['mapa','Atlas literário']].map(([h,t])=>'<a href="#'+h+'" '+(h===dest?'aria-current="page"':'')+'>'+t+'</a>').join('')+'</nav>';
const localPontos=[
 ['cora','Escultura de Cora Coralina e Ponte da Lapa','Centro Histórico','Comece à beira do Rio Vermelho, pela escultura de Cora. Complete o conjunto com Leodegária de Jesus e Hugo de Carvalho Ramos no Coreto. Confira a visita à Casa de Cora separadamente.',40,'coraEscultura'],
 ['coreto','Praça do Coreto','Centro Histórico','Encontre Leodegária de Jesus e Hugo de Carvalho Ramos nos bancos da praça. A escultura de Cora Coralina, junto à Ponte da Lapa, completa a visita.',44,'panorama'],
 ['chafariz','Chafariz e Museu das Bandeiras','Centro Histórico','Leia a relação entre o chafariz, a praça e o edifício que hoje abriga o Museu das Bandeiras.',45,'bandeiras'],
 ['rosario','Largo do Rosário','Centro Histórico','Olhe a escala do largo e as ruas que saem dali, na região da Casa de Cora e dos becos.',46,'rosario'],
 ['mercado','Mercado Municipal','Centro Histórico','Observe a fachada e a praça, antes de entrar pelo mapa em outras camadas da vida da cidade.',48,'mercado'],
 ['carioca','Entorno da Carioca','Águas e paisagem','Use o panorama da via mais próxima. O Google Maps não confirma entrada, trilha segura ou condições do banho.',47,'panorama'],
 ['alto','Entorno de Santa Bárbara','Alto Santana e Lajes','O panorama pode mostrar só a via próxima. O percurso não pressupõe acesso a trilhas, casas ou atividades de uma comunidade.',43,'panorama'],
 ['araguari','Praça Araguari','Entorno do Reginaldo Saddi','Amplie o passeio para fora do miolo histórico e procure a praça no mapa. A imagem de apoio é uma vista geral da cidade.',11,'panorama'],
];
const guiaLer=[
 ['Dispositivo Livro Livre','Troca de livros','Praça Araguari, Praça do Coreto e Beco da Vila Rica','Acesso livre: leve um livro; se puder, deixe outro. O acervo muda conforme as trocas.',[['Praça Araguari',11],['Praça do Coreto',44],['Beco da Vila Rica',3]],null],
 ['Beco da Vila Rica','A céu aberto','Atrás da Casa de Cora','Passeio literário a céu aberto. É diferente do Beco da Escola.',[['Beco da Vila Rica',3]],null],
 ['Biblioteca Frei Simão Dorvi (UEG)','Biblioteca','Av. Dr. Deusdete Ferreira de Moura, Centro','Confira horários e condições de consulta com a biblioteca, especialmente em recessos acadêmicos.',[['Biblioteca Frei Simão Dorvi UEG',null]],'https://www.ueg.br/campuscoracoralina/referencia/12715'],
 ['Biblioteca Cajuí (UFG)','Biblioteca','Av. Dr. Deusdete Ferreira de Moura, Centro','Tem acervo de leitura e espaço infantil. O Sibi/UFG informa atendimento de segunda a sexta, das 7h às 22h, sujeito a avisos de recesso. Confira também as regras de empréstimo.',[['Biblioteca Cajuí UFG',null]],'https://bc.ufg.br/p/8311-biblioteca-seccional-campus-goias-cajui-bscgo-cajui'],
 ['Biblioteca do IFG','Biblioteca','Rua Dois, Residencial Bauman','Consulta local. A página do IFG informa atendimento de segunda a sexta, das 9h às 21h; confira avisos de recesso.',[['Biblioteca Goiandira Ayres do Couto IFG',null]],'https://www.ifg.edu.br/goias/biblioteca'],
 ['Museu das Bandeiras','Museu e memória','Praça do Chafariz','Leia o espaço, as exposições e as memórias da cidade. Confira visitação e acessibilidade antes de sair.',[['Museu das Bandeiras',30]],'https://www.gov.br/museus/pt-br/museus-ibram/museu-das-bandeiras'],
 ['Museu do Judiciário','Museu e memória','Largo do Rosário','Espaço para ler a memória do Judiciário. Confira a visitação com o equipamento.',[['Museu do Judiciário',33]],null],
 ['Museu de Arte Sacra da Boa Morte','Museu e memória','Junto à Praça do Coreto','Acervo de arte sacra. Consulte a instituição sobre funcionamento e regras de visita.',[['Museu de Arte Sacra da Boa Morte',31]],null],
 ['Palácio Conde dos Arcos','Museu e memória','Praça do Coreto','O guia indica agendamento para grupos; confirme as condições atuais com o equipamento.',[['Palácio Conde dos Arcos',32]],null],
 ['Museu Casa de Cora Coralina','Museu e memória','Rua Dom Cândido Penso, Centro','A casa guarda a memória da escritora. Horários e ingressos são da instituição; a rua e a ponte podem ser vistas separadamente.',[['Museu Casa de Cora Coralina',1]],'https://museucoracoralina.com.br/servicos-e-atividades/'],
 ['Poemas em azulejos','A céu aberto','Fachadas da Rua Dom Cândido Penso, Centro','Percurso público a pé. Leia as fachadas a partir da rua, sem entrar em imóveis particulares.',[['Rua Dom Cândido Penso',null]],null],
 ['Biblioteca Obá Biyi','Biblioteca','Rua Padre Felipe Leddet, Setor Rio Vermelho','Biblioteca do Espaço Cultural Vila Esperança. Combine o acolhimento com o espaço antes de organizar uma ida.',[['Biblioteca Obá Biyi Vila Esperança',12]],'https://www.vilaesperanca.org/?page_id=13'],
 ['Galeria a Céu Aberto das Mulheres Coralinas','A céu aberto','Rua Benedita Lemes, Setor Rio Vermelho','Murais no espaço público. Visitar a galeria não pressupõe acesso à sede, a quintais ou a residências.',[['Rua Benedita Lemes',null]],'https://www.prt18.mpt.mp.br/informe-se/noticias-do-mpt-go/1152-projeto-custeado-pelo-mpt-go-certifica-13-jovens-em-arte-urbana-na-cidade-de-goias'],
 ['Geladeiras Literárias','Troca de livros','Carioca, Beco da Vila Rica e João Francisco','Acesso livre para trocar livros; o acervo e a presença do dispositivo podem mudar.',[['Entorno da Carioca',47],['Beco da Vila Rica',3],['Praça Jornalista Goiás do Couto João Francisco',null]],null],
];
function geoLer(id){return mapaPontos.find(p=>p.id===id)??pontosLeituraExtra[id];}
const pontosLeituraExtra={31:{coords:[-50.1398777123142,-15.93474721847564]},32:{coords:[-50.14013768671928,-15.93442602908667]},33:{coords:[-50.14028163593267,-15.93119685150571]}};
function linksLugar(nome,id){
 const p=geoLer(id);
 return '<div class="go-refs place-links">'+href(mapaGoogle(nome),'Localizar: '+nome)+(p?href(panoramaGoogle(p.coords[1],p.coords[0]),'Street View próximo: '+nome):'')+'</div>';
}
function leituraPage(){
 const cats=['Biblioteca','A céu aberto','Museu e memória','Troca de livros'];let cat='';
 main.innerHTML=leiaNav('leitura')+'<header class="scene-head"><p class="eyebrow">GUIA PARA FAMÍLIAS</p><h1>Onde ler a cidade</h1><p>Do livro emprestado ao poema na parede: 14 entradas do guia “Leia a Cidade de Goiás”, preparado para a Educação. Escolha um tipo de leitura ou procure pelo nome do lugar.</p></header><div class="aula-wrap"><div class="cat-search leitor-search"><label>Buscar lugar, rua ou bairro<input id="ler-q" type="search" class="control" placeholder="Ex.: azulejos, Cajuí, Rio Vermelho"></label></div><div id="ler-filtros" class="chips-aula"></div><p id="ler-result" class="results-status" role="status"></p><div id="ler-cards" class="aula-cards duas"></div><aside class="aula-aside"><h2>Antes de sair</h2><p>Horários de museus e bibliotecas mudam em feriados e recessos. O guia serve para descobrir os lugares; quando houver uma página da instituição, consulte o aviso mais recente. Na Carioca, crianças devem ir com um adulto. Com chuva, rio cheio ou correnteza, fique longe da margem e não entre na água.</p><a class="site-btn" href="#visitar">Ver o passeio virtual e as informações turísticas</a></aside></div>';
 const q=document.getElementById('ler-q');
 const draw=()=>{
  const shown=guiaLer.filter(x=>(!cat||x[1]===cat)&&match(q.value,[x[0],x[1],x[2],x[3]].join(' ')));
  document.getElementById('ler-filtros').innerHTML=['',...cats].map(n=>'<button type="button" class="aula-chip" data-guia-cat="'+esc(n)+'" aria-pressed="'+(n===cat)+'">'+esc(n||'Todos os lugares')+'</button>').join('');
  document.getElementById('ler-result').textContent=shown.length+(shown.length===1?' entrada encontrada':' entradas encontradas');
  document.getElementById('ler-cards').innerHTML=shown.length?shown.map(([nome,t,end,n,loc,u])=>'<article class="aula-card catalog-card"><p class="eyebrow">'+esc(t)+'</p><h3>'+esc(nome)+'</h3><p class="place-address">'+esc(end)+'</p><p>'+esc(n)+'</p>'+loc.map(([nn,id])=>linksLugar(nn,id)).join('')+(u?'<div class="go-refs">'+href(u,'Informações da instituição')+'</div>':'')+'</article>').join(''):'<p>Nenhum lugar encontrado. Tente outro termo ou escolha Todos os lugares.</p>';
 };
 draw();q.addEventListener('input',draw);
 main.addEventListener('click',e=>{const b=e.target.closest('[data-guia-cat]');if(b){cat=b.dataset.guiaCat;draw();[...main.querySelectorAll('[data-guia-cat]')].find(x=>x.dataset.guiaCat===cat)?.focus({preventScroll:true});}},{signal:experienceRouteSignal});
}
function visitarPage(target){
 let pick=localPontos.findIndex(z=>z[0]===target);if(pick<0)pick=0;
 main.innerHTML=leiaNav('visitar')+'<div class="feature-banner visitar-hero">'+goPhoto('cora')+'<div><p class="eyebrow">IR, FICAR, VOLTAR</p><h1>Passeie por Vila Boa.</h1><p>Olhe as ruas antes de sair de casa. Depois, escolha um lugar para ler, uma pousada ou uma conversa com quem recebe visitantes.</p><div class="cover-actions"><a class="lit-button" href="#visitar/cora">Começar pela ponte</a><a class="lit-button glass" href="#leitura">Onde ler</a></div></div></div><section class="aula-wrap"><div class="split-heading"><div><p class="eyebrow">PASSEIO VIRTUAL</p><h2>Olhe da rua</h2></div><p>Escolha uma parada. A imagem do cartão é uma foto de apoio; o botão abre o panorama do Google Street View mais próximo, quando houver cobertura.</p></div><div class="street-choice" aria-label="Escolher uma parada"></div><div class="chapter-spread street-spread" id="street-view" aria-live="polite"></div><p class="hint">O Street View abre no Google Maps, em outra aba ou aplicativo. As imagens podem ser antigas e não indicam abertura, acessibilidade ou segurança atuais. '+href('https://www.google.com/maps/@?api=1&map_action=map&center=-15.9337%2C-50.1402&zoom=15','Explorar outros bairros no mapa')+'</p><section class="aula-section"><div class="split-heading"><div><p class="eyebrow">ONDE FICAR</p><h2>Hotéis e pousadas</h2></div><p>Seleção inicial de contatos, sem ordem de recomendação. Confirme reservas, valores, acessibilidade e horários diretamente com a hospedagem.</p></div><div class="aula-cards">'+hospedagensGoias.map(([n,t,p,site])=>'<article class="aula-card"><p class="eyebrow">'+esc(t)+'</p><h3>'+esc(n)+'</h3><p>'+esc(p)+'</p><div class="go-refs">'+href(site,site.includes('gov.br')?'Ficha turística oficial':'Site da hospedagem')+href(mapaGoogle(n),'Localizar no Google Maps')+'</div></article>').join('')+'</div></section><aside class="aula-aside"><h2>Planeje a ida</h2><p>Informe-se com a Secretaria Municipal de Turismo e o Centro de Apoio ao Turista sobre visitação, passeios e serviços. No Centro Histórico, confirme com cada ponto as condições de acesso: calçamento, rampas, travessias e circulação fazem diferença.</p><div class="go-refs">'+href(guiaTurismo,'Secretaria Municipal de Turismo')+href(cartaTurismo,'Carta de Serviços: apoio ao turista')+href('https://www.cultura.goias.go.gov.br/pontos-cultura','Mapa cultural do município')+href('https://caminhodecoracoralina.com.br/pontos-de-carimbo/','Caminho de Cora: pontos de carimbo')+'<a href="#leitura">14 entradas para ler a cidade</a><a href="#terra">Feira e literatura no João Francisco</a></div></aside></section>';
 const draw=()=>{
  main.querySelector('.street-choice').innerHTML=localPontos.map(([k,n],i)=>'<button class="site-btn" data-street="'+i+'" aria-pressed="'+(i===pick)+'">'+esc(n)+'</button>').join('');
  const [,n,b,p,id,img]=localPontos[pick];const [lon,lat]=geoLer(id).coords;
  document.getElementById('street-view').innerHTML=goPhoto(img)+'<div><p class="eyebrow">'+esc(b)+'</p><h3>'+esc(n)+'</h3><p>'+esc(p)+'</p><div class="go-refs">'+href(panoramaGoogle(lat,lon),'Abrir Street View no Google Maps')+href(mapaGoogle(n),'Localizar a parada')+'</div></div>';
 };
 draw();
 main.addEventListener('click',e=>{const b=e.target.closest('[data-street]');if(b){pick=Number(b.dataset.street);draw();main.querySelector('[data-street="'+pick+'"]')?.focus({preventScroll:true});}},{signal:experienceRouteSignal});
}
const hospedagensGoias=[
 ['Casa Tempo','CENTRO HISTÓRICO','Hospedagem em casas do Centro Histórico, ligada a uma iniciativa de residência artística. Confira qual unidade e condições de acesso.', 'https://www.casatempo.com.br/'],
 ['Antolina Hotel','CENTRO HISTÓRICO','Hotel no Centro Histórico, com canal próprio de reservas. Consulte os serviços e acomodações disponíveis.', 'https://antolinahotel.com/'],
 ['Hotel e Pousada Vila Boa','CENTRO','Rua 15 de Novembro. Esta é a hospedagem da rua do Centro, não o antigo hotel no morro.', 'https://hotelepousadavilaboa.com.br/'],
 ['Casa da Ponte Hotel','PONTE DA LAPA','A ficha estadual registra a localização em frente ao Museu Casa de Cora Coralina. Confirme a operação e os contatos atuais.', 'https://goias.gov.br/turismo/wp-content/uploads/sites/4/2022/02/INVENTARIOGOIAS2022-c45.pdf#page=20'],
 ['Pousada do Ipê','CENTRO HISTÓRICO','Hospedagem registrada no inventário estadual. Consulte a ficha e confirme os dados antes de reservar.', 'https://goias.gov.br/turismo/wp-content/uploads/sites/4/2022/02/INVENTARIOGOIAS2022-c45.pdf#page=29'],
 ['Cores do Cerrado · Chalés e Suítes','JARDIM DAS ACÁCIAS','Opção fora do miolo do Centro Histórico, com chalés e suítes para temporada. Confira deslocamento e serviços no site próprio.', 'https://coresdocerrado.com.br/'],
 ['Pousada Chácara da Dinda','CENTRO · PRAÇA DO ASILO','Opção constante no inventário estadual. Confira os dados e o atendimento atual diretamente com a pousada.', 'https://goias.gov.br/turismo/wp-content/uploads/sites/4/2022/02/INVENTARIOGOIAS2022-c45.pdf#page=30'],
];
