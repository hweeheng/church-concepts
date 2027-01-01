(function(){
var b=document.querySelector('.menu-btn'),m=document.getElementById('menu');
b.addEventListener('click',function(){var o=m.hidden;if(o)m.style.paddingTop=(document.querySelector('.hdr').getBoundingClientRect().bottom+14)+'px';m.hidden=!o;b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',o?'Close menu':'Open menu');document.body.style.overflow=o?'hidden':''});
// today in Singapore, and the coming Sunday
var q=function(s){return [].slice.call(document.querySelectorAll(s))},now=new Date(Date.now()+8*3600e3),iso=now.toISOString().slice(0,10);
q('[data-until]').forEach(function(e){if(e.dataset.until<iso)e.hidden=true});
q('[data-after]').forEach(function(e){if(e.dataset.after<iso)e.hidden=false});
var s=new Date(now);s.setUTCDate(s.getUTCDate()+(7-s.getUTCDay())%7);if(now.getUTCDay()===0&&now.getUTCHours()>=18)s.setUTCDate(s.getUTCDate()+7);
var n=Math.ceil(s.getUTCDate()/7),d=s.getUTCDate()+' '+['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][s.getUTCMonth()],anni=s.toISOString().slice(0,10)==='2027-01-24',any=false;
// 24 January 2027: no 8am, 12pm or 2pm (kkmc.org.sg/133rd). It's a combined service (bulletin), and Youth skips those (worship page). 10am isn't stated.
q('.pipe').forEach(function(p){var r=p.dataset.rule,o=p.querySelector('.off'),off=(r==='odd'&&n!==1&&n!==3)||(r==='notfirst'&&(n===1||anni))||(anni&&(r==='a8'||r==='a2'));
 if(off){o.textContent='Not on '+d;any=true}else if(anni&&r==='a10')o.textContent='Check '+d;
 o.hidden=!o.textContent;p.dataset.now=off?'not this Sunday, '+d:anni&&r==='a10'?'check first for '+d:'on this Sunday, '+d});
var x=document.querySelector('.nextsun'),a=document.querySelector('.anni');
if(x&&any){x.textContent='This Sunday is '+d+'. Services marked “Not on '+d+'” aren’t meeting this week.';x.hidden=false}
if(a)a.hidden=!anni;
// pull a stop: light the pipes and say when, where, and if it's on this Sunday
var told=document.querySelector('.told');
function pull(k){told.innerHTML='';
 q('.knob').forEach(function(y){y.setAttribute('aria-pressed',y===k)});
 q('.pipe').forEach(function(p){var on=p.dataset.stop===k.dataset.stop;p.classList.toggle('lit',on);if(!on)return;
  var l=document.createElement('p'),b=document.createElement('b'),i=document.createElement('i');b.textContent=p.querySelector('b').textContent;i.textContent=p.dataset.now;
  var w=document.createElement('span');w.append(p.querySelector('.pl').textContent+', ',i);l.append(b,w);told.appendChild(l)})}
q('.knob').forEach(function(k,i){k.addEventListener('click',function(){pull(k)});if(!i)pull(k)});
// on the home page, the bottom bar waits until the first screen's buttons have gone
var hero=document.querySelector('.hero .acts'),dk=document.querySelector('.dock');
function bar(){dk.classList.toggle('away',hero.getBoundingClientRect().bottom>60)}
if(hero){addEventListener('scroll',bar,{passive:true});bar()}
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
