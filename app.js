const $=s=>document.querySelector(s), $$=s=>document.querySelectorAll(s), im=n=>`img/${String(n).padStart(3,'0')}.webp`;

/* moving images: list is doubled so the loop is seamless */
const homes=[4,101,20,56,10,27,103,71,94,36];
$('#homes').innerHTML=[...homes,...homes].map((n,i)=>`<div${i>=homes.length?' aria-hidden="true"':''}><img src="${im(n)}" alt=""></div>`).join('');

$('#cats').innerHTML=TJ.cats.map(c=>`<a class="cat reveal" href="${TJ.waLink(`Hi TRU JEWELS, please share your ${c.name} designs.`)}" target="_blank" rel="noopener"><div class="ph"><img loading="lazy" src="${im(c.img)}" alt=""></div><h3>${c.name}</h3></a>`).join('');

const pick=["TJ-S01","TJ-N01","TJ-E01","TJ-B05","TJ-N05","TJ-R02","TJ-M01","TJ-N06"];
const kind={solitaire:'Ring',rings:'Ring',earrings:'Earrings',necklace:'Necklace',bracelet:'Bracelet / Bangle',men:"Men's Band"};
$('#rail').innerHTML=pick.map(c=>TJ.items.find(i=>i[0]===c)).map(i=>`<div class="piece"><div class="ph"><img loading="lazy" src="${im(i[3])}" alt="${i[1]}"></div><h3>${i[1]}</h3><p>${i[4]}</p><div class="two"><a href="${TJ.ask(i)}" target="_blank" rel="noopener">Ask us</a><button data-make="${i[0]}">Make it yours</button></div></div>`).join('');

$('#ig').innerHTML=[11,22,38,66,85,81].map(n=>`<a href="${TJ.insta}" target="_blank" rel="noopener" aria-label="View on Instagram"><img loading="lazy" src="${im(n)}" alt=""></a>`).join('');

/* design your own */
const I={ring:'<circle cx="17" cy="21" r="10"/><path d="M13 11l4-6 4 6z"/>',ear:'<circle cx="17" cy="7" r="3"/><path d="M17 10v4M11 20a6 6 0 0 0 12 0l-6-6z"/>',neck:'<path d="M5 5c0 12 24 12 24 0"/><path d="M17 16l-3 4 3 5 3-5z"/>',brace:'<ellipse cx="17" cy="17" rx="13" ry="7"/><ellipse cx="17" cy="17" rx="9" ry="4"/>',pend:'<path d="M17 3v8"/><circle cx="17" cy="20" r="7"/><circle cx="17" cy="20" r="3"/>',band:'<circle cx="17" cy="17" r="12"/><circle cx="17" cy="17" r="8"/>'};
const Q=[
 {k:'piece',t:'What are we creating?',o:[['Ring','Solitaire, band or cocktail',I.ring,101],['Earrings','Studs, drops or jhumkas',I.ear,81],['Necklace','Choker, layered or bridal',I.neck,44],['Bracelet / Bangle','Tennis, kada or bangles',I.brace,27],['Pendant','Everyday to statement',I.pend,103],["Men's Band",'Rings and bracelets',I.band,4]]},
 {k:'metal',t:'Choose your gold',o:[['Yellow Gold','Warm and classic','#E2B865'],['Rose Gold','Soft and romantic','#E7B19A'],['White Gold','Cool and modern','#E4E4E4']],sub:{k:'purity',t:'Purity',o:['22KT','18KT','14KT','Help me choose']}},
 {k:'stone',t:'Choose your stones',o:[['Natural Diamonds','Certified, heirloom value'],['Lab-grown Diamonds','Same sparkle, gentler value'],['Polki / Kundan','Uncut, traditional'],['Emerald','Deep green'],['Ruby','Rich red'],['Sapphire','Blue or pink'],['Help me choose',"We'll suggest options"]]},
 {k:'shape',t:'Pick a shape',o:[['Round'],['Oval'],['Cushion'],['Pear'],['Princess'],['Emerald cut'],['Marquise'],['Heart'],['Help me choose']]},
 {k:'occasion',t:'What is the occasion?',o:[['Engagement'],['Wedding'],['Anniversary'],['Gift'],['Everyday'],['Just for me']],note:true}
];
const S={piece:'Ring',metal:'Yellow Gold',purity:'18KT',stone:'Natural Diamonds',shape:'Cushion',occasion:'Engagement',note:'',base:null};
let step=0;
const opt=(k,o)=>`<button class="o" data-k="${k}" data-v="${o[0]}">${o[2]?(o[2][0]==='<'?`<svg viewBox="0 0 34 34">${o[2]}</svg>`:`<span class="sw" style="background:${o[2]}"></span>`):''}<b>${o[0]}</b>${o[1]?`<small>${o[1]}</small>`:''}</button>`;
$('#prog').innerHTML=Q.map(()=>'<i></i>').join('');
$('#qs').innerHTML=Q.map((q,i)=>`<div class="q" data-i="${i}"><small class="n">Step ${i+1} of ${Q.length}</small><h3>${q.t}</h3><div class="opts">${q.o.map(o=>opt(q.k,o)).join('')}</div>${q.sub?`<div class="sub">${q.sub.t}</div><div class="opts">${q.sub.o.map(v=>opt(q.sub.k,[v])).join('')}</div>`:''}${q.note?`<label class="sub" for="note">Anything else? (optional)</label><textarea id="note" placeholder="Ring size, a design you love, your timeline…"></textarea>`:''}</div>`).join('');

function sync(){
 $$('.o').forEach(b=>{const on=S[b.dataset.k]===b.dataset.v;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});
 $$('.q').forEach(q=>q.classList.toggle('on',+q.dataset.i===step));
 $$('#prog i').forEach((p,i)=>p.classList.toggle('on',i<=step));
 $('#bk').disabled=step===0;$('#nx').textContent=step===Q.length-1?'Done':'Next';
 $('#sImg').src=im(S.base?S.base[3]:Q[0].o.find(o=>o[0]===S.piece)[3]);
 const rows=[...(S.base?[['Inspired by',S.base[1]]]:[]),['Piece',S.piece],['Gold',S.purity==='Help me choose'?`${S.metal}, purity to discuss`:`${S.purity} ${S.metal}`],['Stones',S.stone],['Shape',S.shape],['Occasion',S.occasion]];
 $('#sDl').innerHTML=rows.map(r=>`<dt>${r[0]}</dt><dd>${r[1]}</dd>`).join('');
 $('#sGo').href=TJ.waLink(`Hi TRU JEWELS, I'd like to design a custom piece:\n${rows.map(r=>`• ${r[0]}: ${r[1]}${r[0]==='Inspired by'?` (${S.base[0]})`:''}`).join('\n')}${S.note?`\n• Notes: ${S.note}`:''}\nCould you share designs and a quote?`);
}
$$('.o').forEach(b=>b.onclick=()=>{if(b.dataset.k==='piece')S.base=null;S[b.dataset.k]=b.dataset.v;sync()});
$('#note').oninput=e=>{S.note=e.target.value;sync()};
const toPanel=()=>{const t=$('.panel').getBoundingClientRect().top;if(t<60)scrollBy({top:t-90,behavior:'smooth'})};
$('#nx').onclick=()=>{if(step<Q.length-1){step++;sync();toPanel()}else $('#sum').scrollIntoView({behavior:'smooth',block:'center'})};
$('#bk').onclick=()=>{if(step>0){step--;sync();toPanel()}};
/* "Make it yours" on a piece opens the builder based on that piece */
$$('[data-make]').forEach(b=>b.onclick=()=>{S.base=TJ.items.find(i=>i[0]===b.dataset.make);S.piece=kind[S.base[2]];step=1;sync();$('.bwrap').scrollIntoView({behavior:'smooth'})});
sync();

$$('[data-wa]').forEach(a=>{a.href=TJ.waLink(a.dataset.wa);a.target='_blank';a.rel='noopener'});
const nv=$('#nav'),tog=o=>{nv.classList.toggle('open',o);$('.menu').setAttribute('aria-expanded',nv.classList.contains('open'))};
$('.menu').onclick=()=>tog();nv.onclick=()=>tog(false);
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.1});
$$('.reveal').forEach(el=>io.observe(el));
/* green button appears once the opening screen is scrolled past */
new IntersectionObserver(e=>$('.float').classList.toggle('off',e[0].isIntersecting)).observe($('.hero'));
