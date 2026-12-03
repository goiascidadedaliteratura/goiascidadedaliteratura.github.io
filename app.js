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
function showPage(){
 const routes={inicio:explorarPage,mapa:mapaPage,jogos:window.jogosPage,aprender:aprenderPage,vestibular:vestibularPage,patrimonio:patrimonioPage,pesquisas:pesquisasPage,ods:odsPage,visitar:visitarPage,leitura:leituraPage,terra:terraPage,campanha:campanhaPage,entregas:entregasPage,creditos:creditosPage,imagens:acervoVisualPage};
 let [route,target]=location.hash.slice(1).split('/');if(!Object.prototype.hasOwnProperty.call(routes,route))route='inicio';
 document.querySelectorAll('#nav a').forEach(a=>{if(a.hash==='#'+(route==='terra'?'inicio':route==='leitura'?'visitar':['vestibular','patrimonio','pesquisas'].includes(route)?'aprender':route))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
 experienceRouteController?.abort();experienceRouteController=new AbortController();experienceRouteSignal=experienceRouteController.signal;
 scrollTo(0,0);routes[route](target);
 if(!target&&location.hash)main.focus({preventScroll:true});
}
window.addEventListener('hashchange',()=>{if(location.hash==='#main'){main.focus();return;}showPage();});showPage();
