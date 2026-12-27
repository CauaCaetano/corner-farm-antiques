/* Talks to the shop's database. The key below is the public one: it can only call the functions the shop allows. */
(function(){
var U='https://yihnfzwtkqdfnwziutqa.supabase.co/',K='sb_publishable_nrMgwLCtiojWE-yWMeZK7g_iinpfY_5',SHOP='corner-farm-antiques',T='cfa-session';
function rpc(f,b,ms){var c=new AbortController(),t=setTimeout(function(){c.abort()},ms||15000);return fetch(U+'rest/v1/rpc/'+f,{method:'POST',headers:{apikey:K,'content-type':'application/json'},body:JSON.stringify(b),signal:c.signal}).then(function(r){return r.text().then(function(x){var j=null;try{j=x?JSON.parse(x):null}catch(e){}if(!r.ok){var e=new Error(j&&j.message||'offline');e.out=/signed out/.test(e.message);throw e}return j})}).finally(function(){clearTimeout(t)})}
function tok(){try{return localStorage.getItem(T)||''}catch(e){return''}}
function set(v){try{v?localStorage.setItem(T,v):localStorage.removeItem(T)}catch(e){}}
window.Banco={shop:function(){return rpc('atq_public',{p_shop:SHOP},9000)},login:function(p){return rpc('atq_login',{p_shop:SHOP,p_pass:p}).then(function(r){if(r&&r.length==64){set(r);return'ok'}return r})},
logout:function(){var t=tok();set('');return rpc('atq_logout',{p_token:t}).catch(function(){})},tok:tok,forget:function(){set('')},book:function(){return rpc('atq_book',{p_token:tok()})},save:function(n,novo,p){return rpc('atq_save',{p_token:tok(),p_n:n,p_new:novo,p:p})},settings:function(p){return rpc('atq_settings',{p_token:tok(),p:p})},reset:function(){return rpc('atq_reset',{p_token:tok()})},password:function(a,b){return rpc('atq_password',{p_token:tok(),p_old:a,p_new:b})},
photo:function(blob){return fetch(U+'functions/v1/atq-photo',{method:'POST',headers:{'x-book':tok(),'content-type':'image/jpeg',apikey:K},body:blob}).then(function(r){return r.json().then(function(j){if(!j.url){var e=new Error(j.error);e.out=r.status==401;throw e}return j.url})})}};
})();
