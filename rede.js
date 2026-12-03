'use strict';
const redeData=()=>redeCopy[descLang]||redeCopy.pt;
const redeExtra=()=>redeExtras[descLang]||redeExtras.pt;
function redeChrome(){
 document.querySelector('#nav a[href="#rede"]').textContent=redeData().nav;
 document.querySelector('#nav a[href="#rede/mapa-mundi"]').textContent=uccI18n().title;
}
function redeLink(id){
 return href(redeResources[id],redeData().resources[Object.keys(redeResources).indexOf(id)]);
}
function redeLinks(keys){
 const obj=redeData();
 return '<div class="go-refs rede-refs">'+keys.map(k=>'<a href="'+redeLocalLinks[k]+'">'+esc(obj.localNames[k])+'</a>').join('')+'</div>';
}
function redeTabs(active){
 const u=redeData();
 return '<nav class="rede-tabs" aria-label="'+esc(u.layers)+'">'+redeLayers.map((k,i)=>'<a href="#rede/'+k+'"'+(active===k?' aria-current="page"':'')+'><span class="rede-mark" aria-hidden="true"></span>'+esc(u.layer[i][0])+'</a>').join('')+'</nav>';
}
function redeCityCards(key,index){
 const u=redeData(), texts=u.layer[index][7];
 return '<div class="rede-cities">'+redeCities[key].map(([city,slug,field,year,url,program],i)=>'<article class="rede-city"><p class="eyebrow">'+esc(u.fields[field])+' · '+year+'</p><h3>'+esc(city)+'</h3><p>'+esc(texts[i])+'</p><div class="go-refs">'+href('https://www.unesco.org/en/creative-cities/'+slug,u.profile)+(url?href(url,program):'')+'</div></article>').join('')+'</div>';
}
function redeTrade(a,b){
 const u=redeData();
 return '<div class="rede-trade"><article><span class="rede-stitch" aria-hidden="true">↙</span><h3>'+esc(u.gain)+'</h3><p>'+esc(a)+'</p></article><article><span class="rede-stitch" aria-hidden="true">↗</span><h3>'+esc(u.offer)+'</h3><p>'+esc(b)+'</p></article></div>';
}
function redePage(target){
 if(target==='mapa-mundi'){uccPage();return;}
 const u=redeData(), ex=redeExtra(), n=redeLayers.indexOf(target);
 document.title=u.title+' | Goiás';
 if(n<0){
  main.innerHTML='<div class="rede"><header class="rede-hero"><div><p class="eyebrow">'+esc(u.kicker)+'</p><h1>'+esc(u.title)+'</h1><p>'+esc(u.intro)+'</p></div><figure><img src="panorama.webp" alt="'+esc(ex[3])+'" fetchpriority="high"><figcaption>Pablo Regino / MTur · '+href(goFiles.panorama[3],localUI().original)+'</figcaption></figure></header><section class="rede-doors"><a class="site-btn ucc-existing-link" href="#rede/mapa-mundi">'+esc(uccI18n().title)+'</a><h2>'+esc(u.layers)+'</h2><div class="rede-door-grid">'+redeLayers.map((key,i)=>'<a href="#rede/'+key+'"><span class="rede-mark" aria-hidden="true"></span><span><strong>'+esc(u.layer[i][0])+'</strong><small>'+esc(u.layer[i][1])+'</small></span></a>').join('')+'</div></section><section class="rede-body"><div class="rede-about"><h2>'+esc(u.about)+'</h2><p>'+esc(u.mission)+'</p><p class="rede-status">'+esc(u.status)+'</p><div class="go-refs">'+['mission','list','map','worldbook'].map(redeLink).join('')+href(redeResources.heritage,ex[0])+'</div></div><h2>'+esc(u.what)+'</h2>'+redeTrade(u.gainAll,u.offerAll)+'<p class="rede-duty">'+esc(u.duty)+'</p><div class="go-refs">'+redeLink('reports')+redeLink('call')+'</div>'+redeLinks(['feira','livros','bairro','campanha','dossie'])+'</section></div>';
  return;
 }
 const [name,sub,msg,gain,offer,idea,locals]=u.layer[n];
 const refs=n===0?redeLink('lit'):n===1?redeLink('br')+href(redeResources.brCities,ex[1]):n===2?redeLink('map'):redeLink('south');
 main.innerHTML='<div class="rede"><div class="rede-crumb"><a href="#rede">'+esc(u.back)+'</a></div><header class="rede-section-head accent-'+n+'"><p class="eyebrow">'+esc(u.nav)+'</p><h1>'+esc(name)+'</h1><p>'+esc(msg)+'</p></header>'+redeTabs(target)+'<section class="rede-body"><h2>'+esc(u.what)+'</h2>'+redeTrade(gain,offer)+'<article class="rede-project"><div><p class="eyebrow">'+esc(u.pilot)+'</p><p>'+esc(idea)+'</p><small>'+esc(u.partner)+'</small></div></article><h2>'+esc(u.cases)+'</h2><p class="rede-help">'+esc(u.featured)+'</p>'+redeCityCards(target,n)+(n===1?'<aside class="rede-case">'+esc(ex[2])+'</aside>':'')+'<div class="go-refs">'+refs+'</div><section class="rede-trails"><h2>'+esc(u.local)+'</h2>'+redeLinks(locals)+'</section></section></div>';
}
function redeTeaser(){
 const u=redeData();
 return '<aside class="rede-teaser"><div><p class="eyebrow">'+esc(u.kicker)+'</p><h2>'+esc(u.title)+'</h2></div><a class="site-btn" href="#rede">'+esc(u.layers)+'</a></aside>';
}
