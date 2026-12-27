(function(){
function e(x){return String(x==null?'':x).replace(/[&<>"']/g,function(c){return'&#'+c.charCodeAt(0)+';'})}
function gbp(x){return(x<0?'\u2212':'')+'\u00a3'+Math.abs(x).toLocaleString('en-GB',{minimumFractionDigits:x%1?2:0,maximumFractionDigits:2})}
function src(o,big){return o.ph?e(o.ph):o.q===0?'icone.png':(big?'f/':'p/')+(+o.n)+'.webp'}
window.Loja={e:e,gbp:gbp,src:src};
var NOVO=null;
function card(o){return'<a class="pc'+(o.sold?' sold':'')+'" href="piece.html?n='+(+o.n)+'"><div class="im"><img loading="lazy" src="'+src(o)+'" alt="'+e(o.t)+'"></div><div class="et">'+(o.m&&o.c=='longcase'?'<b>'+e(o.m)+'</b><i>'+e(o.w)+'</i>':'<b>'+e(o.t.replace(/^An? /,'').replace(/ - (\w+ Available) -/i,', $1'))+'</b>')+'<i>Stock No. '+(+o.n)+'</i><strong>'+(o.sold?'Sold':o.ask?gbp(o.ask):'Ask for price')+'</strong></div></a>'}
function mostra(b){
var L=Stock.list(b);
document.querySelectorAll('[data-pick]').forEach(function(d){var P=d.dataset.pick.split(',').map(Number),A=L.filter(function(o){return P.indexOf(o.n)>=0&&!o.sold}).sort(function(a,b){return P.indexOf(a.n)-P.indexOf(b.n)});L.forEach(function(o){if(A.length<6&&o.c=='longcase'&&!o.sold&&A.indexOf(o)<0)A.push(o)});d.innerHTML=A.map(card).join('')});
document.querySelectorAll('[data-new]').forEach(function(d){d.innerHTML=L.filter(function(o){return!o.sold}).slice(0,6).map(card).join('')});
document.querySelectorAll('[data-cat]').forEach(function(d){var A=L.filter(function(o){return o.c==d.dataset.cat}).sort(function(a,b){return(a.sold?1:0)-(b.sold?1:0)||b.n-a.n});d.innerHTML=A.map(card).join('');var k=document.querySelector('[data-num="'+d.dataset.cat+'"]');if(k)k.textContent=A.filter(function(o){return!o.sold}).length});
document.querySelectorAll('[data-total]').forEach(function(d){d.textContent=L.filter(function(o){return!o.sold}).length});
var f=document.getElementById('ficha');if(f){var n=+new URLSearchParams(location.search).get('n')||6321,o=L.filter(function(x){return x.n===n})[0];
if(!o){f.className='';f.innerHTML='<div class="tx"><h1>That piece is no longer listed</h1><p>See the <a href="clocks.html">clocks</a> or the <a href="furniture.html">furniture</a> that is here now.</p></div>'}
else{var F='';for(var i=2;i<=(o.ph?0:o.q||1);i++)F+='<button class="g" aria-label="Open photo '+i+'"><img loading="lazy" src="f/'+n+'-'+i+'.webp" alt="'+e(o.t)+', photo '+i+'"></button>';
document.title=o.t+' | Corner Farm Antiques';f.className='ficha';f.innerHTML='<div class="im"><button class="g" aria-label="Open photo: '+e(o.t)+'"><img src="'+src(o,1)+'" alt="'+e(o.t)+'"></button>'+(F?'<div class="mais">'+F+'</div>':'')+'</div><div class="tx"><h1>'+e(o.t)+'</h1><p class="pre">'+(o.sold?'Sold':o.ask?gbp(o.ask):'Ask for the price')+'</p><dl><dt>Stock No.</dt><dd>'+n+'</dd>'+(o.s?'<dt>Size</dt><dd>'+e(o.s)+'</dd>':'')+'</dl>'+(o.d?'<p>'+e(o.d)+'</p>':'')+(o.sold?'<p><a href="clocks.html">See what is in stock</a></p>':(o.ask>400?'<p>Free delivery within England and Wales, in our own vehicles.</p>':'')+'<div class="bts"><a class="bt" href="mailto:cornerfarmantiques@btopenworld.com?subject='+encodeURIComponent('Stock No. '+n+', '+o.t)+'">Email about this piece</a><a class="bt b2" href="tel:+441952691543">Ring 01952 691543</a></div>')+'</div>'}}
filtra()}
var q=document.getElementById('busca');
function filtra(){if(!q)return;var v=q.value.trim().toLowerCase().split(/\s+/).filter(Boolean),t=0;document.querySelectorAll('[data-cat]').forEach(function(d){var k=0;d.querySelectorAll('.pc').forEach(function(p){var s=p.textContent.toLowerCase()+' '+p.querySelector('img').alt.toLowerCase(),ok=v.every(function(x){return s.indexOf(x)>=0});p.hidden=!ok;if(ok)k++});t+=k;d.closest('.tr').hidden=!k});var a=document.getElementById('achou');if(a)a.textContent=v.length?(t?t+(t==1?' piece':' pieces')+' found':'Nothing here matches. Try a shorter word, or ring us: not everything is online.'):''}
if(q)q.addEventListener('input',filtra);
var p=document.querySelector('.prop');if(p)p.insertAdjacentHTML('beforeend',' The <a href="stockbook.html">stock book</a> is the private half: mark a piece as sold there and it shows as sold here.');
if(document.body.classList.contains('lv'))return;
var base={ex:true,list:PIECES.concat(GONE)},ass='';mostra(base);
function busca(){Banco.shop().then(function(b){var s=JSON.stringify(b);if(b&&b.list&&s!=ass){ass=s;mostra(b)}document.body.dataset.banco='ok'}).catch(function(){document.body.dataset.banco='fora'})}
busca();document.addEventListener('visibilitychange',function(){if(!document.hidden)busca()});
})();
