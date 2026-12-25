{
const $=i=>document.getElementById(i),A=(s,r=document)=>[...r.querySelectorAll(s)];
const deck=$('deck');
// суммы в долларах: 0.53 $, 1,500 $
const NB='\u00a0',usd=x=>(x>=100?Math.round(x).toLocaleString('en-US'):x.toFixed(2).replace(/\.00$/,''))+NB+'$',usd0=x=>Math.round(x).toLocaleString('en-US')+NB+'$';
if(WINS.length)$('wins').hidden=false;
A('.sl[hidden]').forEach(e=>e.remove());
const S=A('.sl');let cur=0;
const m2=usd;
const media=(o,al='')=>o.v?`<button class="vid" data-v="${o.v}" aria-label="${TX.watch}: ${al.replace(/"/g,'')}"><img src="i/${o.v}.jpg" alt=""></button>`:`<button class="pic" data-i="${o.img}" aria-label="${TX.zoom}: ${al.replace(/"/g,'')}"><img src="${o.img}" alt=""></button>`;
A('.vid[data-v]').forEach(b=>b.innerHTML=`<img src="i/${b.dataset.v}.jpg" alt="">`);

// навигация
const go=(i,sm=true)=>{i=Math.max(0,Math.min(S.length-1,i));cur=i;deck.scrollTo({left:S[i].offsetLeft-deck.offsetLeft,behavior:sm&&!matchMedia('(prefers-reduced-motion:reduce)').matches?'smooth':'instant'});upd()};
const upd=()=>{$('num').textContent=`${cur+1} / ${S.length}`;$('pr').firstChild.style.width=(cur+1)/S.length*100+'%';try{history.replaceState(null,'','#s'+(cur+1))}catch(e){}};
let tm;deck.addEventListener('scroll',()=>{clearTimeout(tm);tm=setTimeout(()=>{const i=Math.round(deck.scrollLeft/deck.clientWidth);if(i!==cur){cur=i;upd()}},120)});
$('nx').onclick=()=>go(cur+1);$('pv').onclick=()=>go(cur-1);
addEventListener('keydown',e=>{if(document.querySelector('dialog[open]')||e.target.type==='range')return;
 if(['ArrowRight','PageDown'].includes(e.key)){e.preventDefault();go(cur+1)}else if(['ArrowLeft','PageUp'].includes(e.key)){e.preventDefault();go(cur-1)}else if(e.key==='Home')go(0);else if(e.key==='End')go(S.length-1)});
addEventListener('resize',()=>go(cur,false));
const fromHash=()=>{const h=/^#s(\d+)$/.exec(location.hash);if(h)go(h[1]-1,false);else upd()};addEventListener('hashchange',fromHash);
$('fs').onclick=()=>{const p=document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.();p?.catch?.(()=>{})};
// переключатель языка: тот же слайд на другом языке
$('lg').onclick=()=>{location.href=(document.documentElement.lang==='uk'?'index.html':'uk.html')+'#s'+(cur+1)};
const toc=$('toc');toc.firstElementChild.innerHTML=S.map((s,i)=>(s.dataset.p?`<button class="pt" data-g="${i}">${s.dataset.p}</button>`:'')+`<button data-g="${i}">${i+1}. ${s.dataset.t}</button>`).join('');
$('mn').onclick=()=>toc.showModal();toc.onclick=e=>{const b=e.target.closest('[data-g]');toc.close();if(b)go(+b.dataset.g)};
const PI=TX.PI,PT=TX.PT;
$('plan').innerHTML=S.map((s,i)=>PT[s.dataset.p]?`<button data-g="${i}"><img src="i/${PI[s.dataset.p]}.jpg" alt=""><b>${s.dataset.p.replace("-","‑")}</b><span>${PT[s.dataset.p]}</span></button>`:'').join('');
$('plan').onclick=e=>{const b=e.target.closest('[data-g]');if(b)go(+b.dataset.g)};

// просмотр видео и картинок
const pl=$('pl');
document.addEventListener('click',e=>{const b=e.target.closest('[data-v],[data-i]');if(b){$('plB').innerHTML=b.dataset.v?`<video src="v/${b.dataset.v}.mp4" poster="i/${b.dataset.v}.jpg" controls playsinline loop></video>`:`<img src="${b.dataset.i}" alt="">`;pl.showModal();pl.querySelector('video')?.play().catch(()=>{});return}
 const c=e.target.closest('[data-copy]');if(c){const t=$(c.dataset.copy).textContent.replace(/\u00a0/g,' ');navigator.clipboard.writeText(t).then(()=>c.textContent=TX.copied,()=>{const r=document.createRange();r.selectNodeContents($(c.dataset.copy));getSelection().removeAllRanges();getSelection().addRange(r);c.textContent=TX.selected})}});
pl.addEventListener('click',e=>{if(e.target===pl||e.target.closest('.cl'))pl.close()});pl.addEventListener('close',()=>$('plB').innerHTML='');

// вкладки
const tabs=(box,names,show,start=0)=>{box.innerHTML=names.map((n,i)=>`<button data-k="${i}" aria-pressed="false">${n}</button>`).join('');const set=i=>{A('[data-k]',box).forEach((b,j)=>b.setAttribute('aria-pressed',i===j));show(i)};box.addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(b)set(+b.dataset.k)});set(start)};

$('fun').innerHTML=FUN.map(f=>`<div style="width:${f[2]}%"><span>${f[0]}</span><b>${f[1]}</b></div>`).join('');
const quiz=op=>$('quiz').innerHTML=QUIZ.map(q=>`<div>${media(q,q.t)}<div class="c ${op&&q.win?'lm':''}" style="margin-top:.6rem;padding:.8rem 1rem">${op?`<span class="n s">${q.p}</span>${q.r}`:q.t}</div></div>`).join('');quiz(0);
$('qb').onclick=()=>{quiz(1);$('qh').textContent=TX.qh;$('qt').textContent=TX.qt;$('qb').hidden=true;$('qb').style.display='none'};
tabs($('goalT'),GOALS.map(g=>g[0]),i=>{const g=GOALS[i];$('goalB').innerHTML=`<div class="c ink"><h3>${g[1]}</h3><p class="big">${g[2]}</p></div><div class="c"><h3>${g[3]}</h3><p>${g[4]}</p><h3 style="margin-top:1.3rem">${g[5]}</h3><p>${g[6]}</p></div><div class="c lm"><h3>${g[7]}</h3><p class="big">${g[8]}</p></div>`});

// калькулятор
const calc=()=>{const M=+$('iM').value,C=+$('iC').value,R=+$('iR').value,k=M/10/C,l=k/R*100;$('oM').textContent=m2(M);$('oC').textContent=C.toFixed(1).replace('.',',')+'%';$('oR').textContent=R+'%';$('rC').textContent=m2(k);$('rL').textContent=m2(l);$('rT').textContent=C<1?TX.weakCr:R<10?TX.weakPg:TX.ctrUp};
['iM','iC','iR'].forEach(i=>$(i).addEventListener('input',()=>{A('#cp button').forEach(b=>b.setAttribute('aria-pressed',false));calc()}));
tabs($('cp'),CALC.map(c=>c[0]),i=>{[$('iM').value,$('iC').value,$('iR').value]=CALC[i].slice(1);calc()});
const pos=x=>x<=1?x/1*25:x<=2?25+(x-1)*25:50+(Math.min(x,8)-2)/6*50;
$('sc').insertAdjacentHTML('beforeend',DOTS.map(d=>`<div class="d ${d[3]}" style="left:${pos(d[0])}%"><span>${d[1]}</span><b>${d[2]}</b></div>`).join(''));
$('tree').innerHTML=TREE.map(t=>`<div class="c"><h3>${t[0]}</h3><span class="n s">${t[1]}</span>${TX.perLead}<div class="ads">${t[2].map(a=>`<i>${a}</i>`).join('')}</div></div>`).join('');
tabs($('dgT'),DIAG.map(d=>d[0]),i=>{const d=DIAG[i];$('dgB').innerHTML=`<p class="sub">${TX.dg[0]}</p><p class="big">${d[1]}</p><p class="sub">${TX.dg[1]}</p><p class="big">${d[2]}</p><p class="sub">${TX.dg[2]}</p><p class="big" style="color:var(--lime)">${d[3]}</p>`},1);
$('shelf').innerHTML=SHELF.map(g=>`<div class="sg2 n${g.a.length}"><h3>${g.h}</h3><div class="pr">${g.a.map((s,i)=>`<div>${media(s,s.t)}<div class="t"><b class="p${g.a.length>1&&!i?' w':''}">${s.p}</b>${s.t}</div></div>`).join('')}</div>${g.x?`<p class="x">${g.x}</p>`:''}</div>`).join('');
tabs($('agT'),ANG.map(a=>a[0]),i=>{const a=ANG[i];$('agB').innerHTML=`<div><p style="font:900 2rem/1.2 var(--d);margin-bottom:1.4rem">${a[1]}</p><p class="big">${a[2]}</p><p class="sub"><strong>${TX.when}</strong> ${a[3]}</p></div><div class="phone ang" style="width:100%;max-width:${a[4].v?'14.6rem':'20rem'};justify-self:center">${media(a[4],a[1])}</div>`},1);
const an=$('an');an.insertAdjacentHTML('beforeend',ANA.map((a,i)=>`<button class="h" data-a="${i}" style="top:${a[0]}%" aria-label="${a[1]}">${i+1}</button>`).join(''));
const ana=i=>{A('.h',an).forEach((b,j)=>b.setAttribute('aria-pressed',i===j));$('anB').innerHTML=`<h3 style="color:var(--lime);font-size:1.4rem">${i+1}. ${ANA[i][1]}</h3><p class="big">${ANA[i][2]}</p>`};an.addEventListener('click',e=>{const b=e.target.closest('.h');if(b)ana(+b.dataset.a)});ana(0);
$('fmt').innerHTML=FMT.map(f=>`<div>${media(f,f.h)}<div><h3>${f.h}</h3><p>${f.t}</p></div></div>`).join('');
const RR=new RegExp(TX.run+' (\\d+) (\\S+?)(,|$)'),RE=new RegExp(TX.reach+' ([\\d ]+)'),RR2=new RegExp(TX.run+' \\d+ [^\\s,]+,? ?'),RE2=new RegExp(',? ?'+TX.reach+' [\\d ]+');
const st=t=>{const d=t.match(RR),r=t.match(RE),m=t.replace(RR2,'').replace(RE2,'');return `<div class="a"><b>${d[1]} ${d[2]}</b>${TX.runL}</div>`+(r?`<div><b>${r[1]}</b>${TX.reachL}</div>`:'')+(m?`<div class="m">${m[0].toUpperCase()+m.slice(1)}</div>`:'')};
if(WINS.length){const N=[...new Set(WINS.map(w=>w.niche))];const show=i=>{const L=WINS.filter(w=>w.niche===N[i]);const one=k=>{const w=L[k];$('winB').innerHTML=`<div class="phone">${media(w,w.title)}</div><div><div class="wr"><div class="tabs">${L.map((x,q)=>`<button data-w="${q}" aria-pressed="${q===k}">${q+1}</button>`).join('')}</div><a class="btn" href="${w.url}" target="_blank" rel="noopener">${TX.openMeta}</a></div><p class="wt">${w.title}</p><div class="st">${st(w.signs)}</div><p class="big"><b>${TX.why}</b> ${w.why}</p><p class="big"><b>${TX.take}</b> ${w.adapt}</p></div>`;A('[data-w]',$('winB')).forEach(b=>b.onclick=()=>one(+b.dataset.w))};one(0)};if(N.length>1)tabs($('winT'),N,show);else show(0)}

// агент
const nd=$('nodes');nd.innerHTML=NODES.map((n,i)=>n?`<button data-n="${i}" class="${n[1]?'ext':''}">${n[0]}${n[1]?`<span>${n[1]}</span>`:''}</button>`:`<div class="core">${TX.core}</div>`).join('');
const node=i=>{A('[data-n]',nd).forEach(b=>b.setAttribute('aria-pressed',+b.dataset.n===i));const n=NODES[i];$('nodeB').innerHTML=`<p style="font:900 1.7rem/1.15 var(--d)">${n[0]}</p><p class="big">${n[2]}</p><p style="margin-top:1.6rem;color:var(--mid)">${TX.say}</p><p class="big"><strong>${n[3]}</strong></p>`};nd.onclick=e=>{const b=e.target.closest('[data-n]');if(b)node(+b.dataset.n)};node(0);
tabs($('dayT'),DAY.map(d=>d[0]),i=>{const d=DAY[i];$('dayB').innerHTML=`<div class="c ink"><p class="big">${d[1]}</p></div>`+(d[2]?`<div style="margin-top:.9rem">${media(d[2],d[0])}</div><p class="note">${TX.dash}</p>`:'')});
tabs($('auT'),AUT.map(a=>a[0]),i=>{const a=AUT[i];$('auB').innerHTML=`<div class="c"><h3 style="font-size:1.5rem">${a[1]}</h3><ul class="x">${a[2].map(x=>`<li>${x}</li>`).join('')}</ul></div><div class="c ink"><p class="sub">${TX.sounds}</p><div class="msg ai">${a[4]}</div><p class="sub" style="margin-top:1.4rem">${TX.turnOn}</p><p class="big" style="color:var(--lime)">${a[3]}</p></div>`});
tabs($('ruT'),RUN.map((r,i)=>`${i+1}. ${r[0]}`),i=>{const r=RUN[i];$('ruB').innerHTML=`<div class="chat"><div class="msg me">${r[1]}</div><div class="msg ai">${r[2]}</div></div><div class="c" style="margin-top:1rem;background:var(--on);color:var(--ink)"><h3>${TX.comment}</h3><p class="big">${r[3]}</p></div>`});

// прогноз
$('fcI').innerHTML=FC.map(f=>`<label class="r" style="margin-bottom:.55rem"><span>${f[1]}<output id="o_${f[0]}"></output></span><input type="range" id="${f[0]}" min="${f[2]}" max="${f[3]}" step="${f[4]}" value="${f[5]}"></label>`).join('');
const r1=x=>x<10?x.toFixed(1).replace('.',',').replace(',0',''):Math.round(x);
const fc=()=>{const v={};FC.forEach(f=>{v[f[0]]=+$(f[0]).value;$('o_'+f[0]).textContent=v[f[0]].toLocaleString('en-US')});const sp=v.bd*v.dy,l=sp/v.cl,p=l*v.sh/100,b=p*v.by/100,rev=b*v.ch,d=rev-sp;$('f1').textContent=r1(l);$('f2').textContent=r1(p);$('f3').textContent=r1(b);$('f4').textContent=(d<0?'−':'+')+usd0(Math.abs(d));$('f5').textContent=TX.left(usd0(sp),usd0(rev));$('f6').textContent=m2(v.sh/100*v.by/100*v.ch)};
$('fcI').addEventListener('input',fc);fc();
$('todo').innerHTML=TODO.map((t,i)=>`<button aria-pressed="false"><i>${i+1}</i><span>${t}</span></button>`).join('');
$('todo').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',on);b.firstChild.textContent=on?'✓':A('button',$('todo')).indexOf(b)+1});
{const f=()=>{const v=+$('svI').value,z=v<=5?0:v<=15?1:2;$('svO').textContent=v+NB+'$';A('#svZ>div').forEach((e,i)=>e.className=i===z?'on '+SV[i][2]:'');$('svV').innerHTML=`<b class="${SV[z][2]}">${SV[z][0]}</b><p>${SV[z][1]}</p>`};$('svI').addEventListener('input',f);f()}
{let s=0,l=0;const dr=()=>{const f=FAC[s];$('faB').className='an'+(++dr.n%2);$('faB').innerHTML=l?`<div class="clo">${f[3]}</div>`:f[2].map(x=>`<div class="cs2"><i>${x[0]}</i><b>${x[1]}</b></div>`).join('')};dr.n=0;
$('faS').innerHTML=FAC.map((f,i)=>`<button data-s="${i}" aria-pressed="${!i}"><b>${f[0]}</b><span>${f[1]}</span></button>`).join('');
$('faS').addEventListener('click',e=>{const b=e.target.closest('[data-s]');if(!b)return;s=+b.dataset.s;A('[data-s]',$('faS')).forEach((x,i)=>x.setAttribute('aria-pressed',i===s));dr()});
tabs($('faL'),TX.faL,i=>{l=i;dr()})}
const PX=TX.PX;
tabs($('pxT'),TX.pxT,i=>{$('pxB').className='pxf'+(i?' on':'');$('pxB').innerHTML=PX[i].map((t,n)=>`<div class="${n>2?'k':''}">${t}</div>`).join('')});
{const U=(x)=>{const v=x/UAH;return v<.01?TX.lt001:v.toFixed(2)+NB+'$'};const dr=()=>{const b=+$('prI').value;$('prO').textContent=b+NB+'$';$('prB').innerHTML=PRICE.map((p,i)=>{const N=n=>{const q=n>9999?1000:n>999?100:1;return (n>999?'≈ ':'')+(Math.floor(n/q)*q).toLocaleString('ru-RU')};const own=typeof p[2]==='number',r=p[3];const got=own?N(b*UAH/p[2]):!r?TX.fromCheck:r[1]?`${N(b/r[1])}–${N(b/r[0])}`.replace(/≈ /g,''):b<r[0]?TX.notEnough:TX.upTo+N(b/r[0]);return `<tr${i<3?' class="hot"':''}><td>${p[0]}</td><td>${p[1]}</td><td><b>${own?U(p[2]):p[2]}</b></td><td><b>${got}</b></td></tr>`}).join('')};$('prI').addEventListener('input',dr);dr()}
let gar=0;const G=TX.gar,crG=(top,img,alt,bot)=>`<div class="cr"><p class="ct">${top}</p><img src="i/${img}" alt="${alt}"><p class="cb">${bot}</p></div>`;const drG=()=>{$('gaB').className='gar'+(gar?' on':'');$('gaB').innerHTML=crG(G[0],'garage.jpg',G[1],G[2])+(gar?crG(G[3],'sleep.jpg',G[4],G[5])+`<div class="gs"><p class="wt">${G[6]}</p><button class="btn" id="gaX">${G[7]}</button></div>`:`<div class="gs"><p class="big">${G[8]}</p><button class="btn xl" id="gaX">${G[9]}</button></div>`);$('gaX').onclick=()=>{gar=1-gar;drG()}};drG();
$('cpB').innerHTML=CANDY.map(x=>`<div class="wh"><img src="i/${x[0]}.jpg" alt=""><div><h3>${x[1]}</h3><p>${x[2]}</p><p>${x[3]}</p></div></div>`).join('');
let taskTm;$('tmB').onclick=()=>{clearInterval(taskTm);const end=Date.now()+12e4,f=()=>{const l=Math.max(0,Math.ceil((end-Date.now())/1e3));$('tmB').textContent=l?`${Math.floor(l/60)}:${String(l%60).padStart(2,'0')}`:TX.again;if(!l)clearInterval(taskTm)};f();taskTm=setInterval(f,250)};
{const F=[['no1',TX.no[0],50,10000,50],['no2',TX.no[1],1,50,1],['no3',TX.no[2],5,60,5]];$('noI').innerHTML=F.map(f=>`<label class="r"><span>${f[1]}<output></output></span><input type="range" id="${f[0]}" min="${f[2]}" max="${f[3]}" step="${f[4]}"></label>`).join('');
const dr=()=>{const [a,b,c]=F.map(f=>+$(f[0]).value);A('output',$('noI')).forEach((o,i)=>o.textContent=[a.toLocaleString('en-US'),b,c][i]);const m=a*b*c/1e4;$('noN').textContent=TX.upTo+(m<10?m.toFixed(1).replace('.0',''):Math.round(m).toLocaleString('en-US'))+NB+'$';$('noX').textContent=TX.noX};
$('noI').addEventListener('input',dr);tabs($('noT'),NORM.map(n=>n[0]),i=>{F.forEach((f,k)=>$(f[0]).value=NORM[i][k+1]);dr()},1)}
fromHash();
}

// Типографика: короткие слова, числа и тире не отрываются переносом строки (весь текст страницы, включая тот, что рисует скрипт)
{
const SW='в|во|с|со|и|к|ко|у|а|о|об|на|по|за|до|от|из|не|ни|но|для|без|з|із|зі|і|й|та|від|при|під|над|що|як';
const R1=new RegExp('(?<![\\p{L}\\d\\-‑])('+SW+') +(?=\\S)','giu'),R2=/(\d) +(?=[\d$%₴€])/g,R3=/(\d) +(?=[\p{L}«(])/gu,R4=/ +(?=[–\u2014])/g;
const fix=t=>t.replace(R1,'$1\u00a0').replace(R2,'$1\u00a0').replace(R3,'$1\u00a0').replace(R4,'\u00a0');
const SKIP=/^(SCRIPT|STYLE|TEXTAREA|CODE|PRE)$/;
const walk=root=>{if(root.nodeType===3){const p=root.parentNode;if(p&&!SKIP.test(p.nodeName)&&!p.closest?.('[hidden]')){const n=fix(root.data);if(n!==root.data)root.data=n}return}
 if(root.nodeType!==1||SKIP.test(root.nodeName))return;const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);const L=[];while(w.nextNode())L.push(w.currentNode);L.forEach(walk)};
walk(document.body);
new MutationObserver(ms=>ms.forEach(m=>{if(m.type==='characterData')walk(m.target);else m.addedNodes.forEach(walk)})).observe(document.body,{subtree:true,childList:true,characterData:true});
}
