(function(){
var q=function(s){return [].slice.call(document.querySelectorAll(s))};document.documentElement.classList.add('js');
var b=document.querySelector('.menu-btn'),m=document.getElementById('menu');
function menu(o){if(o)m.style.paddingTop=(document.querySelector('.hdr').getBoundingClientRect().bottom+10)+'px';m.hidden=!o;b.setAttribute('aria-expanded',o);b.textContent=o?'Close':'Menu';document.body.style.overflow=o?'hidden':''}
b.addEventListener('click',function(){menu(m.hidden)});addEventListener('keydown',function(e){if(e.key==='Escape'&&!m.hidden){menu(false);b.focus()}});
// dated lines hide themselves once the day is over, Singapore time
var today=new Date(Date.now()+8*3600e3).toISOString().slice(0,10);q('[data-until]').forEach(function(e){if(today>e.dataset.until)e.hidden=true});
// the bottom bar waits until the first screen's button has gone
var h=document.querySelector('.when .btn'),k=document.querySelector('.dock');function bar(){k.classList.toggle('away',h.getBoundingClientRect().bottom>60)}
if(h){addEventListener('scroll',bar,{passive:true});bar()}
// the chairs: 24 circles of 12 to 19, 384 in all
var st=document.querySelector('.stage');if(!st)return;
var svg=st.querySelector('.floor'),NS='http://www.w3.org/2000/svg',SIZE=[16,13,18,15,19,12,17,18],chairs=[],beds=[],at='circles';
function rect(p,c,x,y,w,hh,r){var e=document.createElementNS(NS,'rect');e.setAttribute('class',c);e.setAttribute('x',x);e.setAttribute('y',y);e.setAttribute('width',w);e.setAttribute('height',hh);e.setAttribute('rx',r);p.appendChild(e);return e}
var front=rect(svg,'front',0,3,10,16,8);
for(var i=0;i<24;i++)for(var j=0;j<SIZE[i%8];j++){var g=document.createElementNS(NS,'g');rect(g,'bk',-8,4.5,16,4.5,2);rect(g,'st',-7,-8,14,11.5,3);g.style.transitionDelay=(i*12+j*6)+'ms';svg.appendChild(g);chairs.push({g:g,i:i,j:j,n:SIZE[i%8]})}
for(i=0;i<15;i++){g=document.createElementNS(NS,'g');g.setAttribute('class','bedg');rect(g,'bed',-34,-20,68,40,7);rect(g,'pil',-29,-15,14,30,5);svg.appendChild(g);beds.push(g)}
function put(g,x,y,r,s){g.style.transform='translate('+x.toFixed(1)+'px,'+y.toFixed(1)+'px) rotate('+r.toFixed(1)+'deg) scale('+s.toFixed(3)+')'}
function lay(){
  var W=svg.getBoundingClientRect().width;if(!W)return;
  var small=W<700,cols=small?4:8,rows=24/cols,cw=W/cols,ch=small?Math.max(cw,82):Math.min(cw,168),H=ch*rows,s=small?.46:Math.min(cw/170,.95);
  svg.setAttribute('viewBox','0 0 '+W+' '+H);svg.style.height=H+'px';
  var per=small?16:32,nr=384/per,aisle=small?16:46,sx=(W-aisle)/per,sy=(H-40)/nr;
  front.setAttribute('x',W*.3);front.setAttribute('width',W*.4);
  chairs.forEach(function(c,n){
    if(at==='circles'){var t=2*Math.PI*c.j/c.n,r=Math.min(cw,ch)*(.27+.008*c.n);put(c.g,(c.i%cols+.5)*cw+r*Math.sin(t),(Math.floor(c.i/cols)+.5)*ch-r*Math.cos(t),c.j*360/c.n+180,s)}
    else if(at==='rows'){var x=n%per;put(c.g,(x+.5)*sx+(x>=per/2?aisle:0),40+(Math.floor(n/per)+.5)*sy,0,Math.min(sx/22,sy/24))}
    else{var q2=small?12:24,ps=384/q2;put(c.g,(Math.floor(n/ps)+.5)*(W/q2),H-12-(n%ps)*(small?1.8:3.4),0,small?.9:1.3)}
  });
  var bc=small?3:5,bw=W/bc,top=H-(small?90:90),bh=top/(15/bc);beds.forEach(function(g,n){put(g,(n%bc+.5)*bw,(Math.floor(n/bc)+.5)*bh,0,Math.min(bw/100,bh/62))});
}
function go(k){at=k;st.dataset.at=k;q('.tabs button').forEach(function(e){e.setAttribute('aria-pressed',e.dataset.go===k)});q('.say').forEach(function(e){e.hidden=e.dataset.say!==k});lay()}
q('.tabs button').forEach(function(e){e.addEventListener('click',function(){go(e.dataset.go)})});go('circles');addEventListener('resize',lay);
})();

/* Feedback mode, for Hwee Heng only. Open any page with ?feedback at the end of the link. Notes stay in this browser. */
(function(){
var KEY='hhfb:'+location.host,ON='hhfb-on';
try{if(/[?&]feedback\b/.test(location.search))sessionStorage.setItem(ON,'1');if(!sessionStorage.getItem(ON))return;}catch(e){return;}
var pg=location.pathname.split('/').pop()||'index.html',site=(document.title.split('|').pop()||location.host).trim();
function load(){try{return JSON.parse(localStorage.getItem(KEY))||[]}catch(e){return[]}}
function save(a){localStorage.setItem(KEY,JSON.stringify(a))}
var host=document.createElement('div');host.id='hhfb';host.style.cssText='position:absolute;left:0;top:0;width:0;height:0;z-index:2147483000';document.body.appendChild(host);
var r=host.attachShadow({mode:'open'});
r.innerHTML='<style>*{box-sizing:border-box;margin:0;font-family:-apple-system,"Segoe UI",Roboto,Arial,sans-serif;letter-spacing:0}[hidden]{display:none!important}button{font:600 16px/1.2 -apple-system,"Segoe UI",Arial,sans-serif;min-height:46px;padding:0 16px;border:0;border-radius:12px;cursor:pointer;background:#fff;color:#111}button.y{background:#ffd60a}button.d{background:#333;color:#fff}'
+'.bar{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(84px + env(safe-area-inset-bottom));display:flex;gap:6px;background:#111;padding:6px;border-radius:18px;box-shadow:0 10px 34px rgba(0,0,0,.4);white-space:nowrap}'
+'.box{position:fixed;left:50%;transform:translateX(-50%);top:calc(12px + env(safe-area-inset-top));width:min(460px,calc(100vw - 24px));max-height:76vh;overflow:auto;background:#111;color:#fff;border-radius:20px;padding:16px;box-shadow:0 14px 50px rgba(0,0,0,.5)}.box h2{font-size:17px;line-height:1.3}.box p{font-size:14px;line-height:1.4;color:#bbb;margin-top:4px;overflow-wrap:anywhere}'
+'textarea{display:block;width:100%;height:104px;margin-top:12px;border:0;border-radius:12px;padding:12px;font:16px/1.4 -apple-system,"Segoe UI",Arial,sans-serif;background:#fff;color:#111}.go{width:100%;margin-top:12px;background:#2f7fd9;color:#fff}.row{display:flex;gap:8px;margin-top:10px;flex-wrap:wrap}.row button{flex:1}'
+'.pin{position:absolute;width:32px;height:32px;min-height:0;padding:0;margin:-16px 0 0 -16px;border-radius:50% 50% 50% 4px;background:#ffd60a;color:#111;font-weight:700;font-size:15px;box-shadow:0 3px 10px rgba(0,0,0,.45);border:2px solid #111}'
+'.hl{position:absolute;border:3px solid #ffd60a;background:rgba(255,214,10,.16);border-radius:6px;pointer-events:none}ol{list-style:none;padding:0;margin-top:12px}li{border-top:1px solid #333;padding:10px 0;font-size:16px;line-height:1.4;display:flex;gap:10px;justify-content:space-between;align-items:center}li small{display:block;color:#aaa;font-size:13px}li button{min-height:44px;flex:none}</style>'
+'<div class="hl" hidden></div><div class="pins"></div><div class="box ed" hidden role="dialog" aria-label="Add feedback"><h2>What should change here?</h2><p class="wh"></p><button class="go" hidden></button><textarea aria-label="Your feedback"></textarea><div class="row"><button class="d can">Cancel</button><button class="d del" hidden>Delete</button><button class="y ok">Save</button></div></div>'
+'<div class="box ls" hidden role="dialog" aria-label="All feedback"><h2>Your feedback</h2><p class="st"></p><ol></ol><div class="row"><button class="d cl">Close</button><button class="d ex">Exit</button><button class="y cp">Copy all</button></div></div>'
+'<div class="bar"><button class="y md"></button><button class="al"></button></div>';
var $=function(s){return r.querySelector(s)},mode=true,cur=null,hit=null,pass=false;
function clean(t){return(t||'').replace(/\s+/g,' ').trim()}
function path(e){var a=[];while(e&&e!==document.body&&e.parentElement){a.unshift(e.tagName.toLowerCase()+':nth-child('+([].indexOf.call(e.parentElement.children,e)+1)+')');e=e.parentElement}return'body>'+a.join('>')}
function where(e){var t=clean(e.innerText).slice(0,70);if(!t){var i=e.tagName==='IMG'?e:e.querySelector&&e.querySelector('img');t=i?'photo: '+(i.alt||i.getAttribute('src')||''):e.tagName.toLowerCase()}
var s=e.closest('section,header,footer,aside,article'),h=s&&s.querySelector('h1,h2,h3'),n=h?clean(h.innerText).slice(0,60):'';return'"'+t+'"'+(n&&t.indexOf(n)<0?' in "'+n+'"':'')}
function put(el,b){var q=b.getBoundingClientRect();el.style.left=q.left+scrollX+'px';el.style.top=q.top+scrollY+'px';el.style.width=q.width+'px';el.style.height=q.height+'px'}
function draw(){var a=load(),p=$('.pins');p.innerHTML='';a.forEach(function(n,i){if(n.page!==pg)return;var e;try{e=document.querySelector(n.sel)}catch(x){}if(!e)return;var q=e.getBoundingClientRect();if(!q.width)return;
var b=document.createElement('button');b.className='pin';b.textContent=i+1;b.setAttribute('aria-label','Edit note '+(i+1));b.style.left=Math.max(18,Math.min(q.left+q.width*n.x,innerWidth-18))+scrollX+'px';b.style.top=q.top+q.height*n.y+scrollY+'px';b.onclick=function(){edit(i)};p.appendChild(b)});
p.hidden=!mode;$('.md').textContent=mode?'Comment: on':'Comment: off';$('.md').className=(mode?'y':'d')+' md';$('.al').textContent='Notes ('+a.length+')'}
function open(){$('.ls').hidden=true;$('.bar').hidden=true;$('.ed').hidden=false;$('.wh').textContent=cur.where;$('textarea').value=cur.note||'';$('.del').hidden=cur.i==null;var g=$('.go');g.hidden=!hit;if(hit)g.textContent=hit.tagName==='A'?'Open this link':'Press this button';else $('textarea').focus({preventScroll:true})}
function edit(i){hit=null;cur=Object.assign({i:i},load()[i]);open()}
function shut(){$('.ed').hidden=true;$('.hl').hidden=true;$('.bar').hidden=false;cur=null;hit=null;draw()}
addEventListener('click',function(ev){if(pass||ev.composedPath().indexOf(host)>-1||!mode)return;ev.preventDefault();ev.stopImmediatePropagation();if(cur)return;
var e=ev.target;if(!e||e.nodeType!==1||e===document.documentElement)return;var q=e.getBoundingClientRect();put($('.hl'),e);$('.hl').hidden=false;hit=e.closest('a[href],button,summary,label,input,select,video,[role=button],[onclick]');
cur={page:pg,sel:path(e),where:where(e),x:q.width?(ev.clientX-q.left)/q.width:.5,y:q.height?(ev.clientY-q.top)/q.height:.5,screen:innerWidth<760?'phone':'desktop'};open()},true);
$('.ok').onclick=function(){var t=$('textarea').value.trim();if(!t)return shut();var a=load();cur.note=t;var i=cur.i;delete cur.i;if(i==null)a.push(cur);else a[i]=cur;save(a);shut()};
$('.go').onclick=function(){var h=hit;shut();pass=true;try{h.click()}finally{pass=false}setTimeout(draw,400)};
$('.can').onclick=shut;$('.del').onclick=function(){var a=load();a.splice(cur.i,1);save(a);shut()};
$('.md').onclick=function(){mode=!mode;draw()};
function text(){return'Feedback for '+site+' ('+location.host+')\n'+load().map(function(n,i){return(i+1)+'. '+n.page+', '+n.screen+', '+n.where+'\n   '+n.note}).join('\n')}
function list(){var a=load(),o=$('ol');o.innerHTML='';$('.st').textContent=a.length?'Copy all, then paste it to Claude.':'No notes yet. Tap any spot on the page to add one.';
a.forEach(function(n,i){var l=document.createElement('li'),d=document.createElement('div'),s=document.createElement('small'),b=document.createElement('button');d.textContent=(i+1)+'. '+n.note;s.textContent=n.page+', '+n.where;d.appendChild(s);b.textContent='Edit';b.className='d';b.onclick=function(){edit(i)};l.appendChild(d);l.appendChild(b);o.appendChild(l)});$('.cp').textContent='Copy all';$('.cp').hidden=!a.length;$('.ls').hidden=false;$('.bar').hidden=true}
$('.al').onclick=list;$('.cl').onclick=function(){$('.ls').hidden=true;$('.bar').hidden=false};
$('.ex').onclick=function(){sessionStorage.removeItem(ON);location.href=location.pathname};
$('.cp').onclick=function(){var t=text(),b=this;function ok(){b.textContent='Copied'}function old(){var x=document.createElement('textarea');x.value=t;x.style.cssText='position:fixed;top:0;opacity:0;font-size:16px';document.body.appendChild(x);x.select();x.setSelectionRange(0,t.length);var y=document.execCommand('copy');x.remove();y?ok():prompt('Copy this:',t)}
if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(ok,old);else old()};
addEventListener('resize',draw);addEventListener('load',draw);setTimeout(draw,900);draw();
})();
