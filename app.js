'use strict';
const main=document.getElementById('main');
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=x=>String(x).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const match=(q,s)=>norm(q).trim().split(/\s+/).every(t=>norm(s).includes(t));
const idChapter=id=>Number(String(id).split('.')[0]);
const href=(url,title)=>'<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(title)+'</a>';
function creditosPage(){
 main.innerHTML='<header class="scene-head"><p class="eyebrow">AUTORIA E REUTILIZAÇÃO</p><h1>Créditos de imagem</h1><p>Créditos e licenças das fotografias utilizadas neste portal. Consulte o original para verificar as condições de reutilização.</p></header><div class="credit-grid">'+Object.keys(goFiles).map(k=>goPhoto(k)).join('')+'</div>';
}
let experienceRouteSignal, experienceRouteController;
function showPage(keepFocus=false){
 const routes={inicio:descLang==='pt'?explorarPage:homeInternacional,descubra:descobrirPage,noticias:goNewsPage,rede:redePage,mapa:mapaPage,jogos:window.jogosPage,aprender:aprenderPage,vestibular:vestibularPage,patrimonio:patrimonioPage,pesquisas:pesquisasPage,ods:odsPage,visitar:visitarPage,leitura:leituraPage,terra:descFeiraPage,campanha:campanhaPage,entregas:entregasPage,creditos:creditosPage,imagens:acervoVisualPage};
 let [route,target]=location.hash.slice(1).split('/');if(!Object.prototype.hasOwnProperty.call(routes,route))route='inicio';
 document.querySelectorAll('#nav a').forEach(a=>{if(a.hash==='#'+(route==='rede'&&target==='mapa-mundi'?'rede/mapa-mundi':route==='terra'?'descubra':route==='leitura'?'visitar':['vestibular','patrimonio','pesquisas'].includes(route)?'aprender':route))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
 experienceRouteController?.abort();experienceRouteController=new AbortController();experienceRouteSignal=experienceRouteController.signal;
 document.title='Goiás, Cidade da Literatura | '+localUI().routes;
 if(!keepFocus)scrollTo(0,0);routes[route](target);
 if(route==='inicio'&&!target){if(descLang==='pt')main.insertAdjacentHTML('beforeend',descPortal());main.insertAdjacentHTML('beforeend',redeTeaser()+goNewsTeaser());}
 if(route==='campanha')main.insertAdjacentHTML('beforeend',redeTeaser());
 if(!keepFocus&&(!target||(route==='rede'&&target==='mapa-mundi'))&&location.hash)main.focus({preventScroll:true});
}
window.addEventListener('hashchange',()=>{if(location.hash==='#main'){main.focus();return;}showPage();});descChrome();showPage();
