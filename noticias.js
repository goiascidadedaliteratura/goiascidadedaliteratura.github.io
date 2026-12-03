'use strict';
const goNewsLang={
 pt:{title:'Notícias',head:'O que acontece em Vila Boa',lead:'Notícias da Cidade de Goiás, agenda cultural, vida universitária e quem faz a economia criativa acontecer na cidade e nos distritos.',tab:['Tudo','Notícias','Agenda cultural','Guias e visitação','Fontes'],groups:['Agenda e espaços','Museus','Universidades e IFG','Imprensa local','Outras imprensas','Jornalistas e blogs'],topics:['Literatura','Patrimônio','Educação','Artes e espetáculos','Economia criativa','Comunidade'],types:['Notícia','Evento','Guia','Opinião'],search:'Buscar notícias e eventos',hint:'Ex.: Leodegária, cinema, Buenolândia',source:'Fonte',theme:'Assunto',all:'Todas',allTopics:'Todos',empty:'Nenhum resultado para esses filtros.',count:'itens encontrados',clear:'Limpar filtros',refresh:'Consultar atualizações',check:'Consultando fontes abertas…',partial:'Algumas fontes não responderam. A seleção editada continua disponível.',none:'As fontes automáticas não responderam nesta consulta. A seleção editada continua disponível.',ok:'Fontes automáticas consultadas nesta visita.',open:'Abrir na fonte',visit:'Confirmar na fonte',past:'Mostrar eventos passados',pin:'Em destaque',hub:'Onde acompanhar',sourceNote:'Somente pautas com vínculo com o município. Algumas fontes permitem consulta automática; as demais entram pela curadoria e têm link direto. Datas de eventos podem mudar.',original:'Títulos e resumos em português, no idioma das fontes.',live:'Da fonte · automático',edited:'Curadoria',portal:'Notícias e agenda',teaser:'Acompanhe a programação e a vida cultural da Cidade de Goiás.',more:'Mais resultados'},
 es:{title:'Noticias',head:'Qué pasa en Vila Boa',lead:'Noticias de Cidade de Goiás, agenda cultural, vida universitaria y economía creativa de la ciudad y sus distritos.',tab:['Todo','Noticias','Agenda cultural','Guías y visitas','Fuentes'],groups:['Agenda y espacios','Museos','Universidades e IFG','Prensa local','Otras publicaciones','Periodistas y blogs'],topics:['Literatura','Patrimonio','Educación','Arte y espectáculos','Economía creativa','Comunidad'],types:['Noticia','Evento','Guía','Opinión'],search:'Buscar noticias y eventos',hint:'Ej.: Leodegária, cine, Buenolândia',source:'Fuente',theme:'Tema',all:'Todas',allTopics:'Todos',empty:'Ningún resultado para estos filtros.',count:'resultados',clear:'Limpiar filtros',refresh:'Consultar novedades',check:'Consultando fuentes abiertas…',partial:'Algunas fuentes no respondieron. La selección editorial sigue disponible.',none:'Las fuentes automáticas no respondieron. La selección editorial sigue disponible.',ok:'Fuentes automáticas consultadas en esta visita.',open:'Abrir la fuente',visit:'Confirmar en la fuente',past:'Mostrar eventos pasados',pin:'En portada',hub:'Dónde seguir',sourceNote:'Solo contenidos vinculados al municipio. Algunas fuentes se consultan automáticamente; las demás se seleccionan y enlazan. Las fechas pueden cambiar.',original:'Los titulares y resúmenes se muestran en portugués.',live:'De la fuente · automático',edited:'Selección editorial',portal:'Noticias y agenda',teaser:'Sigue la programación y la vida cultural de Cidade de Goiás.',more:'Más resultados'},
 en:{title:'News',head:'What’s happening in Vila Boa',lead:'News from Cidade de Goiás, cultural listings, campus life and the creative economy across the town and its districts.',tab:['All','News','Cultural calendar','Visitor guides','Sources'],groups:['Listings and venues','Museums','Universities and IFG','Local media','Other media','Journalists and blogs'],topics:['Literature','Heritage','Education','Arts and performance','Creative economy','Community'],types:['News','Event','Guide','Opinion'],search:'Search news and events',hint:'E.g. Leodegária, cinema, Buenolândia',source:'Source',theme:'Topic',all:'All',allTopics:'All',empty:'No results match these filters.',count:'results found',clear:'Clear filters',refresh:'Check for updates',check:'Checking open sources…',partial:'Some sources did not respond. Editorial picks are still available.',none:'Automatic sources did not respond. Editorial picks are still available.',ok:'Automatic sources checked on this visit.',open:'Open source',visit:'Confirm with the source',past:'Show past events',pin:'Featured',hub:'Where to follow',sourceNote:'Coverage focuses on the municipality. Some publishers support automatic checks; others are curated and linked directly. Event schedules may change.',original:'Headlines and summaries are shown in Portuguese.',live:'Automatic from source',edited:'Editorial pick',portal:'News and events',teaser:'Follow cultural events and life in Cidade de Goiás.',more:'More results'},
 fr:{title:'Actualités',head:'Que se passe-t-il à Vila Boa ?',lead:'Actualités de Cidade de Goiás, agenda culturel, vie universitaire et économie créative de la ville et de ses districts.',tab:['Tout','Actualités','Agenda culturel','Visites et guides','Sources'],groups:['Agenda et lieux','Musées','Universités et IFG','Presse locale','Autres médias','Journalistes et blogs'],topics:['Littérature','Patrimoine','Éducation','Arts et spectacles','Économie créative','Communauté'],types:['Actualité','Événement','Guide','Opinion'],search:'Chercher des actualités',hint:'Ex. Leodegária, cinéma, Buenolândia',source:'Source',theme:'Sujet',all:'Toutes',allTopics:'Tous',empty:'Aucun résultat ne correspond aux filtres.',count:'résultats',clear:'Effacer les filtres',refresh:'Chercher des nouveautés',check:'Consultation des sources ouvertes…',partial:'Certaines sources ne répondent pas. La sélection éditoriale reste accessible.',none:'Les sources automatiques ne répondent pas. La sélection éditoriale reste accessible.',ok:'Sources automatiques vérifiées pendant cette visite.',open:'Ouvrir la source',visit:'Vérifier auprès de la source',past:'Afficher les événements passés',pin:'À la une',hub:'Où suivre les nouvelles',sourceNote:'Seuls les contenus liés à la commune sont retenus. Certaines sources se consultent automatiquement, les autres sont sélectionnées et liées. Les dates peuvent changer.',original:'Les titres et résumés restent en portugais.',live:'Source automatique',edited:'Sélection éditoriale',portal:'Actualités et agenda',teaser:'Suivez les événements et la vie culturelle de Cidade de Goiás.',more:'Plus de résultats'}
};
const goNewsUI=()=>goNewsLang[descLang]||goNewsLang.pt;
const goNewsTabs=['all','news','events','guides','sources'];
const goNewsGroups=['agenda','museus','ies','local','imprensa','indep'];
const goNewsTopics=['literatura','patrimonio','educacao','artes','economia','comunidade'];
const goNewsType=['noticia','evento','guia','opiniao'];
const goNewsNorm=s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const goNewsKey=u=>{const k=new URL(u);return k.host.replace(/^www\./,'')+k.pathname.replace(/\/$/,'');};
const goNewsLink=(u,label)=>'<a href="'+esc(u)+'" target="_blank" rel="noopener noreferrer">'+esc(label)+'</a>';
let goNewsCache={items:[],ok:0,when:0};
function goNewsTeaser(){const t=goNewsUI();return '<section class="go-news-bridge"><div><p class="eyebrow">'+esc(t.title)+'</p><h2>'+esc(t.portal)+'</h2><p>'+esc(t.teaser)+'</p></div><a class="site-btn" href="#noticias">'+esc(t.title)+'</a></section>';}
function goNewsLocal(title,source){
 const s=goNewsNorm(title);
 return /\b(cidade (de|do municipio de) goias|municipio de goias|c[âa]mpus (cidade de )?goias|vilaboens\w*|buenolandia|calc(i|i[l])landia|aguas de sao joao|colonia de uva|rio vermelho de goias|cine teatro sao joaquim|museu das bandeiras|feira vila boa de ler|vilaboa de ler|serra dourada na cidade)\b/.test(s)||
 (source==='nova'&&/\b(jornal nova fogareu|antiga capital|teatro sao joaquim|arraial do joao francisco)\b/.test(s));
}
function goNewsAutoTopics(s){
 const n=goNewsNorm(s);
 return [/(livr|literat|poes|sara[uú]|cordel|leitura|leodegaria|cora coralina)/,/(museu|patrimon|restaur|tomb|memori|process|igreja|histori)/,/(escol|univers|\bufg\b|\bueg\b|\bifg\b|educa|oficina|estudan)/,/(teatro|cinema|mostra|filme|exposic|musica|espetacul|concerto|coral|arte|show)/,/(gastronom|turis|criativ|artesan|trabalho|feira|festival|filme|design|comerc)/,/(comunida|bairro|distrito|morador|conselho|assembleia|saude|mobilid)/].flatMap((re,i)=>re.test(n)?[goNewsTopics[i]]:[]);
}
function goNewsDecode(s){
 return String(s??'').replace(/<[^>]*>/g,'').replace(/&(#x[0-9a-f]+|#\d+|amp|quot|apos|lt|gt|nbsp|ndash|mdash|lsquo|rsquo|ldquo|rdquo|hellip);/gi,(m,k)=>{
  if(k.startsWith('#')){const n=k[1].toLowerCase()==='x'?parseInt(k.slice(2),16):Number(k.slice(1));return Number.isInteger(n)&&n>31&&n<=0x10ffff&&!(n>=0xd800&&n<=0xdfff)?String.fromCodePoint(n):'';}
  return {amp:'&',quot:'"',apos:"'",lt:'<',gt:'>',nbsp:' ',ndash:'–',mdash:'—',lsquo:'‘',rsquo:'’',ldquo:'“',rdquo:'”',hellip:'…'}[k.toLowerCase()]||m;
 }).trim().slice(0,261);
}
async function goNewsPoll(source,config,signal){
 const [base,search,hosts]=config;
 const params=new URLSearchParams({per_page:'20',_fields:'date,link,title'});
 if(search)params.set('search',search);
 const res=await fetch(base+'?'+params,{signal,credentials:'omit',referrerPolicy:'no-referrer',headers:{Accept:'application/json'}});
 if(!res.ok)throw Error(String(res.status));
 const data=await res.json();if(!Array.isArray(data))throw Error('feed');
 const today=new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Sao_Paulo'}).format(new Date());
 const min=new Date(Date.now()-40*864e5).toISOString().slice(0,10);
 return data.slice(0,20).flatMap(p=>{
  try{
   const url=new URL(p.link), title=goNewsDecode(p.title?.rendered),date=String(p.date??'').slice(0,10);
   if(url.protocol!=='https:'||url.username||url.password||!hosts.includes(url.hostname)||!/^\d{4}-\d{2}-\d{2}$/.test(date)||date<min||date>today||!title||!goNewsLocal(title,source))return [];
   // Agenda só promove itens com data do evento conferida na curadoria.
   const kind=/\/colunas-e-blogs\/|\/opiniao\//.test(url.pathname)?'opiniao':'noticia';
   return [{source,kind,date,title,body:'',url:url.href,topics:goNewsAutoTopics(title),auto:true}];
  }catch{return [];}
 });
}
function goNewsPage(target){
 const t=goNewsUI(), lang=localUI().html, routeSignal=experienceRouteSignal;
 const labelGroup=k=>t.groups[goNewsGroups.indexOf(k)],labelTopic=k=>t.topics[goNewsTopics.indexOf(k)];
 const S=goNewsSeed.map(([source,kind,date,title,body,url,topics])=>({source,kind,date,title,body,url:url||goNewsSources[source][2],topics,auto:false}));
 const state={tab:goNewsTabs.includes(target)?target:'all',source:'',theme:'',q:'',past:false,max:12};
 const today=new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Sao_Paulo'}).format(new Date());
 const df=new Intl.DateTimeFormat(lang,{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'});
 const fmt=d=>d?df.format(new Date(d+'T12:00:00Z')):'';
 const opt=(value,label)=>'<option value="'+esc(value)+'">'+esc(label)+'</option>';
 document.title=t.head+' | Goiás, Cidade da Literatura';
 main.innerHTML='<section class="go-news"><header class="go-news-hero"><div><p class="eyebrow">'+esc(t.portal)+'</p><h1>'+esc(t.head)+'</h1><p>'+esc(t.lead)+'</p></div><figure><img src="cine.webp" alt="Cine Teatro São Joaquim, Cidade de Goiás"><figcaption>'+goNewsLink('https://commons.wikimedia.org/wiki/File:Cine_Teatro_S%C3%A3o_Joaquim_(Cidade_de_Goi%C3%A1s,_Brasil)_0.jpg','Eugenio Hansen, OFS')+' · '+goNewsLink('https://creativecommons.org/licenses/by-sa/4.0/','CC BY-SA 4.0')+'</figcaption></figure></header><nav class="go-news-tabs" aria-label="'+esc(t.portal)+'">'+goNewsTabs.map((k,i)=>'<a href="#noticias'+(k==='all'?'':'/'+k)+'">'+esc(t.tab[i])+'</a>').join('')+'</nav><p class="go-news-note">'+esc(descLang==='pt'?t.sourceNote:t.original+' '+t.sourceNote)+'</p><div class="go-news-controls"><label>'+esc(t.search)+'<input id="gn-query" class="control" type="search" placeholder="'+esc(t.hint)+'"></label><label>'+esc(t.source)+'<select id="gn-source" class="control">'+opt('',t.all)+goNewsGroups.map(k=>'<optgroup label="'+esc(labelGroup(k))+'">'+Object.entries(goNewsSources).filter(([,v])=>v[1]===k).map(([id,v])=>opt(id,v[0])).join('')+'</optgroup>').join('')+'</select></label><label>'+esc(t.theme)+'<select class="control" id="gn-theme">'+opt('',t.allTopics)+goNewsTopics.map(k=>opt(k,labelTopic(k))).join('')+'</select></label><button class="btn" type="button" id="gn-clear">'+esc(t.clear)+'</button></div><div class="go-news-tools"><button class="btn" type="button" id="gn-refresh">'+esc(t.refresh)+'</button><label id="gn-past-box" hidden><input id="gn-past" type="checkbox"> '+esc(t.past)+'</label><span id="gn-status" role="status"></span></div><p id="gn-count" aria-live="polite"></p><div id="gn-results"></div><button class="btn" id="gn-more" type="button" hidden>'+esc(t.more)+'</button></section>';
 const get=id=>document.getElementById('gn-'+id);
 const region=get('results');
 main.querySelectorAll('.go-news-tabs a').forEach(a=>{if(a.hash==='#noticias'+(state.tab==='all'?'':'/'+state.tab))a.setAttribute('aria-current','page');});
 function card(x,highlight=false){
  return '<article lang="pt-BR" class="go-news-card'+(highlight?' go-news-highlight':'')+'"><div class="go-news-meta"><span>'+esc(t.types[goNewsType.indexOf(x.kind)])+'</span>'+(highlight?'<span>'+esc(t.pin)+'</span>':'')+(x.date?'<time datetime="'+esc(x.date)+'">'+esc(fmt(x.date))+'</time>':'')+(x.auto?'<span class="gn-auto" lang="'+lang+'">'+esc(t.live)+'</span>':'')+'</div><h2>'+esc(x.title)+'</h2><div class="go-news-origin">'+esc(goNewsSources[x.source][0])+'</div>'+(x.body?'<p>'+esc(x.body)+'</p>':'')+'<div class="go-news-tags">'+x.topics.map(k=>'<button type="button" data-go-news-topic="'+k+'" lang="'+lang+'">'+esc(labelTopic(k))+'</button>').join('')+'</div><div class="go-news-out" lang="'+lang+'">'+goNewsLink(x.url,x.kind==='evento'||x.kind==='guia'?t.visit:t.open)+'</div></article>';
 }
 function render(){
  get('past-box').hidden=state.tab!=='events';
  const sources=state.tab==='sources';
  region.className=sources?'go-news-directory':'go-news-grid';
  get('query').closest('.go-news-controls').hidden=sources;
  get('refresh').closest('.go-news-tools').hidden=sources;
  if(sources){
   get('count').textContent='';get('more').hidden=true;
   region.innerHTML=goNewsGroups.map(k=>'<section><h2>'+esc(labelGroup(k))+'</h2><ul>'+Object.values(goNewsSources).filter(v=>v[1]===k).map(v=>'<li>'+goNewsLink(v[2],v[0])+'</li>').join('')+'</ul></section>').join('');return;
  }
  const keys=new Set(S.filter(x=>x.kind!=='evento').map(x=>goNewsKey(x.url)));
  const q=goNewsNorm(state.q.trim());
  const rows=[...S,...goNewsCache.items.filter(x=>!keys.has(goNewsKey(x.url)))].filter(x=>
   (!state.source||x.source===state.source)&&(!state.theme||x.topics.includes(state.theme))&&
   (!q||q.split(/\s+/).every(word=>goNewsNorm([x.title,x.body,goNewsSources[x.source][0],x.topics.map(labelTopic).join(' ')].join(' ')).includes(word)))&&
   (state.tab==='news'?['noticia','opiniao'].includes(x.kind):state.tab==='events'?x.kind==='evento':state.tab==='guides'?x.kind==='guia':true)&&
   (x.kind!=='evento'||state.past||x.date>=today)
  ).sort((a,b)=>state.tab==='events'?a.date.localeCompare(b.date):(b.kind==='evento'?0:1)-(a.kind==='evento'?0:1)||String(b.date||'').localeCompare(String(a.date||'')));
  get('count').textContent=rows.length+' '+t.count;
  get('more').hidden=rows.length<=state.max;
  if(!rows.length){region.innerHTML='<p class="go-news-empty">'+esc(t.empty)+'</p>';return;}
  region.innerHTML=rows.slice(0,state.max).map((x,i)=>card(x,i===0&&!q&&!state.theme&&!state.source&&state.tab==='all')).join('');
 }
 const reset=()=>{state.q='';state.source='';state.theme='';state.past=false;state.max=12;get('query').value='';get('source').value='';get('theme').value='';get('past').checked=false;render();};
 for(const [id,key,e] of [['query','q','input'],['source','source','change'],['theme','theme','change'],['past','past','change']]){
  get(id).addEventListener(e,ev=>{state[key]=key==='past'?ev.target.checked:ev.target.value;state.max=12;render();});
 }
 get('clear').addEventListener('click',reset);
 get('more').addEventListener('click',()=>{const at=state.max;state.max+=12;render();const item=region.children[at];if(item){item.tabIndex=-1;item.focus();}});
 region.addEventListener('click',e=>{const b=e.target.closest('[data-go-news-topic]');if(!b)return;state.theme=b.dataset.goNewsTopic;state.max=12;get('theme').value=state.theme;render();get('theme').focus();});
 const entries=Object.entries(goNewsFeeds);
 function status(){get('status').textContent=goNewsCache.ok===0?t.none:goNewsCache.ok<entries.length?t.partial:t.ok;}
 async function refresh(force=false){
  if(state.tab==='sources')return;
  if(!force&&Date.now()-goNewsCache.when<5*60000){status();return;}
  get('refresh').disabled=true;get('status').textContent=t.check;
  const ctl=new AbortController(), cancel=()=>ctl.abort(),timer=setTimeout(cancel,6500);
  routeSignal.addEventListener('abort',cancel,{once:true});
  const res=await Promise.allSettled(entries.map(([src,config])=>goNewsPoll(src,config,ctl.signal)));
  clearTimeout(timer);routeSignal.removeEventListener('abort',cancel);
  if(routeSignal.aborted)return;
  const ok=res.filter(r=>r.status==='fulfilled').length;
  const next=new Map((ok===0?goNewsCache.items:goNewsCache.items.filter(x=>res[entries.findIndex(([src])=>src===x.source)]?.status!=='fulfilled')).map(x=>[goNewsKey(x.url),x]));
  res.flatMap(r=>r.status==='fulfilled'?r.value:[]).forEach(x=>next.set(goNewsKey(x.url),x));
  goNewsCache={items:[...next.values()],ok,when:Date.now()};
  get('refresh').disabled=false;status();render();
 }
 render();void refresh();
}
