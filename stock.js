/* Stock book engine. Rules: gov.uk/vat-margin-schemes (keeping records, VAT return). */
(function(root){
function r2(x){return Math.round((x+Number.EPSILON)*100)/100}
function iso(d){return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
function day(s){var p=s.split('-');return new Date(+p[0],p[1]-1,+p[2])}
/* stagger 0: Mar Jun Sep Dec, 1: Jan Apr Jul Oct, 2: Feb May Aug Nov (month in which the quarter ends) */
function quarter(d,st){var m=d.getMonth(),e=m;while(((e-2-st)%3+3)%3)e++;var a=new Date(d.getFullYear(),e-2,1),z=new Date(d.getFullYear(),e+1,0);return[iso(a),iso(z)]}
function calc(i){
 if(!i.sold||i.paid==null||i.price==null)return null;
 var margin=r2(i.price-i.paid),vat=i.vatIn?r2(i.price/6):margin>0?r2(margin/6):0;
 return{margin:margin,vat:vat,left:r2(margin-vat-(i.work||0))}}
function report(L,q){
 var o={stock:0,money:0,missing:0,margin:0,vat:0,sales:0,bought:0,rows:[],box1:0,box6:0,box7:0};
 L.forEach(function(i){
  if(!i.sold){o.stock++;if(i.paid==null)o.missing++;else o.money+=i.paid}
  if(i.bought&&i.paid!=null&&!i.vatIn&&i.bought>=q[0]&&i.bought<=q[1])o.bought+=i.paid;
  if(i.sold&&i.sold>=q[0]&&i.sold<=q[1]){var c=calc(i);if(c){o.rows.push(i);o.margin+=c.margin;o.vat+=c.vat;o.sales+=i.price}}});
 o.money=r2(o.money);o.margin=r2(o.margin);o.vat=r2(o.vat);o.box1=o.vat;o.box6=r2(o.sales-o.vat);o.box7=r2(o.bought);return o}
function csv(L){
 var H=['Stock number','Description','Date of purchase','Purchase invoice number','Name of seller','Address of seller','Purchase price','Date of sale','Sales invoice number','Name of buyer','Address of buyer','Selling price','Margin on sale','VAT due','Scheme','Repairs (not in the margin)'];
 function c(v){v=v==null?'':String(v);if(/^[=+\-@\t\r]/.test(v)&&isNaN(v))v="'"+v;return /[",\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v}
 return '\ufeff'+[H].concat(L.map(function(i){var k=calc(i);return[i.n,i.t,i.bought,i.pinv,i.from,i.fromAd,i.paid,i.sold,i.sinv,i.to,i.toAd,i.sold?i.price:'',k&&k.margin,k&&k.vat,i.vatIn?'Normal VAT':'Margin scheme',i.work]})).map(function(l){return l.map(c).join(',')}).join('\r\n')}
var GONE=[5993,6459,6642,6235];
function ago(n,floor){var d=new Date();d.setDate(d.getDate()-n);var s=iso(d);return floor&&s<floor?floor:s}
function examples(st){
 var q=quarter(new Date(),st)[0],E={};
 [[6261,212,1800],[6264,171,2900],[6275,96,2650],[6321,140,7200],[6305,64,3300],[7656,51,1700],[7301,120,3400],[7598,38,1500],[6693,77,4800],[6996,20,2300]].forEach(function(x,i){E[x[0]]={bought:ago(x[1]),from:'Example seller '+(i+1),fromAd:'Example address',paid:x[2],pinv:'P'+(101+i),eg:1}});
 [[5993,150,190,34,425],[6459,133,480,22,895],[6642,118,610,11,1250],[6235,90,140,3,120]].forEach(function(x,i){E[x[0]]={bought:ago(x[1]),from:'Example seller '+(i+11),fromAd:'Example address',paid:x[2],pinv:'P'+(111+i),sold:ago(x[3],q),to:'Example buyer '+(i+1),toAd:'Example address',price:x[4],sinv:'S'+(201+i),kind:'a',eg:1}});
 E[6642].work=85;return E}
function list(b){
 var E=b.ex?examples(b.st||0):{},P={};(root.PIECES||[]).forEach(function(p){P[p.n]=p});
 return b.list.map(function(p){var o={},k,s=P[p.n];if(s){o.d=s.d;o.s=s.s}for(k in p)o[k]=p[k];o.ask=p.p;o.sold=p.sold||(p.x?'x':'');if(!p.k&&E[p.n])for(k in E[p.n])o[k]=E[p.n][k];return o})
 .filter(function(o){return o.k||b.ex||GONE.indexOf(o.n)<0}).sort(function(a,b){return b.n-a.n})}
root.Stock={r2:r2,iso:iso,day:day,quarter:quarter,calc:calc,report:report,csv:csv,list:list};
if(typeof module!='undefined')module.exports=root.Stock;
})(typeof window!='undefined'?window:globalThis);
