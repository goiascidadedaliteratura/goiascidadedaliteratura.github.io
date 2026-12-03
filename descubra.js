'use strict';
const descFamily=['pt','es','en','fr'];
let descLang='pt';
try{
 const accessLang=new URLSearchParams(location.search).get('lang')||localStorage.getItem('goias-idioma');
 if(descFamily.includes(accessLang))descLang=accessLang;
}catch{}
const localUI=()=>idiomasSite[descLang];
const localText=k=>descLang==='pt'?descobrirPt[k]:descobrirIdiomas[descLang][k];
const descFotos={
 serra:['descubra/serra.webp','Eva Caroline N. Rezende','https://commons.wikimedia.org/wiki/File:Serra_Dourada_-_GO.jpg','CC BY-SA 4.0','https://creativecommons.org/licenses/by-sa/4.0/',['Serra Dourada vista da Cidade de Goiás. Paisagem de contexto, não é a feira.','Serra Dourada desde Cidade de Goiás. Imagen de contexto, no del mercado.','Serra Dourada seen from Cidade de Goiás. A landscape for context, not the market.','Serra Dourada depuis Cidade de Goiás. Vue de contexte, pas du marché.']],
 dom:['descubra/dom.webp','Roosewelt Pinheiro / Agência Brasil','https://commons.wikimedia.org/wiki/File:Tomasbalduino3.jpg','CC BY 3.0 BR','https://creativecommons.org/licenses/by/3.0/br/',['Retrato de Dom Tomás Balduíno.','Retrato de Dom Tomás Balduíno.','Portrait of Dom Tomás Balduíno.','Portrait de Dom Tomás Balduíno.']],
 musica:['acervo-visual/cortejo-2024.webp','José Roberto França Oliveira · Arquivo da Banda Phoenix','https://commons.wikimedia.org/wiki/File:Banda_Phoenix_Pirenopolis_Cidade_Goias_Encontro_Coroas_do_Divino_2024_Fotos_Jose_Roberto_Franca_Oliveira_(10).jpg','CC BY 4.0','https://creativecommons.org/licenses/by/4.0/',['Coroas do Divino, 2024: Banda Phoenix de Pirenópolis nas ruas de Goiás. Não é a serenata.','Coroas do Divino, 2024: Banda Phoenix de Pirenópolis en las calles de Goiás. No es la serenata.','Coroas do Divino, 2024: Pirenópolis’s Banda Phoenix in the streets of Goiás. Not a serenade.','Coroas do Divino, 2024 : Banda Phoenix de Pirenópolis dans les rues de Goiás. Ce n’est pas une sérénade.']],
 mesa:['territorio/mercado.webp','Janine Moraes / MinC','https://commons.wikimedia.org/wiki/File:PAC_Cidades_Hist%C3%B3ricas_-_Cidade_de_Goi%C3%A1s_(31085881763).jpg','CC BY 2.0','https://creativecommons.org/licenses/by/2.0/',['Mercado Municipal, 2016. Registro do edifício, não do festival.','Mercado Municipal, 2016. Fotografía del edificio, no del festival.','Municipal Market, 2016. The building, not the festival.','Marché municipal, 2016. Le bâtiment, pas le festival.']],
 oficios:['descubra/areias.webp','João Vicente / JVC','https://commons.wikimedia.org/wiki/File:Areias_de_Goiandira_(119829725).jpg','CC BY 2.0','https://creativecommons.org/licenses/by/2.0/',['Areias de Goiandira, 2005. Imagem de contexto sobre materiais e criação, não das Mulheres Coralinas.','Areias de Goiandira, 2005. Imagen de materiales y creación, no de Mulheres Coralinas.','Areias de Goiandira, 2005. A photograph about making and materials, not of Mulheres Coralinas.','Areias de Goiandira, 2005. Image des matières et de la création, pas des Mulheres Coralinas.']],
 cinema:['descubra/cine.webp','Eugenio Hansen, OFS','https://commons.wikimedia.org/wiki/File:Cine_Teatro_S%C3%A3o_Joaquim_(Cidade_de_Goi%C3%A1s,_Brasil)_0.jpg','CC BY-SA 4.0','https://creativecommons.org/licenses/by-sa/4.0/',['Cine Teatro São Joaquim, 2019. Registro da fachada, não da sessão do festival.','Cine Teatro São Joaquim, 2019. Es la fachada, no una sesión del festival.','Cine Teatro São Joaquim, 2019. The façade, not a festival screening.','Cine Teatro São Joaquim, 2019. La façade, pas une séance du festival.']],
 rua:['acervo-visual/rosario-2024.webp','GsC05','https://commons.wikimedia.org/wiki/File:Igreja_de_Nossa_Senhora_do_Ros%C3%A1rio_dos_Pretos_localizada_no_Centro_Hist%C3%B3rico_da_Cidade_de_Goi%C3%A1s.jpg','CC BY 4.0','https://creativecommons.org/licenses/by/4.0/',['Igreja do Rosário dos Pretos, 2024. Outro lugar de memória, não a galeria.','Igreja do Rosário dos Pretos, 2024. Otro lugar de memoria, no la galería.','Igreja do Rosário dos Pretos, 2024. A separate place of memory, not the gallery.','Igreja do Rosário dos Pretos, 2024. Autre lieu de mémoire, pas la galerie.']],
 aprende:['descubra/veiga.webp','Janine Moraes / MinC','https://commons.wikimedia.org/wiki/File:PAC_Cidades_Hist%C3%B3ricas_-_Cidade_de_Goi%C3%A1s_(31857894736).jpg','CC BY 2.0','https://creativecommons.org/licenses/by/2.0/',['Escola de Artes Veiga Valle, 2016. Outro espaço de formação na cidade, não a Vila Esperança.','Escuela de Artes Veiga Valle, 2016. Otro lugar de formación, no Vila Esperança.','Veiga Valle School of Arts, 2016. A separate learning space, not Vila Esperança.','École d’arts Veiga Valle, 2016. Autre lieu de formation, pas Vila Esperança.']],
 morar:['acervo-visual/labam-2016.webp','LabAm / UFG','https://commons.wikimedia.org/wiki/File:Centro_hist%C3%B3rico_de_Goi%C3%A1s,_LabAm_(0432).jpg','CC BY-SA 4.0','https://creativecommons.org/licenses/by-sa/4.0/',['Levantamento do Centro Histórico, 2016. Não é registro de obra do Conviver.','Inventario del centro histórico, 2016. No es una obra del programa Conviver.','Historic centre survey, 2016. Not a record of work by Conviver.','Inventaire du centre historique, 2016. Ce n’est pas un chantier du programme Conviver.']],
 cora:['territorio/cora-bronze.webp','Pedro Arthur Crivello Neves Pedreira / GeoLiterArt (USP) · Cleider José de Souza','https://revistas.usp.br/geoliterart/pt_BR/article/download/213401/202653#page=21','CC BY 4.0','https://creativecommons.org/licenses/by/4.0/',['Cora de bronze, Ponte da Lapa.','Cora de bronce, Ponte da Lapa.','Cora in bronze, Ponte da Lapa.','Cora en bronze, Ponte da Lapa.']]
};
const dscIndex=()=>descFamily.indexOf(descLang);
function fotoDesc(k,{card=false,hero=false}={}){
 const [src,by,url,lic,licurl,caps]=descFotos[k], cap=caps[dscIndex()], nd=lic.includes('-ND');
 return '<figure class="dsc-photo'+(card?' dsc-small':'')+(nd?' dsc-nd':'')+'"><img src="'+(src.startsWith('descubra/')?src.replace('descubra/',''):src.replace('territorio/','').replace('acervo-visual/','acervo-'))+'" alt="'+esc(cap)+'" '+(hero?'fetchpriority="high"':'loading="lazy"')+' decoding="async">'+(card?'':'<figcaption>'+esc(cap)+' <span>'+esc(by)+' · '+href(url,localUI().original)+' · '+href(licurl,lic)+'</span></figcaption>')+'</figure>';
}
const dQuote=()=>'<aside class="dsc-quote"><p>'+esc(localUI().line)+'</p>'+href(descobrirFontes.jornal[1],localUI().debate)+'</aside>';
const descFairMeta={id:'feira',photo:'serra',cat:['territorio','fazer']};
function descCard(s){
 const ui=localUI(), fair=s.id==='feira', [t,tag,body]=fair?descFeiraHead():localText(s.id), url=fair?'#terra':'#descubra/'+s.id;
 return '<article class="dsc-card" data-category="'+s.cat.join(' ')+'">'+fotoDesc(s.photo,{card:true})+'<div class="dsc-card-body"><p class="eyebrow">'+esc(tag)+'</p><h2><a href="'+url+'">'+esc(t)+'</a></h2><p>'+esc(body)+'</p></div></article>';
}
function fontesDesc(keys){
 return '<div class="go-refs">'+keys.map(k=>descobrirFontes[k]).filter(Boolean).map(([t,u])=>'<span lang="pt-BR">'+href(u,t)+'</span>').join('')+'</div>';
}
function navLinks(list){
 return list.map(([u,key])=>'<a class="site-btn" href="'+u+'">'+esc(localUI().links[key])+'</a>').join('');
}
function descubrirHero(tag,t,body,img,action=''){
 return '<header class="dsc-hero"><div class="dsc-hero-copy"><p class="eyebrow">'+esc(tag)+'</p><h1>'+esc(t)+'</h1><p class="dsc-standfirst">'+esc(body)+'</p>'+action+'</div>'+fotoDesc(img,{hero:true})+'</header>';
}
function descobrirPage(target){
 const ui=localUI(), s=descobrirHist.find(x=>x.id===target);
 if(s){
  const [t,tag,lead,t1,p1,t2,p2,t3,p3]=localText(s.id);
  const extras=s.id==='musica'?'<div class="dsc-actions">'+href('https://www.youtube.com/watch?v=hnyBBN6_0RY','▶ Desde Sempre · Pedro Diniz')+'</div>':'';
  main.innerHTML='<div class="dsc"><p class="dsc-kicker"><a href="#descubra">'+esc(ui.back)+'</a> / '+esc(ui.nav[1])+'</p>'+descubrirHero(tag,t,lead,s.photo)+'<div class="dsc-story"><nav class="dsc-jumps" aria-label="'+esc(ui.layers)+'">'+[t1,t2,t3].map((t,i)=>'<button class="site-btn" type="button" data-dsc-scroll="layer-'+i+'">'+esc(t)+'</button>').join('')+'</nav><div class="dsc-layers">'+[[t1,p1],[t2,p2],[t3,p3]].map(([t,p],i)=>'<section class="dsc-layer" id="layer-'+i+'" tabindex="-1"><h2>'+esc(t)+'</h2><p>'+esc(p)+'</p>'+(i===0?extras:'')+'</section>').join('')+'</div><section class="dsc-sources"><h2>'+esc(ui.sources)+'</h2>'+fontesDesc(s.refs)+'</section><section class="dsc-next"><h2>'+esc(ui.next)+'</h2><div class="dsc-actions">'+navLinks(s.more)+'</div></section></div></div>';
  return;
 }
 main.innerHTML='<div class="dsc">'+descubrirHero(ui.field,ui.deck,ui.intro,'serra')+dQuote()+'<section class="dsc-trails" aria-label="'+esc(ui.nav[1])+'"><div class="dsc-filters" role="group" aria-label="'+esc(ui.filter)+'">'+['all','som','fazer','territorio'].map(k=>'<button type="button" class="site-btn" data-dsc-filter="'+k+'" aria-pressed="'+(k==='all')+'">'+esc(ui[k])+'</button>').join('')+'</div><p id="dsc-count" class="dsc-sr" role="status"></p><div class="dsc-grid">'+[descFairMeta,...descobrirHist].map(descCard).join('')+'</div></section></div>';
}
const descFeiraHead=()=>descLang==='pt'?['A palavra faz feira.','Terra, palavra e cuidado','Na Praça do João Francisco, livro e alimento dividem o caminho. Para entender essa cena, vale voltar à luta pela terra e entrar na Casa da Agricultura Familiar.']:feiraInternacional[descLang].head;
function descFeiraPage(target){
 const ui=localUI(), [t,tag,lead]=descFeiraHead();
 let idx=terraBlocos.findIndex(x=>x[0]===target);if(idx<0)idx=0;
 const loc=feiraInternacional[descLang], tabs=loc?loc.tabs.map(x=>x[0]):['Feira e Vale Feira','Literatura na Feira','Luta pela terra','Casa e cuidado'];
 const feiraFoto=href(descobrirFontes.fotoFeira[1],ui.photoFair), projetoFoto=href(terraFontes.literatura[1],ui.fairpic);
 const cordel='https://apers.rs.gov.br/upload/arquivos/202506/06162158-caderno-de-resumos-abho-centro-oeste.pdf#page=41';
 main.innerHTML='<div class="dsc"><p class="dsc-kicker"><a href="#descubra">'+esc(ui.back)+'</a> / '+esc(ui.nav[1])+'</p>'+descubrirHero(tag,t,lead,'serra','<div class="dsc-actions">'+feiraFoto+'</div>')+'<section class="dsc-story"><nav class="dsc-jumps" aria-label="'+esc(ui.layers)+'">'+tabs.map((name,i)=>'<a class="site-btn" href="#terra/'+terraBlocos[i][0]+'"'+(idx===i?' aria-current="page"':'')+'>'+esc(name)+'</a>').join('')+'</nav><article id="terra-panel" tabindex="-1" class="dsc-layer">'+(loc?'':'<p class="eyebrow">'+esc(terraBlocos[idx][2])+'</p>')+'<h2>'+esc(loc?loc.tabs[idx][0]:terraBlocos[idx][1])+'</h2><p>'+esc(loc?loc.tabs[idx][1]:terraBlocos[idx][3])+'</p>'+(loc?'':'<p>'+esc(terraBlocos[idx][4])+'</p>')+(idx===0?'<div class="dsc-actions">'+feiraFoto+'</div>':'')+(idx===1?'<p>'+esc(loc?loc.mosquito:'Um relato acadêmico registra que uma produtora do Assentamento Mosquito escreveu cordéis sobre produção coletiva em diálogo com o Literatura na Feira.')+'</p><div class="dsc-actions">'+projetoFoto+' <span lang="pt-BR">'+href(cordel,'ABHO Centro-Oeste · caderno, p. 41')+'</span></div>':'')+(idx===2?'<div class="dsc-field-photos">'+fotoDesc('dom')+'</div>':'')+'<h3>'+esc(ui.sources)+'</h3><div class="go-refs">'+terraBlocos[idx][5].map(k=>'<span lang="pt-BR">'+href(terraFontes[k][1],terraFontes[k][0])+'</span>').join('')+'</div></article><div class="dsc-next"><h2>'+esc(ui.next)+'</h2><div class="dsc-actions">'+navLinks([['#patrimonio/memorias','heritage'],['#pesquisas/pastoral-cerrado','research']])+'</div></div>'+fairMore()+'</section></div>';
 if(target)requestAnimationFrame(()=>{const panel=document.getElementById('terra-panel');panel?.scrollIntoView({block:'start'});panel?.focus({preventScroll:true});});
}
function fairMore(){
 const u=localUI();
 const text={
  pt:['O que a feira faz a gente perguntar?','O Vale Feira aproxima alimentação e agricultura familiar. O legado de Dona Maria Luiza aproxima cuidado, protagonismo feminino e Cerrado. São relações de estudo, não metas avaliadas.','O que se guarda, o que se partilha','Escolha uma palavra ou prática que passe de geração em geração. Compare dois relatos. Ao compartilhar, combine antes autoria e consentimento.'],
  es:['¿Qué preguntas nos deja la feria?','Vale Feira vincula alimentación y agricultura familiar. El legado de Dona Maria Luiza relaciona cuidado, protagonismo de las mujeres y Cerrado. Son relaciones para explorar, no metas evaluadas.','Qué se guarda y qué se comparte','Elige una palabra o práctica transmitida de generación en generación. Compara dos relatos y acuerda autoría y consentimiento antes de compartir.'],
  en:['What questions does the market raise?','Vale Feira links food and family farming. Dona Maria Luiza’s legacy connects care, women’s leadership and the Cerrado. These are themes to explore, not measured targets.','What we keep and what we share','Choose a word or practice passed down through generations. Compare two accounts and agree on credit and consent before sharing.'],
  fr:['Quelles questions le marché soulève-t-il ?','Le Vale Feira relie alimentation et agriculture familiale. L’héritage de Dona Maria Luiza rapproche soin, rôle des femmes et Cerrado. Ce sont des liens à explorer, non des objectifs évalués.','Ce qu’on garde et ce qu’on partage','Choisissez un mot ou une pratique transmise entre générations. Comparez deux témoignages et convenez de la manière de créditer et de partager les récits.']
 }[descLang], sdg={pt:'ODS',es:'ODS',en:'SDG',fr:'ODD'}[descLang];
 return '<section class="dsc-next"><h2>'+esc(text[0])+'</h2><p>'+esc(text[1])+'</p><div class="dsc-actions">'+[2,3,5,15].map(i=>'<a class="site-btn" href="#ods/'+i+'">'+sdg+' '+i+'</a>').join('')+'</div></section><section class="dsc-next"><h2>'+esc(text[2])+'</h2><p>'+esc(text[3])+'</p>'+navLinks([['#patrimonio/memorias','heritage']])+'</section>';
}
function homeInternacional(target){
 const ui=localUI(), [title,lead,state,atlas,camp,campBody]=internacionalInicio[descLang];
 if(target==='monumentos'){
  main.innerHTML='<div class="dsc">'+descubrirHero(ui.field,ui.links.monuments,lead,'cora')+'<div class="dsc-layers dsc-monuments">'+literMonuments.map(([key,name,place,text,id])=>'<article>'+goPhoto(key)+'<h2>'+esc(name)+'</h2><p>'+esc(place)+'</p><a class="site-btn" href="#mapa/ponto-'+id+'">'+esc(atlas)+'</a></article>').join('')+'</div></div>';
  return;
 }
 main.innerHTML='<div class="dsc">'+descubrirHero(state,title,lead,'cora','<div class="dsc-actions"><a class="site-btn" href="#descubra">'+esc(ui.nav[1])+'</a><a class="site-btn" href="#mapa">'+esc(atlas)+'</a></div>')+descPortal()+ '<section class="dsc-next dsc-international-campaign"><h2>'+esc(camp)+'</h2><p>'+esc(campBody)+'</p><div class="dsc-actions"><a class="site-btn" href="#campanha">'+esc(ui.nav[7])+'</a><a class="site-btn" href="#rede">'+esc(redeData().nav)+'</a></div></section></div>';
}
function descPortal(){
 const ui=localUI();
 return '<section class="dsc-portal" id="descubra-porta"><div><p class="eyebrow">'+esc(ui.nav[1])+'</p><h2>'+esc(ui.deck)+'</h2><p>'+esc(ui.intro)+'</p><a class="site-btn" href="#descubra">'+esc(ui.all)+'</a></div><div class="dsc-portal-links">'+[descFairMeta,...descobrirHist.slice(0,2)].map(s=>'<a href="'+(s===descFairMeta?'#terra':'#descubra/'+s.id)+'">'+esc((s===descFairMeta?descFeiraHead():localText(s.id))[0])+'</a>').join('')+'</div></section>';
}
function descChrome(){
 const ui=localUI();
 document.documentElement.lang=ui.html;
 const set=(sel,labels)=>document.querySelectorAll(sel).forEach((el,i)=>{if(labels[i])el.textContent=labels[i];});
 const indexes={inicio:0,descubra:1,mapa:2,visitar:3,imagens:4,jogos:5,aprender:6,campanha:7,entregas:8};
 document.querySelectorAll('#nav a').forEach(a=>{const k=a.hash.slice(1);if(k in indexes)a.textContent=ui.nav[indexes[k]];});
 document.querySelector('#nav a[href="#noticias"]').textContent=goNewsUI().title;redeChrome();
 document.getElementById('private-text').textContent=ui.privacy;
 document.querySelector('.skip').textContent=ui.skip;
 document.querySelector('.brand small').textContent=ui.slogan;
 document.querySelector('.footer-go span').textContent=ui.status;
 document.getElementById('nav').setAttribute('aria-label',ui.menu);
 document.getElementById('language-label').textContent=ui.language;
 document.getElementById('language-select').setAttribute('aria-label',ui.languageNav);
 document.getElementById('language-select').value=descLang;
 document.title='Goiás, Cidade da Literatura | '+ui.routes;
}
document.getElementById('language-select').addEventListener('change',e=>{
 const chosen=e.target.value;if(!descFamily.includes(chosen))return;descLang=chosen;
 try{localStorage.setItem('goias-idioma',descLang);const u=new URL(location.href);if(descLang==='pt')u.searchParams.delete('lang');else u.searchParams.set('lang',descLang);history.replaceState(null,'',u);}catch{}
 descChrome();showPage(true);
});
document.getElementById('main').addEventListener('click',e=>{
 const b=e.target.closest('[data-dsc-filter]');
 if(b){
  main.querySelectorAll('[data-dsc-filter]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
  const key=b.dataset.dscFilter;let count=0;
  main.querySelectorAll('[data-category]').forEach(c=>{c.hidden=key!=='all'&&!c.dataset.category.split(' ').includes(key);if(!c.hidden)count++});
  main.querySelector('#dsc-count').textContent=count+' / '+(descobrirHist.length+1);
 }
 const j=e.target.closest('[data-dsc-scroll]');
 if(j){const section=document.getElementById(j.dataset.dscScroll);section?.focus({preventScroll:true});section?.scrollIntoView({block:'start'});}
});
