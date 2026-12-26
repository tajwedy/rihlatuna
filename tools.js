/* أدوات مصحف «رياض القرآن» */
(()=>{
'use strict';
const css=`
.tbr{display:flex;gap:6px;overflow-x:auto;padding:2px 10px 10px;max-width:1000px;margin:0 auto;scrollbar-width:none;justify-content:safe center}
.tbr::-webkit-scrollbar{display:none}
.tbr button{flex:none;min-height:44px;border:1.5px solid var(--line);background:var(--pg);color:var(--ink);border-radius:12px;padding:0 13px;font-weight:700;font-size:15px;cursor:pointer;white-space:nowrap}
.tbr button.on{background:var(--n1);color:#fff;border-color:var(--n1)}
.tbr .bdg{display:inline-block;min-width:20px;padding:0 5px;margin-inline-start:6px;border-radius:10px;background:#c9a45a;color:#0b1f4b;font-size:13px;line-height:20px;text-align:center}
#tp{background:var(--pg);border:1.5px solid var(--line);border-radius:16px;color:var(--ink);font-size:15px}
#tp .hd{display:flex;align-items:center;gap:8px;position:sticky;top:0;background:var(--pg);z-index:3;padding:10px 14px 8px;border-bottom:1px solid var(--line);border-radius:16px 16px 0 0}
#tp .hd h2{flex:1;margin:0;font-size:18px;color:light-dark(#0b1f4b,#e8d9b0)}
#tp .hd button{width:44px;height:44px;border:1.5px solid var(--line);border-radius:12px;background:none;color:inherit;cursor:pointer;font-size:17px}
#tp .hd button.on{background:var(--n1);color:#fff}
#tp .bd{padding:10px 14px 18px}
#tp p{margin:6px 0 10px;line-height:1.7}#tp .mu{color:var(--mut);font-size:14px}
#tp h3{font-size:16px;margin:16px 0 8px;color:light-dark(#8a6420,#d9bb7c)}
#tp .sg{display:grid;grid-template-columns:repeat(auto-fit,minmax(76px,1fr));gap:6px;margin-bottom:10px}
#tp .b,#tp .sg button{min-height:44px;border:1.5px solid var(--line);border-radius:12px;background:none;color:inherit;font-weight:700;font-size:14.5px;padding:6px 10px;cursor:pointer;line-height:1.35}
#tp .b.on,#tp .sg button.on{background:var(--n1);color:#fff;border-color:var(--n1)}
#tp .b.pr{background:var(--n1);color:#fff;border-color:var(--n1);width:100%;font-size:16px;min-height:48px;margin-top:6px}
#tp .b.dn{color:light-dark(#a3221c,#ff9d94)}
#tp .b:disabled{opacity:.5}
#tp .rw{display:flex;gap:6px;flex-wrap:wrap;margin:6px 0}#tp .rw>*{flex:1 1 auto}#tp .rw:has(>.it){flex-wrap:nowrap}#tp .rw>.it{width:auto;flex:1 1 0}
#tp label.f{display:block;font-size:14px;color:var(--mut);margin:8px 0 0}
#tp label.f select,#tp label.f input:not([type=range]){display:block;width:100%;margin-top:4px;min-height:46px;border:1.5px solid var(--line);border-radius:12px;background:var(--pg);color:var(--ink);padding:0 10px;font-size:16px}
#tp input[type=range]{width:100%;accent-color:light-dark(#0b1f4b,#c9a45a);height:36px}
#tp label.ck{display:flex;gap:10px;align-items:center;min-height:44px;cursor:pointer}#tp label.ck input{width:22px;height:22px;accent-color:light-dark(#0b1f4b,#c9a45a);flex:none}
#tp .g2{display:grid;grid-template-columns:1fr 1fr;gap:8px}
#tp .it{display:flex;align-items:center;gap:8px;width:100%;text-align:start;min-height:50px;border:1.5px solid var(--line);border-radius:12px;background:none;color:inherit;padding:6px 10px;margin:6px 0;cursor:pointer;font-size:15px}
#tp .it .g{flex:1}#tp .it small{color:var(--mut);font-size:13px}
#tp .it.sel{border-color:var(--gold);background:rgb(201 164 90/.14)}
#tp .qw{font-family:'Amiri Quran',serif;font-size:25px;line-height:1.9}
#tp .big{font-family:'Amiri Quran',serif;font-size:38px;line-height:1.8;text-align:center;margin:2px 0}
#tp .ay{font-family:'Amiri Quran',serif;font-size:22px;line-height:2.15;border:1.5px solid var(--line);border-radius:12px;padding:4px 12px;margin:8px 0}
#tp .ay mark{background:rgb(201 164 90/.35);color:inherit;border-radius:6px;padding:0 2px}
#tp .ay .ref{display:flex;gap:6px;font:14px Thm,sans-serif;padding:4px 0 6px;align-items:center;justify-content:space-between}
#tp .dot{width:18px;height:18px;border-radius:6px;flex:none}
#tp .cn{min-width:32px;text-align:center;border-radius:9px;font-weight:700;padding:2px 6px;color:#1b1b1b}
#tp .cl{display:flex;flex-wrap:wrap;gap:8px;margin:6px 0}#tp .cl button{width:44px;height:44px;border-radius:50%;border:4px solid var(--pg);outline:1.5px solid var(--line);cursor:pointer}#tp .cl button.on{outline:3px solid var(--gold)}
#tp .ok{background:light-dark(#dff2e3,#15402a)!important;border-color:#2e8b57!important;color:inherit!important;opacity:1!important}#tp .no{background:light-dark(#fbe3e0,#4a1f1f)!important;border-color:#b3261e!important;color:inherit!important;opacity:1!important}
#tp .note{border-inline-start:4px solid var(--gold);background:rgb(201 164 90/.12);border-radius:8px;padding:8px 12px;font-size:14px;line-height:1.7;margin:8px 0}
#tp details{border:1.5px solid var(--line);border-radius:12px;margin:6px 0;padding:0 12px}#tp summary{min-height:48px;display:flex;align-items:center;gap:8px;cursor:pointer;font-weight:700}
#tp audio{width:100%;margin:4px 0}
@media(min-width:700px){.wrap.tpon{flex-direction:row;align-items:flex-start;padding:0 8px}.wrap.tpon main{flex:0 1 640px}#tp{flex:0 0 clamp(290px,34vw,350px);position:sticky;top:8px;max-height:calc(100vh - 16px);overflow:auto;margin-top:14px}}
@media(max-width:699px){#tp{position:fixed;inset:auto 0 0 0;z-index:40;max-height:50vh;overflow:auto;border-radius:18px 18px 0 0;box-shadow:0 -8px 30px rgb(0 0 0/.25);border-width:1.5px 0 0}body.tpo{padding-bottom:52vh}.nav{width:26px}main{padding-inline:2px}#tp .hd{padding:6px 12px}}
.page .ln span[data-k]{position:relative;cursor:pointer}
.ln span.e1{background:rgb(250 204 21/.5)}.ln span.e2{background:rgb(251 146 60/.55)}.ln span.e3{background:rgb(244 114 150/.55)}.ln span.e4{background:rgb(220 38 38/.55)}
.ln span.hay{background:rgb(120 170 120/.22)}
.ln span.tsel{background:rgb(59 91 170/.16)}
.ln span.tqz{outline:2.5px solid #5b3fb5;outline-offset:1px;background:rgb(91 63 181/.15)}
.ln span.trl{box-shadow:inset 0 -.13em 0 var(--rc)}
.ln span.thd::after{content:"";position:absolute;inset:-40% -2px -32%;background:#e9e1cb;border-radius:6px;border-bottom:2px solid #c9a45a}
.ln span.tnow::after{background:#cfdcf5;border-color:#0b1f4b}
.ln span[data-n]{position:relative;cursor:pointer}
.ln span[data-n] i.st{position:absolute;top:-2px;inset-inline-start:-4px;font:normal 13px/16px Thm;width:16px;height:16px;border-radius:50%;background:#c9a45a;color:#fff;text-align:center}
.ln span[data-n] i.bk{position:absolute;bottom:-2px;inset-inline-start:-2px;width:11px;height:15px;clip-path:polygon(0 0,100% 0,100% 100%,50% 72%,0 100%)}
#ink{position:absolute;top:0;left:-15%;width:130%;height:100%;mix-blend-mode:multiply;pointer-events:none;z-index:4}
#ink.on{pointer-events:auto;touch-action:none;cursor:crosshair}
.mtt{position:fixed;inset-inline:16px;top:14px;margin:auto;width:fit-content;max-width:90vw;background:#0b1f4b;color:#fff;border-radius:12px;padding:10px 18px;z-index:99;text-align:center;box-shadow:0 6px 24px rgb(0 0 0/.3)}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
const $=i=>document.getElementById(i),qa=(s,r=document)=>[...r.querySelectorAll(s)];
const DG='٠١٢٣٤٥٦٧٨٩',ar=n=>String(n).replace(/\d/g,d=>DG[d]),num=v=>+String(v).replace(/[٠-٩]/g,c=>DG.indexOf(c));
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const DAY=864e5;
function toast(t){qa('.mtt').forEach(x=>x.remove());const d=document.createElement('div');d.className='mtt';d.setAttribute('role','status');d.textContent=t;document.body.appendChild(d);setTimeout(()=>d.remove(),3200)}
let M=null;

/* ───────── الأحكام ───────── */
const R={
m6:['المدود','المد اللازم','#8b0000','أن يأتي بعد حرف المد سكون أصلي في كلمة أو حرف، ويُمد ست حركات لزومًا.','ٱلضَّ[m6]آ[/]لِّينَ'],
m4:['المدود','المد الواجب المتصل','#dc2626','أن يأتي بعد حرف المد همزة في الكلمة نفسها، ويُمد أربع حركات أو خمسًا.','جَ[m4]آ[/]ءَ'],
m2:['المدود','المد الجائز المنفصل','#f97316','أن يكون حرف المد آخر كلمة والهمزة أول الكلمة التالية، ويُمد أربع حركات أو خمسًا من طريق الشاطبية. ومنه «يا أيها» و«هؤلاء»، ويُمد مثله صلة هاء الضمير إذا جاء بعدها همز (الصلة الكبرى).','بِمَ[m2]آ[/] أُنزِلَ'],
ma:['المدود','المد العارض للسكون واللين','#db2777','أن يقع بعد حرف المد أو اللين حرف متحرك يُسكَّن لأجل الوقف، ويجوز فيه حركتان أو أربع أو ست. والمعلَّم هنا هو ما كان على رؤوس الآي.','ٱلۡعَٰلَمِ[ma]ي[/]نَ'],
sl:['المدود','مد الصلة الصغرى','#b7791f','هاء الضمير الواقعة بين متحركين، توصل بواو إن كانت مضمومة وبياء إن كانت مكسورة، بمقدار حركتين عند الوصل.','إِنَّهُ[sl]ۥ[/] كَانَ'],
bd:['المدود','مد البدل بالألف','#a16207','أن تتقدم الهمزة على حرف المد في كلمة، وليس بعده همز ولا سكون، ويُمد حركتين.','ءَ[bd]ا[/]مَنُواْ'],
iz:['النون الساكنة والتنوين','الإظهار الحلقي','#1d4ed8','أن يأتي بعد النون الساكنة أو التنوين أحد حروف الحلق الستة: الهمزة والهاء والعين والحاء والغين والخاء، فتُنطق النون ظاهرة.','مِ[iz]نۡ[/] خَوۡفٍ'],
gd:['النون الساكنة والتنوين','الإدغام بغنة','#0f766e','أن يأتي بعد النون الساكنة أو التنوين أحد حروف «ينمو» في كلمتين، فتُدغم مع الغنة.','مَ[gd]ن[/] يَقُولُ'],
nb:['النون الساكنة والتنوين','الإدغام بغير غنة','#64748b','أن يأتي بعد النون الساكنة أو التنوين لام أو راء، فتُدغم إدغامًا كاملًا بلا غنة.','مِّ[nb]ن[/] رَّبِّهِمۡ'],
gi:['النون الساكنة والتنوين','الإقلاب','#6d28d9','أن يأتي بعد النون الساكنة أو التنوين باء، فتُقلب ميمًا مخفاة مع الغنة.','مِ[gi]نۢ[/] بَعۡدِ'],
gk:['النون الساكنة والتنوين','الإخفاء الحقيقي','#16a34a','أن يأتي بعد النون الساكنة أو التنوين أحد حروف الإخفاء الخمسة عشر، فتُنطق بين الإظهار والإدغام مع الغنة.','مِ[gk]ن[/] قَبۡلِ'],
mt:['النون الساكنة والتنوين','الإظهار المطلق','#0369a1','أن تقع النون الساكنة قبل الياء أو الواو في كلمة واحدة، فتُظهر. وذلك في: دنيا، وبنيان، وصنوان، وقنوان.','ٱلدُّ[mt]نۡ[/]يَا'],
im:['الميم الساكنة والغنة','الإظهار الشفوي','#0e7490','أن يأتي بعد الميم الساكنة أي حرف غير الميم والباء، فتُنطق ظاهرة.','ٱلۡحَ[im]مۡ[/]دُ'],
gm:['الميم الساكنة والغنة','الإخفاء الشفوي','#4d7c0f','أن يأتي بعد الميم الساكنة باء، فتُخفى مع الغنة.','تَرۡمِيهِ[gm]م[/] بِحِجَارَةٖ'],
is:['الميم الساكنة والغنة','الإدغام الشفوي','#0891b2','أن يأتي بعد الميم الساكنة ميم متحركة، فتُدغم فيها مع الغنة، ويُسمى إدغام مثلين صغيرًا.','لَهُ[is]م[/] مَّا'],
gs:['الميم الساكنة والغنة','النون والميم المشددتان','#166534','تُغن النون المشددة والميم المشددة غنة بمقدار حركتين.','إِ[gs]نَّ[/]'],
tm:['الإدغام','إدغام المتماثلين','#0284c7','أن يلتقي حرفان متفقان مخرجًا وصفة، الأول ساكن والثاني متحرك، فيُدغم الأول في الثاني.','ٱضۡرِ[tm]ب[/] بِّعَصَاكَ'],
tj:['الإدغام','إدغام المتجانسين','#9333ea','أن يلتقي حرفان اتفقا مخرجًا واختلفا صفة، الأول ساكن والثاني متحرك، فيُدغم الأول في الثاني.','قَ[tj]د[/] تَّبَيَّنَ'],
tq:['الإدغام','إدغام المتقاربين','#c026d3','أن يلتقي حرفان تقاربا مخرجًا وصفة، الأول ساكن والثاني متحرك، فيُدغم الأول في الثاني.','قُ[tq]ل[/] رَّبِّ'],
qs:['القلقلة','القلقلة الصغرى','#0ea5e9','أن يقع حرف من حروف «قطب جد» ساكنًا في وسط الكلام.','يَ[qs]قۡ[/]طَعُونَ'],
qk:['القلقلة','القلقلة الكبرى','#1e40af','أن يقع حرف من حروف «قطب جد» آخر الكلمة ويُوقف عليه. والمعلَّم هنا هو رؤوس الآي ومواضع علامات الوقف.','ٱلۡفَلَ[qk]قِ[/]'],
ls:['اللام والهمزة','اللام الشمسية','#6b7280','لام «أل» إذا جاء بعدها حرف شمسي، فتُدغم فيه ولا تُنطق.','ٱ[ls]ل[/]شَّمۡسِ'],
lq:['اللام والهمزة','اللام القمرية','#b45309','لام «أل» إذا جاء بعدها حرف قمري، فتُنطق ظاهرة.','ٱ[lq]لۡ[/]قَمَرِ'],
w:['اللام والهمزة','همزة الوصل','#78716c','همزة تثبت في الابتداء وتسقط في الوصل.','فَ[w]ٱ[/]تَّقُواْ'],
fk:['التفخيم والتنوين','حروف الاستعلاء','#3730a3','حروف «خص ضغط قظ»، وهي مفخمة دائمًا.','خَٰلِدِينَ'],
tf:['التفخيم والتنوين','تنوين الفتح','#047857','نون ساكنة زائدة تلحق آخر الاسم لفظًا، علامتها فتحتان.','عَلِيمً[tf]ا[/]'],
tk:['التفخيم والتنوين','تنوين الكسر','#0c4a6e','نون ساكنة زائدة تلحق آخر الاسم لفظًا، علامتها كسرتان.','رَحۡمَةٖ'],
td:['التفخيم والتنوين','تنوين الضم','#1e3a8a','نون ساكنة زائدة تلحق آخر الاسم لفظًا، علامتها ضمتان.','غَفُورٞ'],
wm:['علامات الوقف والسكت','الوقف اللازم (مـ)','#b91c1c','علامة لزوم الوقف.',''],
wq:['علامات الوقف والسكت','الوقف أولى (قلى)','#c2410c','يجوز الوصل، والوقف أولى.',''],
wj:['علامات الوقف والسكت','الوقف الجائز (ج)','#15803d','يجوز الوقف والوصل على السواء.',''],
ws:['علامات الوقف والسكت','الوصل أولى (صلى)','#5b21b6','يجوز الوقف، والوصل أولى.',''],
wt:['علامات الوقف والسكت','تعانق الوقف','#7c2d12','إذا وُقف على أحد الموضعين لم يصح الوقف على الآخر.',''],
sk:['علامات الوقف والسكت','السكت (س)','#0f766e','قطع الصوت زمنًا يسيرًا من غير تنفس، في المواضع المروية لحفص.','']};
const QZ=['m6','m4','m2','sl','bd','iz','gd','nb','gi','gk','im','gm','is','gs','tm','tj','tq','qs','ls','lq'];
const ET={hf:'خطأ في الحفظ',hr:'خطأ في الحركة',nt:'خطأ في النطق أو المخرج'};
const cname=c=>ET[c]||(R[c]&&R[c][1])||c;
const strip=x=>x.replace(/\[\/?\w*\]/g,'').replace('۞','').trim();
const MKS=/[\u064b-\u0655\u0656-\u065f\u0670\u06d6-\u06ed\u08f0-\u08f2\u0640\s]/g;
const base=t=>t.replace(MKS,'');
const THR='ءأإآؤئهعحغخ';
function rulesOf(raw,nxRaw,s){
 const o=new Set();raw.replace(/\[(\w+)\](.*?)\[\/\]/g,(m,c,g)=>{if(c==='tm'&&g[0]==='م')c='is';if(R[c])o.add(c);return m});
 const t=strip(raw),nx=nxRaw?base(strip(nxRaw)):'';let m;
 const hz=c=>c&&THR.includes(c);
 const re=/([نم])\u06e1/g;while(m=re.exec(t)){const after=t.slice(m.index+2),r=(after.match(/^[\u06d6-\u06dc]*[\u0640]?\u0654/)?'ء':'')+base(after);const n=(r||nx)[0];
  if(m[1]==='ن'){if(hz(n))o.add('iz');else if(r&&/[يو]/.test(n))o.add('mt')}else if(n&&n!=='م'&&n!=='ب')o.add('im')}
 if(/[\u064b-\u064d]/.test(t)&&nx&&hz(nx[0]))o.add('iz');
 if(!/رَءَا/.test(t)&&(/ءَا(?!\u0653)/.test(t)||/\u0640\u064e?\u0654\u064e?ا(?!\u0653)/.test(t)))o.add('bd');
 if(/[خصضغطقظ]/.test(t))o.add('fk');
 if(/[\u064b\u08f0]|[\u064e]\u0651?\u06e2/.test(t)||/\u0651?\u064e\u06e2/.test(t))o.add('tf');if(/[\u064d\u08f2]|\u0650\u06ed/.test(t))o.add('tk');if(/[\u064c\u08f1]|\u064f\u06e2/.test(t))o.add('td');
 if(/\u06d8/.test(t))o.add('wm');if(/\u06d7/.test(t))o.add('wq');if(/\u06da/.test(t))o.add('wj');if(/\u06d6/.test(t))o.add('ws');if(/\u06db/.test(t))o.add('wt');
 if(/\u06dc/.test(t)&&[18,36,69,75,83].includes(s))o.add('sk');
 return o}
/* ───────── كلمات المصحف ───────── */
const PW={};
async function pageWords(p){if(PW[p])return PW[p];const c=await M.load(p);let [s,a]=M.PS[p-1],w=1;const L=[];
 c[p].forEach(l=>{if(l[0]==='s'){s=l[1];a=1;w=1}else if(l[0]==='a')l[2].forEach(x=>{if(x[0]==='#'){L.push({n:s+':'+x.slice(1)});a=+x.slice(1)+1;w=1}else{L.push({k:s+':'+a+':'+w,s,a,w,raw:x.replace('۞ ',''),p});w++}})});
 const O=[];L.forEach((x,i)=>{if(!x.k)return;const n=L[i+1];x.t=strip(x.raw);x.last=!n||!n.k;x.r=rulesOf(x.raw,n&&n.k?n.raw:'',x.s);O.push(x)});return PW[p]=O}
async function rangeWords(s1,a1,s2,a2){const p1=M.pageAt(s1,a1),p2=M.pageAt(s2,a2);let o=[];for(let p=p1;p<=p2;p++)o=o.concat(await pageWords(p));const g=(s,a)=>s*1000+a,lo=g(s1,a1),hi=g(s2,a2);return o.filter(x=>g(x.s,x.a)>=lo&&g(x.s,x.a)<=hi)}
const PK=k=>{const [s,a,w]=k.split(':').map(Number);return {s,a,w}};
const refA=(s,a)=>`${M.SURA[s-1]} ${ar(a)}`;
async function wordAt(k){const {s,a}=PK(k);return (await pageWords(M.pageAt(s,a))).find(x=>x.k===k)}
const wh=x=>M.word(x.raw);
async function go(k){const {s,a}=PK(k);const p=M.pageAt(s,a);if(p!==M.cur)await M.show(p);flash=k;deco();const e=document.querySelector(`.page [data-k="${k}"]`)||document.querySelector(`.page [data-k^="${s}:${a}:"]`);if(e)e.scrollIntoView({block:innerWidth<700?'start':'center',behavior:'smooth'})}
let flash=null;

/* ───────── الحفظ ───────── */
let SE=null,D=null,EV={l:[],s:[]},NOSQL=false,TE={},TN=[],TD={};
const blank=()=>({err:[],srs:{},quiz:{},bm:{t:0,l:[]},am:{t:0,l:[]},ses:{t:0,l:[]}});
const who=()=>SE?(SE.r==='t'?'معلمة':SE.name):'زائرة';
const isT=()=>!!(SE&&SE.r==='t');
const lg=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}};
const ls=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}};
const byId=(a,b)=>{const m={};(a||[]).concat(b||[]).forEach(x=>{if(!m[x.i]||x.x||(x.u||0)>(m[x.i].u||0))m[x.i]=x});return Object.values(m).sort((x,y)=>x.t-y.t)};
function merge(a,b){b=Object.assign(blank(),b||{});const o=blank();o.err=byId(a.err,b.err).slice(-1500);
 ['bm','am','ses'].forEach(k=>o[k]=(b[k].t||0)>(a[k].t||0)?b[k]:a[k]);
 [['srs','u'],['quiz','t']].forEach(([k,t])=>{o[k]=Object.assign({},b[k]);for(const i in a[k])if(!o[k][i]||(a[k][i][t]||0)>=(o[k][i][t]||0))o[k][i]=a[k][i]});return o}
async function rpc(n,b){const A=window.RIHLA_API;if(!A)throw 0;const r=await fetch(A.url+'/rest/v1/rpc/rihla_'+n,{method:'POST',headers:{apikey:A.key,Authorization:'Bearer '+A.key,'Content-Type':'application/json'},body:JSON.stringify(b)});if(r.status===404){NOSQL=true;throw 0}if(!r.ok)throw 0;return r.json()}
let sT=0;
function save(){ls('mushafData|'+who(),D);badge();if(!SE||SE.r!=='s'||NOSQL)return;clearTimeout(sT);sT=setTimeout(()=>rpc('msave',{p_tok:SE.tok,p_d:D}).catch(()=>{}),900)}
let UK=null;
async function user(force){const s=lg('rihlaSess',null),k=s?s.r+(s.name||''):'';if(!force&&UK===k)return;UK=k;SE=s;D=Object.assign(blank(),lg('mushafData|'+who(),{}));EV={l:[],s:[]};TE=lg('mushafEvals',{});badge();
 if(!SE||!window.RIHLA_API)return;
 try{if(SE.r==='s'){const j=await rpc('mget',{p_tok:SE.tok});if(j.ok){D=merge(D,j.d);EV=Object.assign({l:[],s:[]},j.e||{});seed();save()}}
  else{const j=await rpc('mall',{p_tok:SE.tok});if(j.ok){TN=j.names;j.rows.forEach(x=>{TD[x.id]=x.d||{};const L=TE[x.id]||{l:[],s:[]},E=x.e||{};TE[x.id]=Object.assign({},E,L,{l:byId(L.l,E.l),s:byId(L.s,E.s),p:pz(E.p,L.p),h:pz(E.h,L.h)})});ls('mushafEvals',TE)}}
 }catch(e){if(isT())try{const j=await rpc('all',{p_tok:SE.tok});if(j.ok)TN=j.names}catch(x){}}
 deco()}
const pz=(a,b)=>{const o=Object.assign({},a);for(const k in b||{})if(!o[k]||(b[k].z||0)>(o[k].z||0))o[k]=b[k];return o};
function saveEv(n){const o0=(lg('mushafEvals',{})||{})[n];if(o0)TE[n]=Object.assign({},TE[n],o0,{l:byId(o0.l,(TE[n]||{}).l),s:byId(o0.s,(TE[n]||{}).s),p:pz((TE[n]||{}).p,o0.p),h:pz((TE[n]||{}).h,o0.h)});ls('mushafEvals',TE);if(!NOSQL&&isT())rpc('meval',{p_tok:SE.tok,p_name:n,p_e:TE[n]}).then(j=>{if(!j.ok)toast(j.err||'تعذّر الحفظ')}).catch(()=>{if(!NOSQL)toast('تعذّر الاتصال، والتقييم محفوظ على هذا الجهاز')})}
const liv=a=>(a||[]).filter(x=>!x.x);
const myErr=()=>liv(D.err).concat(liv(EV.l));
function stuErr(n){return liv((TD[n]||{}).err).concat(liv((TE[n]||{}).l))}
function sched(k,t){const c=D.srs[k];if(c&&c.u>=t)return;D.srs[k]={n:0,due:t+DAY,u:t}}
function seed(){myErr().forEach(e=>sched(e.k,e.t))}
function addErr(k,c,t){t=t||Date.now();D.err.push({i:uid(),k,c,t});sched(k,t)}

/* ───────── الزخرفة على الصفحة ───────── */
let mapOn=false,mapWho='',SEL=null,ruleSel=new Set(lg('mushafRuleSel',[])),HID=null,RCT=null,qzK=null,hay=null;
function counts(L){const c={};L.forEach(e=>{(c[e.k]=c[e.k]||{n:0,s:new Set()}).n++;if(e.who)c[e.k].s.add(e.who)});return c}
function mapErrs(){if(!isT())return myErr();const ns=mapWho?[mapWho]:(TN.length?TN:Object.keys(TE));let o=[];ns.forEach(n=>stuErr(n).forEach(e=>o.push(Object.assign({who:n},e))));return o}
function deco(){if(!M)return;const pg=$('pg');
 const c=mapOn?counts(mapErrs()):null,pw=PW[M.cur],rm={};if(ruleSel.size&&pw)pw.forEach(x=>{const h=[...ruleSel].find(r=>x.r.has(r));if(h)rm[x.k]=R[h][2]});
 qa('[data-k]',pg).forEach(e=>{const k=e.dataset.k,ay=k.slice(0,k.lastIndexOf(':'));const L=e.classList;
  ['e1','e2','e3','e4','tsel','tqz','trl','thd','tnow','hay'].forEach(x=>L.remove(x));
  if(c&&c[k])L.add('e'+Math.min(4,c[k].n));
  if(SEL===ay)L.add('tsel');if(hay===ay)L.add('hay');if(qzK===k||flash===k)L.add('tqz');
  if(rm[k]){L.add('trl');e.style.setProperty('--rc',rm[k])}
  if(HID&&HID.has(k))L.add('thd');
  if(RCT&&RCT.ix[k]!=null&&RCT.ix[k]>=RCT.i){L.add('thd');if(RCT.ix[k]===RCT.i)L.add('tnow')}});
 qa('[data-n]',pg).forEach(e=>{qa('i',e).forEach(x=>x.remove());const n=e.dataset.n;if(D.am.l.includes(n))e.insertAdjacentHTML('beforeend','<i class="st" aria-label="آية معلّمة">★</i>');const b=D.bm.l.find(x=>x.k===n);if(b)e.insertAdjacentHTML('beforeend',`<i class="bk" style="background:${b.c}" aria-label="وسم"></i>`)});
}
/* ───────── اللوحة ───────── */
const TB=[['rul','<svg class="i" aria-hidden="true"><use href="#i-book"/></svg><span>الأحكام</span>'],['lrn','<svg class="i" aria-hidden="true"><use href="#i-cap"/></svg><span>تعلّم التجويد</span>'],['aud','<svg class="i" aria-hidden="true"><use href="#i-head"/></svg><span>الاستماع والتكرار</span>'],['rec','<svg class="i" aria-hidden="true"><use href="#i-mic"/></svg><span>التسميع الذاتي</span>'],['ink','<svg class="i" aria-hidden="true"><use href="#i-pen"/></svg><span>أدوات الشرح</span>'],['bmk','<svg class="i" aria-hidden="true"><use href="#i-tag"/></svg><span>الوسوم</span>'],['evl','<svg class="i" aria-hidden="true"><use href="#i-doc"/></svg><span>تقييم الطالبات</span>']];
const TT={rul:'شرح الأحكام التجويدية',lrn:'تعلّم التجويد',aud:'الاستماع والتكرار',rec:'التسميع الذاتي',ink:'أدوات الشرح',bmk:'وسوم المتابعة',evl:'تقييم الطالبات'};
let cur=null,sub={rul:'def',lrn:'map',rec:'self'},pin=lg('mushafPin',true);
const P={};
function badge(){const b=$('tbr');if(!b||!D)return;const due=Object.values(D.srs).filter(x=>x.due&&x.due<=Date.now()).length;
 b.innerHTML=TB.filter(t=>t[0]!=='evl'||isT()||!window.RIHLA_API).map(([k,l])=>`<button type="button" data-p="${k}" class="${cur===k?'on':''}" aria-pressed="${cur===k}">${l}${k==='bmk'&&D.bm.l.length?`<span class="bdg">${ar(D.bm.l.length)}</span>`:''}${k==='lrn'&&due?`<span class="bdg">${ar(due)}</span>`:''}</button>`).join('')}
function open(k){user();leave();cur=k;M.setG(false);document.querySelector('.wrap').classList.add('tpon');document.body.classList.add('tpo');const t=$('tp');t.hidden=false;t.scrollTop=0;draw();badge();requestAnimationFrame(()=>{M.fit();inkSize();if(innerWidth<700){const y=$('pg').getBoundingClientRect().top;scrollBy({top:y-12,behavior:'smooth'})}})}
function leave(){if(cur==='ink')inkMode(false);if(cur==='lrn')qzK=null;if(RCT)recEnd(true);if(cur==='rec')HID=null;if(MR&&MR.state==='recording')MR.stop();flash=null;evW=null;deco()}
function close(){if(!cur)return;leave();cur=null;$('tp').hidden=true;document.querySelector('.wrap').classList.remove('tpon');document.body.classList.remove('tpo');badge();requestAnimationFrame(()=>{M.fit();inkSize()})}
function draw(){if(!cur)return;$('tp').innerHTML=`<div class="hd"><h2>${TT[cur]}</h2><button type="button" data-a="pin" class="${pin?'on':''}" aria-pressed="${pin}" title="تثبيت اللوحة" aria-label="تثبيت اللوحة">📌</button><button type="button" data-a="cls" aria-label="إغلاق">✕</button></div><div class="bd" id="tbd"></div>`;body()}
function body(){const b=$('tbd');if(b)P[cur](b)}
const seg=(n,L)=>`<div class="sg" role="tablist">${L.map(([k,l])=>`<button type="button" role="tab" data-sub="${k}" aria-selected="${sub[n]===k}" class="${sub[n]===k?'on':''}">${l}</button>`).join('')}</div>`;
const A={pin(){pin=!pin;ls('mushafPin',pin);draw()},cls(){close()}};
const surSel=(id,v)=>`<select id="${id}">${M.SURA.map((n,i)=>`<option value="${i+1}"${i+1===v?' selected':''}>${ar(i+1)}. ${n}</option>`).join('')}</select>`;
const needPg=async()=>{const w=await pageWords(M.cur);return w};
const loginNote=()=>SE?'':'<div class="note">أنتِ تتصفحين دون دخول، فتُحفظ بياناتك على هذا الجهاز فقط. ادخلي باسمك من «متابعتي» لتُحفظ عند معلمتك.</div>';

/* ───────── ١) الأحكام ───────── */
let apR=null,apS='sur',apN=30,busy=false;
async function scopeWords(sc,cb){let r;if(sc==='page')return needPg();const s=M.surOf(M.cur);if(sc==='sur')r=[M.SP[s],M.pageAt(s,M.AC[s-1])];else if(sc==='l2')r=[151,M.pageAt(18,110)];else r=[1,604];
 let o=[];const t0=[];for(let p=r[0];p<=r[1];p+=20)t0.push(M.load(p));t0.push(M.load(r[1]));await Promise.all(t0);
 for(let p=r[0];p<=r[1];p++){o=o.concat(await pageWords(p));if(p%80===0)await new Promise(q=>setTimeout(q))}
 return sc==='sur'?o.filter(x=>x.s===s):sc==='l2'?o.filter(x=>x.s>=7&&x.s<=18):o}
const SC=[['page','الصفحة المعروضة'],['sur','السورة المعروضة'],['l2','المستوى الثاني (الأعراف – الكهف)'],['all','المصحف كاملًا']];
const scSel=(id,v)=>`<label class="f">النطاق<select id="${id}">${SC.map(([k,l])=>`<option value="${k}"${k===v?' selected':''}>${l}</option>`).join('')}</select></label>`;
P.rul=async b=>{const t=sub.rul;const groups=[...new Set(Object.values(R).map(x=>x[0]))];
 const h=seg('rul',[['def','الأحكام'],['app','التطبيقات'],['sel','أحكام مختارة']]);
 if(t==='def'){b.innerHTML=h+groups.map(g=>`<h3>${g}</h3>`+Object.entries(R).filter(([,x])=>x[0]===g).map(([k,x])=>`<details><summary><b class="dot" style="background:${x[2]}"></b>${x[1]}</summary><p>${x[3]}</p>${x[4]?`<div class="qw">${M.word(x[4]).replace(/class="c-\w+"/g,'').replace(/font-style:normal/g,'font-style:normal;color:'+x[2])}</div>`:''}<button type="button" class="b" data-ap="${k}" style="margin-bottom:10px">عرض مواضعه</button></details>`).join('')).join('');return}
 if(t==='sel'){b.innerHTML=h+'<p class="mu">اختاري أحكامًا ليوضع خط تحت كلماتها في صفحات المصحف.</p>'+(ruleSel.size?'<button type="button" class="b" data-a="rsc">إلغاء الاختيار</button>':'')+groups.map(g=>`<h3>${g}</h3>`+Object.entries(R).filter(([,x])=>x[0]===g).map(([k,x])=>`<label class="ck"><input type="checkbox" data-rs="${k}"${ruleSel.has(k)?' checked':''}><b class="dot" style="background:${x[2]}"></b>${x[1]}</label>`).join('')).join('');return}
 b.innerHTML=h+scSel('aps',apS)+'<div id="apl"><p class="mu">جارٍ القراءة من المصحف…</p></div>';
 const tk=busy={};let W;try{W=await scopeWords(apS)}catch(e){if($('apl'))$('apl').innerHTML='<p>تعذّر التحميل، تأكدي من الاتصال.</p>';return}
 if(busy!==tk||cur!=='rul'||!$('apl'))return;
 if(!apR){const c={};W.forEach(x=>x.r.forEach(r=>(c[r]=c[r]||new Set()).add(x.s+':'+x.a)));
  $('apl').innerHTML=groups.map(g=>{const L=Object.entries(R).filter(([k,x])=>x[0]===g&&c[k]);return L.length?`<h3>${g}</h3>`+L.map(([k,x])=>`<button type="button" class="it" data-ap="${k}"><b class="dot" style="background:${x[2]}"></b><span class="g">${x[1]}</span><small>${ar(c[k].size)} آية</small></button>`).join(''):''}).join('');return}
 const m=new Map();W.forEach(x=>{const k=x.s+':'+x.a;if(!m.has(k))m.set(k,[]);m.get(k).push(x)});const L=[...m].filter(([,v])=>v.some(x=>x.r.has(apR)));
 $('apl').innerHTML=`<button type="button" class="b" data-a="apb">→ كل الأحكام</button><h3>${R[apR][1]}، ${ar(L.length)} آية</h3><p class="mu">${R[apR][3]}</p>`+L.slice(0,apN).map(([k,v])=>ayBox(k,v,x=>x.r.has(apR))).join('')+(L.length>apN?'<button type="button" class="b pr" data-a="apm">عرض المزيد</button>':'')};
function ayBox(k,v,hit,extra){const f=v.find(hit)||v[0];let a=v;if(v.length>26){const i=v.indexOf(f),s=Math.max(0,i-9);a=v.slice(s,s+24);}
 return `<div class="ay">${a!==v&&a[0]!==v[0]?'… ':''}${a.map(x=>{const t=esc(x.t);return hit(x)?`<mark>${t}</mark>`:t}).join(' ')}${a!==v&&a[a.length-1]!==v[v.length-1]?' …':''}<div class="ref"><span>${refA(f.s,f.a)}${extra||''}</span><button type="button" class="b" data-go="${f.k}">فتح الموضع</button></div></div>`}
A.apb=()=>{apR=null;apN=30;body()};A.apm=()=>{apN+=40;const y=$('tp').scrollTop;P.rul($('tbd')).then(()=>$('tp').scrollTop=y)};A.rsc=()=>{ruleSel.clear();ls('mushafRuleSel',[]);deco();body()};

/* ───────── ٢) تعلّم التجويد ───────── */
let Q=null;
P.lrn=async b=>{const t=sub.lrn;const h=seg('lrn',[['map','خريطة الأخطاء'],['srs','المراجعة المتباعدة'],['tip','التوصية'],['quz','اكتشفي الحكم']])+(isT()?'':loginNote());
 if(t==='map'){const E=mapErrs(),c=counts(E),top=Object.entries(c).sort((x,y)=>y[1].n-x[1].n).slice(0,40);
  b.innerHTML=h+`<p class="mu">تتلوّن الكلمات التي وقع فيها الخطأ بحسب عدد المرات، من التسميع الذاتي ومن تقييم المعلمة.</p>`+(isT()?`<label class="f">الطالبة<select id="mpw"><option value="">كل الطالبات</option>${TN.map(n=>`<option${n===mapWho?' selected':''}>${esc(n)}</option>`).join('')}</select></label>`+sqlNote():'')+
  `<label class="ck"><input type="checkbox" id="mpo"${mapOn?' checked':''}>إظهار الخريطة على صفحات المصحف</label><div class="rw" aria-hidden="true">${[['١','#fde047'],['٢','#fdba74'],['٣','#f9a8c0'],['٤+','#ef8a8a']].map(x=>`<span class="cn" style="background:${x[1]}">${x[0]}</span>`).join('')}</div><h3>أكثر الكلمات خطأً</h3><div id="mpl">${top.length?'':'<p class="mu">لا توجد أخطاء مسجّلة بعد.</p>'}</div>`;
  let o='';for(const [k,v] of top){const w=await wordAt(k).catch(()=>null);if(w)o+=`<button type="button" class="it" data-go="${k}"><span class="cn" style="background:${['#fde047','#fdba74','#f9a8c0','#ef8a8a'][Math.min(4,v.n)-1]}">${ar(v.n)}</span><span class="g qw">${esc(w.t)}</span><small>${refA(w.s,w.a)}${v.s.size&&!mapWho?'<br>الطالبات: '+ar(v.s.size):''}</small></button>`}
  if(top.length&&$('mpl'))$('mpl').innerHTML=o;return}
 if(t==='srs'){const now=Date.now(),L=Object.entries(D.srs).filter(x=>x[1].due),due=L.filter(x=>x[1].due<=now).sort((a,b)=>a[1].due-b[1].due);
  b.innerHTML=h+`<p class="mu">كل موضع أخطأتِ فيه يعود للمراجعة بعد يوم، ثم ثلاثة أيام، ثم أسبوع. استمعي للنطق الصحيح بصوت الحصري، ثم اضغطي «راجعتُه».</p><p><b>المطلوب اليوم: ${ar(due.length)}</b> · القادم: ${ar(L.length-due.length)}</p><div id="srl">${due.length?'':'<p>لا مواضع مطلوبة اليوم.</p>'}</div>`;
  if(due.length){const [k,v]=due[0],w=await wordAt(k);if($('srl'))$('srl').innerHTML=`<div class="big">${wh(w)}</div><p style="text-align:center">${refA(w.s,w.a)} · المرحلة ${ar(v.n+1)} من ٣</p><div class="rw"><button type="button" class="b" data-go="${k}">الموضع في المصحف</button><button type="button" class="b" data-pw="${k}"><svg class="i" aria-hidden="true"><use href="#i-sound"/></svg> الكلمة</button><button type="button" class="b" data-pa="${k}"><svg class="i" aria-hidden="true"><use href="#i-sound"/></svg> الآية</button></div><button type="button" class="b pr" data-srs="${k}">راجعتُه</button>${due.length>1?`<button type="button" class="b" style="width:100%;margin-top:6px" data-srl="${k}">تأجيل إلى آخر القائمة</button>`:''}`}
  return}
 if(t==='tip'){const c={};myErr().forEach(e=>{if(R[e.c])c[e.c]=(c[e.c]||0)+1});for(const r in D.quiz){const z=D.quiz[r];if(z.n-z.k>0)c[r]=(c[r]||0)+z.n-z.k}
  const L=Object.entries(c).filter(x=>x[1]>1).sort((a,b)=>b[1]-a[1]);b.innerHTML=h+'<p class="mu">إذا تكرر الخطأ في حكم مرتين أو أكثر، سواء في التسميع أو الاختبار، ظهر هنا لتتدربي عليه في آيات محفوظك.</p>'+(L.length?L.map(([k,n])=>`<div class="note"><b>${R[k][1]}</b> — تكرر الخطأ ${ar(n)} مرات<p>${R[k][3]}</p><button type="button" class="b" data-tip="${k}">تدرّبي عليه في آيات المستوى الثاني</button></div>`).join(''):'<p>لا يوجد حكم تكرر فيه الخطأ.</p>');return}
 const W=(await needPg()).filter(x=>QZ.some(r=>x.r.has(r)));if(cur!=='lrn'||sub.lrn!=='quz')return;
 if(!Q||Q.p!==M.cur){const x=W[Math.floor(Math.random()*W.length)];if(!x){b.innerHTML=h+'<p>لا كلمات مناسبة في هذه الصفحة.</p>';return}
  const g=QZ.filter(r=>x.r.has(r));const weak=g.sort((a,b)=>((D.quiz[a]||{n:0}).n)-((D.quiz[b]||{n:0}).n));const r=weak[0];const ds=QZ.filter(z=>!x.r.has(z)).sort(()=>Math.random()-.5).slice(0,2);
  Q={p:M.cur,x,r,o:[r,...ds].sort(()=>Math.random()-.5),a:null}}
 qzK=Q.x.k;deco();const el=document.querySelector('.page .tqz');if(el&&Q.a==null)el.scrollIntoView({block:'nearest'});
 b.innerHTML=h+`<p>ما الحكم التجويدي في الكلمة المظلّلة في الصفحة؟</p><div class="big">${esc(Q.x.t)}</div><p class="mu" style="text-align:center">${refA(Q.x.s,Q.x.a)}</p>${Q.o.map(r=>`<button type="button" class="b ${Q.a?(r===Q.r?'ok':r===Q.a?'no':''):''}" style="display:block;width:100%;margin:6px 0" data-qa="${r}" ${Q.a?'disabled':''}>${R[r][1]}</button>`).join('')}`+(Q.a?`<p role="status"><b>${Q.a===Q.r?'إجابة صحيحة!':'الصواب: '+R[Q.r][1]}</b><br>أحكام الكلمة: ${QZ.filter(r=>Q.x.r.has(r)).map(r=>R[r][1]).join('، ')}</p><p class="mu">${R[Q.r][3]}</p><button type="button" class="b pr" data-a="qzn">كلمة أخرى</button>`:'')+
 (Object.keys(D.quiz).length?`<h3>مستوى إتقانك</h3>${Object.entries(D.quiz).sort((a,b)=>b[1].n-a[1].n).map(([r,z])=>`<div class="rw" style="border-bottom:1px solid var(--line);padding:4px 0"><span>${R[r]?R[r][1]:r}</span><span style="text-align:end" class="mu">${ar(z.k)} من ${ar(z.n)} · ${z.n>=5&&z.k/z.n>=.8?'متقنة':'قيد التعلّم'}</span></div>`).join('')}`:'')};
A.qzn=()=>{Q=null;body()};
let pwA=null;
async function playWord(k,whole){const {s,a}=PK(k);try{const d=await M.hzData(s,'h');M.hzStop();const L=d.f.filter(x=>whole?x[2].startsWith(s+':'+a+':'):x[2]===k);if(!L.length)throw 0;const t0=L[0][0]/1000,t1=L[L.length-1][1]/1000;
 if(!pwA){pwA=new Audio();pwA.addEventListener('timeupdate',()=>{if(pwA.currentTime>=pwA._e)pwA.pause()})}pwA._e=t1+.05;const f=()=>{pwA.currentTime=Math.max(0,t0-.05);pwA.play().catch(()=>toast('اضغطي مرة أخرى للتشغيل'))};if(pwA._u!==d.url){pwA._u=d.url;pwA.src=d.url;pwA.addEventListener('loadedmetadata',f,{once:true});pwA.load()}else f()}catch(e){toast('تعذّر تحميل الصوت، تأكدي من الاتصال')}}

/* ───────── ٣) الاستماع والتكرار ───────── */
const LS=Object.assign({m:'page',r:1,e:1,v:1,f:true,w:true,s:0,a:1,b:1},lg('mushafListen',{}));
let LT=0;
P.aud=b=>{const s=LS.s||M.surOf(M.cur),n=M.AC[s-1],H=M.HZ,on=H.on;const sp=M.hzSpd();
 b.innerHTML=`<label class="f">القارئ<select id="lrc">${Object.entries(M.RCS).map(([k,r])=>`<option value="${k}"${k===M.rc?' selected':''}>${r.n}</option>`).join('')}</select></label>
 <button type="button" class="b pr" data-a="lpl">${on?'⏹ إيقاف التلاوة':'▶ ابدئي الاستماع'}</button>
 <h3>الاستماع من آية</h3><p class="mu">اضغطي على الآية في الصفحة لتبدأ التلاوة منها، أو اكتبي رقمها.</p><div class="g2"><label class="f">السورة${surSel('lns',M.surOf(M.cur))}</label><label class="f">رقم الآية<input id="lna" type="text" inputmode="numeric" maxlength="3" autocomplete="off" enterkeyhint="go"></label></div><button type="button" class="b" style="width:100%;margin-top:8px" data-a="lnm">استمعي من هذه الآية</button>
 <label class="f">موضع التلاوة <span id="ltm"></span><input type="range" id="lpos" min="0" max="1000" value="0" aria-label="موضع التلاوة"></label>
 <div class="g2"><label class="f">السرعة<select id="lsp">${[[.75,'أبطأ'],[1,'عادية'],[1.25,'أسرع قليلًا'],[1.5,'سريعة']].map(([v,l])=>`<option value="${v}"${v===sp?' selected':''}>${l}</option>`).join('')}</select></label><label class="f">مستوى الصوت<input type="range" id="lvo" min="0" max="1" step=".05" value="${LS.v}"></label></div>
 <h3>التكرار والحفظ</h3><label class="f">نمط الاستماع<select id="lmo">${[['page','الصفحة المعروضة'],['sur','السورة كاملة'],['rng','من آية إلى آية'],['one','الآية المحددة في الصفحة']].map(([k,l])=>`<option value="${k}"${LS.m===k?' selected':''}>${l}</option>`).join('')}</select></label>
 ${LS.m==='rng'?`<label class="f">السورة${surSel('lsu',s)}</label><div class="g2"><label class="f">من آية<input id="lfa" type="number" inputmode="numeric" min="1" max="${n}" value="${Math.min(LS.a,n)}"></label><label class="f">إلى آية<input id="lta" type="number" inputmode="numeric" min="1" max="${n}" value="${Math.min(LS.b,n)}"></label></div>`:''}
 ${LS.m==='one'?`<p class="mu">${SEL?'الآية المحددة: '+refA(...SEL.split(':').map(Number)):'اضغطي على آية في الصفحة لتتكرر وحدها.'}</p>`:''}
 <div class="g2"><label class="f">تكرار كل آية<select id="lea">${[1,2,3,5,7,10].map(v=>`<option value="${v}"${v===LS.e?' selected':''}>${v===1?'مرة واحدة':ar(v)+' مرات'}</option>`).join('')}</select></label><label class="f">تكرار المقطع<select id="lre">${[1,2,3,5,7,10,0].map(v=>`<option value="${v}"${v===LS.r?' selected':''}>${v===0?'بلا توقف':v===1?'مرة واحدة':ar(v)+' مرات'}</option>`).join('')}</select></label></div>
 <label class="ck"><input type="checkbox" id="lfo"${LS.f?' checked':''}>متابعة الآية أثناء الاستماع (تظليل الآية وتقليب الصفحات)</label>
 <label class="ck"><input type="checkbox" id="lwo"${LS.w?' checked':''}>تظليل الكلمة المقروءة</label><p class="mu">في الآيفون والآيباد يُضبط مستوى الصوت من أزرار الجهاز.</p>`;
 clearInterval(LT);const f=x=>{x=Math.floor(x||0);return ar(Math.floor(x/60)+':'+String(x%60).padStart(2,'0'))};LT=setInterval(()=>{const r=$('lpos');if(!r||cur!=='aud'){clearInterval(LT);return}const a=M.HZ.a;if(a&&a.duration&&M.HZ.on&&document.activeElement!==r)r.value=a.currentTime/a.duration*1000;$('ltm').textContent=a&&a.duration?f(a.currentTime)+' / '+f(a.duration):'';const q=document.querySelector('[data-a=lpl]');q.textContent=M.HZ.on?'⏹ إيقاف التلاوة':'▶ ابدئي الاستماع'},400)};
/* الاستماع من آية بلمسها أو برقمها */
let FROM=null;const cmpA=(x,y)=>x[0]-y[0]||x[1]-y[1];
async function playAy(ay){const H=M.HZ,f=ay.split(':').map(Number),now=H.on?(H.k?H.k.slice(0,H.k.lastIndexOf(':')):H.at):H.bz?H.at:'';M.hzStop();
 if(now===ay){H.bz=0;H.at='';return}
 M.hzOpen();H.at=ay;H.bz=1;hay=ay;deco();
 if(cur==='aud'){if(LS.m==='one')SEL=ay;FROM=f;try{await A.lpl(1)}finally{FROM=null;if(H.at===ay)H.bz=0}if(cur==='aud'&&LS.m==='one')body();return}
 const b=$('hz');b.textContent='…';H.fol=LS.f;H.wh=LS.w;
 try{if(await M.hzStart(...f)===false)return;H.bz=0;const P=H.pend;if(P&&cmpA(f,P.f)>=0&&cmpA(f,P.t)<=0){H.to=P.t;H.w=cmpA(f,P.f)?null:P.w}if(H.a)H.a.volume=LS.v}
 catch(e){if(H.at!==ay)return;H.bz=0;M.hzStop();toast('تعذّر تحميل التلاوة، تأكدي من الاتصال')}}
A.lnm=async()=>{const s=+$('lns').value,n=M.AC[s-1],a=num($('lna').value);if(!(a>=1&&a<=n)){toast('سورة '+M.SURA[s-1]+' آياتها '+ar(n)+'، فاكتبي رقمًا من ١ إلى '+ar(n));return}
 M.hzOpen();M.hzStop();M.HZ.at='';const p=M.pageAt(s,a);if(p!==M.cur){M.HZ.auto=true;await M.show(p)}await playAy(s+':'+a)};
A.lpl=async(go)=>{if(M.HZ.on&&go!==1){M.hzStop();hay=null;deco();return}M.hzOpen();
 let f,t;const s=LS.s||M.surOf(M.cur);
 if(LS.m==='sur'){const q=M.surOf(M.cur);f=[q,1];t=[q,M.AC[q-1]]}else if(LS.m==='rng'){const n=M.AC[s-1],a=Math.min(n,Math.max(1,LS.a)),b2=Math.min(n,Math.max(1,LS.b));if(b2<a){toast('آية النهاية قبل آية البداية');return}f=[s,a];t=[s,b2]}
 else if(LS.m==='one'){if(!SEL){toast('اضغطي على آية في الصفحة أولًا');return}f=t=SEL.split(':').map(Number)}
 else{const w=await needPg();f=[w[0].s,w[0].a];const z=w[w.length-1];t=[z.s,z.a]}
 if(FROM&&LS.m!=='one'){if(cmpA(FROM,t)>0||cmpA(FROM,f)<0){t=[FROM[0],M.AC[FROM[0]-1]]}f=FROM}
 const H=M.HZ;H.fol=LS.f;H.wh=LS.w;
 const list=[];if(LS.e>1){let [x,y]=f;while(x<t[0]||(x===t[0]&&y<=t[1])){for(let i=0;i<LS.e;i++)list.push({f:[x,y],t:[x,y]});y++;if(y>M.AC[x-1]){x++;y=1}}}else list.push({f,t});
 let i=0,rd=1;const next=()=>{i++;if(i>=list.length){if(LS.r&&rd>=LS.r){hay=null;setTimeout(deco);return null}rd++;i=0}return list[i]};
 document.querySelector('[data-a=lpl]').textContent='جارٍ التحميل…';
 const p=M.pageAt(...f);if(p!==M.cur){H.auto=true;await M.show(p)}
 try{if(await M.hzStart(...list[0].f)===false)return;H.to=list[0].t;H.next=next;if(H.a)H.a.volume=LS.v}catch(e){M.hzStop();toast('تعذّر تحميل التلاوة، تأكدي من الاتصال')}};

/* ───────── ٤) أدوات الشرح ───────── */
const IC=['#eab308','#16803c','#1d5fd0','#c2185b','#dc2626','#ea7317','#6d28d9','#0e9aa7','#5b3716','#111827'];
let IK={t:'hl',c:IC[0],w:4},inkOn=false,INK={},stroke=null,redo=[];
const inkKey=p=>'mushafInk|'+who()+'|'+p;
const inkOf=p=>INK[inkKey(p)]||(INK[inkKey(p)]=lg(inkKey(p),[]));
const inkSave=()=>{const k=inkKey(M.cur),v=INK[k];if(v.length){if(!ls(k,v))toast('امتلأت مساحة الحفظ في المتصفح، امسحي بعض الصفحات')}else try{localStorage.removeItem(k)}catch(e){}};
function inkSize(){const pg=$('pg');let c=$('ink');if(!c||c.parentNode!==pg){if(c)c.remove();c=document.createElement('canvas');c.id='ink';pg.appendChild(c);inkBind(c)}c.classList.toggle('on',inkOn);const r=c.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);c.width=Math.round(r.width*d);c.height=Math.round(r.height*d);inkDraw()}
function one(x,s,W){const [t,c,w,...p]=s;x.save();x.lineCap=x.lineJoin='round';x.strokeStyle=c;const u=W/1.3/100;
 if(t==='er'){x.globalCompositeOperation='destination-out';x.lineWidth=w*u*1.1;x.strokeStyle='#000'}else if(t==='hl'){x.globalAlpha=.38;x.lineWidth=w*u*1.25;x.lineCap='butt'}else x.lineWidth=w*u*(t==='ul'?.16:.13);
 x.beginPath();const H=W/1.3;x.moveTo(p[0]*H,p[1]*H);if(p.length===2)x.lineTo(p[0]*H+.1,p[1]*H);for(let i=2;i<p.length;i+=2)x.lineTo(p[i]*H,p[i+1]*H);x.stroke();x.restore()}
function inkDraw(){const c=$('ink');if(!c||!M)return;const x=c.getContext('2d');x.clearRect(0,0,c.width,c.height);inkOf(M.cur).forEach(s=>one(x,s,c.width));if(stroke)one(x,stroke,c.width)}
function inkBind(c){const pt=e=>{const r=c.getBoundingClientRect(),u=r.width/1.3;return [+((e.clientX-r.left)/u).toFixed(3),+((e.clientY-r.top)/u).toFixed(3)]};let id=null;
 c.addEventListener('pointerdown',e=>{if(!inkOn||id!=null)return;e.preventDefault();id=e.pointerId;try{c.setPointerCapture(id)}catch(x){}stroke=[IK.t,IK.c,IK.w,...pt(e)];inkDraw()});
 c.addEventListener('pointermove',e=>{if(id!==e.pointerId||!stroke)return;const ev=e.getCoalescedEvents?e.getCoalescedEvents():[];(ev.length?ev:[e]).forEach(v=>{const q=pt(v);if(IK.t==='ul'||IK.t==='hl')stroke=[...stroke.slice(0,5),q[0],stroke[4]];else{const n=stroke.length;if(Math.hypot(q[0]-stroke[n-2],q[1]-stroke[n-1])>.003)stroke.push(...q)}});inkDraw()});
 const up=e=>{if(id!==e.pointerId)return;id=null;if(stroke){inkOf(M.cur).push(stroke);stroke=null;inkSave();inkDraw()}};c.addEventListener('pointerup',up);c.addEventListener('pointercancel',up);
 ['touchstart','touchend'].forEach(t=>c.addEventListener(t,e=>{if(inkOn)e.stopPropagation()},{passive:true}))}
function inkMode(v){inkOn=v;const c=$('ink');if(c)c.classList.toggle('on',v)}
P.ink=b=>{const w0=M.surOf(M.cur),L=D.am.l;b.innerHTML=`<div class="sg">${[['hl','تلوين'],['ul','تسطير'],['pn','قلم'],['er','ممحاة'],['mk','علامة آية']].map(([k,l])=>`<button type="button" data-ik="${k}" class="${IK.t===k&&(inkOn||k==='mk')?'on':''}">${l}</button>`).join('')}</div>
 <p class="mu">اللون</p><div class="cl">${IC.map((c,i)=>`<button type="button" data-ic="${c}" class="${c===IK.c?'on':''}" style="background:${c}" aria-label="لون ${ar(i+1)}"></button>`).join('')}</div>
 <label class="f">حجم الفرشاة (${ar(IK.w)})<input type="range" id="ikw" min="1" max="12" value="${IK.w}"></label>
 <p class="mu">${IK.t==='mk'?'اضغطي على أي آية في الصفحة لوضع نجمة عندها أو إزالتها.':inkOn?'اكتبي أو لوّني على ورقة المصحف مباشرة. اضغطي «إنهاء التعليم» للعودة إلى القراءة.':'اختاري أداة للبدء.'} يُحفظ التعليم على هذا الجهاز.</p>
 ${inkOn?'<button type="button" class="b pr" data-a="ikx">إنهاء التعليم</button>':''}<div class="rw"><button type="button" class="b" data-a="iku">تراجع</button><button type="button" class="b dn" data-a="ikc">مسح تعليم الصفحة</button></div>
 <h3>تعليم الآيات بعلامة</h3><p class="mu">من سورة ${M.SURA[w0-1]}</p><div class="g2"><label class="f">من آية<input id="mfa" type="number" inputmode="numeric" min="1" max="${M.AC[w0-1]}"></label><label class="f">إلى آية<input id="mta" type="number" inputmode="numeric" min="1" max="${M.AC[w0-1]}"></label></div><button type="button" class="b" style="width:100%;margin-top:8px" data-a="mkr">تعليم الآيات</button>
 <h3>الآيات المعلّمة (${ar(L.length)})</h3>${L.map(k=>{const [s,a]=k.split(':').map(Number);return `<div class="rw"><button type="button" class="it" style="margin:0" data-go="${k}:1"><span class="g">★ ${refA(s,a)}</span></button><button type="button" class="b dn" style="flex:0 0 46px" data-md="${k}" aria-label="حذف العلامة">✕</button></div>`}).join('')||'<p class="mu">لا آيات معلّمة بعد.</p>'}`};
const setAm=l=>{D.am={t:Date.now(),l:[...new Set(l)].sort((x,y)=>{const a=x.split(':'),b=y.split(':');return a[0]-b[0]||a[1]-b[1]})};save();deco()};
A.ikx=()=>{inkMode(false);body()};A.iku=()=>{inkOf(M.cur).pop();inkSave();inkDraw()};
A.ikc=()=>{const l=inkOf(M.cur);if(!l.length)return;if(!A.ikc.a){A.ikc.a=1;toast('اضغطي مرة أخرى لمسح كل تعليم هذه الصفحة');setTimeout(()=>A.ikc.a=0,3000);return}A.ikc.a=0;INK[inkKey(M.cur)]=[];inkSave();inkDraw()};
A.mkr=()=>{const s=M.surOf(M.cur),n=M.AC[s-1],a=+$('mfa').value,b=+$('mta').value||a;if(!(a>=1&&b>=a&&b<=n)){toast('تأكدي من أرقام الآيات');return}const l=[];for(let i=a;i<=b;i++)l.push(s+':'+i);setAm(D.am.l.concat(l));body()};

/* ───────── ٥) الوسوم ───────── */
let bc='#1d5fd0';
P.bmk=async b=>{const w=await needPg();if(cur!=='bmk')return;const ks=[...new Set(w.map(x=>x.s+':'+x.a))];const v=SEL&&ks.includes(SEL)?SEL:ks[0];
 b.innerHTML=`<label class="f">موضع المتابعة<select id="bks">${ks.map(k=>`<option value="${k}"${k===v?' selected':''}>${M.SURA[k.split(':')[0]-1]} — الآية ${ar(k.split(':')[1])}</option>`).join('')}</select></label><label class="f">اسم الوسم (اختياري)<input id="bkn" maxlength="40" placeholder="مثل: وردي اليومي أو المراجعة"></label><p class="mu" style="margin-top:10px">لون الوسم</p><div class="cl">${['#c8890e','#16803c','#1d5fd0','#a8325c','#6d28d9','#c2541b'].map((c,i)=>`<button type="button" data-bc="${c}" class="${c===bc?'on':''}" style="background:${c}" aria-label="لون ${ar(i+1)}"></button>`).join('')}</div><button type="button" class="b pr" data-a="bka">إضافة وسم متابعة</button><h3>المواضع المحفوظة</h3>${D.bm.l.map(x=>{const [s,a]=x.k.split(':').map(Number);return `<div class="rw"><button type="button" class="it" style="margin:0" data-go="${x.k}:1"><b class="dot" style="background:${x.c}"></b><span class="g">${esc(x.n||'وسم متابعة')}<br><small>${refA(s,a)} · صفحة ${ar(M.pageAt(s,a))}</small></span></button><button type="button" class="b dn" style="flex:0 0 46px" data-bd="${x.i}" aria-label="حذف الوسم">✕</button></div>`}).join('')||'<p class="mu">لم تُضف وسوم بعد.</p>'}`};
A.bka=()=>{const k=$('bks').value;D.bm={t:Date.now(),l:[{i:uid(),k,n:$('bkn').value.trim(),c:bc},...D.bm.l.filter(x=>x.k!==k)]};save();deco();body();toast('أُضيف الوسم')};

/* ───────── ٦) التسميع الذاتي ───────── */
const RS=Object.assign({r:'page',s:0,a:1,b:7,m:'voice'},{});let hidM='all',C=null,MR=null,RCL=[],lastRep=null;
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
function wardRange(){const p=M.HZ.pend;return p?p:null}
const rngUI=()=>`<label class="f">المقطع<select id="rcr">${wardRange()?`<option value="ward"${RS.r==='ward'?' selected':''}>الورد الحالي</option>`:''}<option value="page"${RS.r==='page'?' selected':''}>آيات الصفحة المعروضة</option><option value="rng"${RS.r==='rng'?' selected':''}>من آية إلى آية</option></select></label>${RS.r==='rng'?`<label class="f">السورة${surSel('rsu',RS.s||M.surOf(M.cur))}</label><div class="g2"><label class="f">من آية<input id="rfa" type="number" inputmode="numeric" min="1" value="${RS.a}"></label><label class="f">إلى آية<input id="rta" type="number" inputmode="numeric" min="1" value="${RS.b}"></label></div>`:''}`;
async function rng(){if(RS.r==='ward'&&wardRange()){const w=wardRange();return rangeWords(...w.f,...w.t)}if(RS.r==='rng'){const s=RS.s||M.surOf(M.cur),n=M.AC[s-1],a=Math.max(1,Math.min(n,RS.a)),b=Math.max(a,Math.min(n,RS.b));return rangeWords(s,a,s,b)}return needPg()}
const rngName=W=>{const a=W[0],b=W[W.length-1];return a.s===b.s?`${M.SURA[a.s-1]} ${ar(a.a)} – ${ar(b.a)}`:`${refA(a.s,a.a)} – ${refA(b.s,b.a)}`};
P.rec=async b=>{const t=sub.rec;
 if(RCT){recUI(b);return}
 const h=seg('rec',[['self','المسمّع الذاتي'],['hid','الحفظ الغيبي'],['cmp','أكملي الآية'],['sim','المتشابهات'],['mic','التسجيل']]);
 if(t==='self'){if(!SR&&RS.m==='voice')RS.m='hand';
  b.innerHTML=h+loginNote()+(lastRep||'')+`<p class="mu">سمّعي من حفظك والكلمات مخفية، واستعيني بثلاث كلمات عند التعثر.</p>${rngUI()}<label class="f">طريقة المتابعة<select id="rcm"><option value="voice"${RS.m==='voice'?' selected':''}${SR?'':' disabled'}>متابعة صوتية${SR?'':' (غير متاحة في هذا المتصفح)'}</option><option value="hand"${RS.m==='hand'?' selected':''}>متابعة يدوية</option></select></label>
  <div class="note">${RS.m==='voice'?'تنكشف الكلمات التي تعرّف عليها المتصفح أثناء قراءتك، وقد يُرسل الصوت إلى خدمة المتصفح لمعالجته. الصوت غير الواضح لا يُحسب خطأ.<br>':''}<b>أخطاء الحركات والتجويد لا تُكتشف آليًا</b>، فسجّليها بنفسك أو في التسميع عند معلمتك.</div><button type="button" class="b pr" data-a="rcs">ابدئي التسميع</button><h3>جلساتي السابقة</h3>${D.ses.l.slice(0,12).map(x=>`<div class="it" style="cursor:default"><span class="g">${esc(x.r)}<br><small>${new Date(x.t).toLocaleDateString('ar-SA')}، ${ar(x.w)} كلمة</small></span><small>الأخطاء ${ar(x.e)}<br>المساعدة ${ar(x.h)}</small></div>`).join('')||'<p class="mu">لا جلسات بعد.</p>'}`;return}
 if(t==='hid'){b.innerHTML=h+`<p class="mu">تُخفى الكلمات من الصفحة المعروضة. اضغطي على الكلمة لكشفها.</p><div class="sg">${[['all','إخفاء الكل'],['fst','إبقاء أول الآية'],['alt','كلمة وكلمة'],['end','أواخر الآي']].map(([k,l])=>`<button type="button" data-hm="${k}" class="${HID&&hidM===k?'on':''}">${l}</button>`).join('')}</div><button type="button" class="b" style="width:100%" data-a="hof">إظهار الكل</button>`;return}
 if(t==='cmp'){b.innerHTML=h+scSel('cms',cmS)+'<div id="cmb"><p class="mu">جارٍ التحضير…</p></div>';await cmp();return}
 if(t==='sim'){b.innerHTML=h+`<p class="mu">${SEL?'الآية المحددة: <b>'+refA(...SEL.split(':').map(Number))+'</b>':'اضغطي على آية في الصفحة لترَي المواضع التي تشترك معها في أربع كلمات متتالية فأكثر.'}</p><div class="note">هذه مقارنة لفظية آلية لنص المصحف كله، وليست من كتاب في المتشابهات.</div><div id="smb"></div>`;if(SEL)sims();return}
 b.innerHTML=h+`<p class="mu">سجّلي تلاوتك ثم قارنيها بتلاوة القارئ. يبقى التسجيل على جهازك، ويزول عند إغلاق الصفحة ما لم تحفظيه.</p><button type="button" class="b pr" data-a="mic">${MR&&MR.state==='recording'?'⏹ إيقاف التسجيل':'⏺ ابدئي التسجيل'}</button>${RCL.map((x,i)=>`<h3>التسجيل ${ar(RCL.length-i)} · ${esc(x.n)}</h3><audio controls src="${x.u}"></audio><div class="rw"><a class="b" style="text-align:center;text-decoration:none" href="${x.u}" download="tilawa-${RCL.length-i}.${x.e}">حفظ على الجهاز</a><button type="button" class="b dn" data-rd="${i}">حذف</button></div>`).join('')}`};
A.mic=async()=>{if(MR&&MR.state==='recording'){MR.stop();return}try{const s=await navigator.mediaDevices.getUserMedia({audio:true});M.hzStop();MR=new MediaRecorder(s);const ch=[],nm='صفحة '+ar(M.cur);MR.ondataavailable=e=>ch.push(e.data);MR.onstop=()=>{s.getTracks().forEach(t=>t.stop());const ty=MR.mimeType||'audio/mp4',bl=new Blob(ch,{type:ty});RCL.unshift({u:URL.createObjectURL(bl),n:nm,e:/mp4/.test(ty)?'m4a':/ogg/.test(ty)?'ogg':'webm'});MR=null;if(cur==='rec')body()};MR.start();body()}catch(e){toast('لم يُسمح باستخدام الميكروفون في هذه الصفحة')}};
A.hof=()=>{HID=null;deco();body()};
async function hide(m){hidM=m;const W=await needPg();HID=new Set(W.filter((x,i)=>m==='all'||(m==='fst'&&x.w>1)||(m==='alt'&&x.w%2===0)||(m==='end'&&(x.last||(W[i+1]&&W[i+1].last)))).map(x=>x.k));deco();if(cur==='rec')body()}
/* أكملي الآية */
let cmS='page';
async function cmp(){let W;try{W=await scopeWords(cmS)}catch(e){return}if(!$('cmb'))return;
 if(!C){const m={};W.forEach(x=>(m[x.s+':'+x.a]=m[x.s+':'+x.a]||[]).push(x));const L=Object.values(m).filter(v=>v.length>=6);if(L.length<3){$('cmb').innerHTML='<p>آيات هذا النطاق قليلة أو قصيرة، اختاري نطاقًا أوسع.</p>';return}
  const pick=a=>a[Math.floor(Math.random()*a.length)];for(let z=0;z<40&&!C;z++){const v=pick(L),cut=3+Math.floor(Math.random()*(v.length-5)),n=Math.min(3,v.length-cut),an=v.slice(cut,cut+n).map(x=>x.t).join(' ');const o=new Set([an]);for(let y=0;y<60&&o.size<3;y++){const u=pick(L);if(u===v)continue;const c=2+Math.floor(Math.random()*(u.length-4));const t=u.slice(c,c+n).map(x=>x.t).join(' ');if(base(t)!==base(an)&&![...o].some(q=>base(q)===base(t)))o.add(t)}if(o.size===3)C={v,cut,an,o:[...o].sort(()=>Math.random()-.5),a:null}}
  if(!C)return}
 const q=C.v.slice(Math.max(0,C.cut-12),C.cut);$('cmb').innerHTML=`<div class="ay">${C.cut>12?'… ':''}${q.map(x=>esc(x.t)).join(' ')} <b>……</b><div class="ref">${refA(C.v[0].s,C.v[0].a)}</div></div>${C.o.map((o,i)=>`<button type="button" class="b qw ${C.a!=null?(o===C.an?'ok':i===C.a?'no':''):''}" style="display:block;width:100%;margin:6px 0" data-ca="${i}" ${C.a!=null?'disabled':''}>${esc(o)}</button>`).join('')}${C.a!=null?`<p role="status"><b>${C.o[C.a]===C.an?'أحسنتِ، إجابة صحيحة!':'راجعي الموضع في المصحف.'}</b></p><div class="rw"><button type="button" class="b" data-go="${C.v[C.cut].k}">فتح الموضع</button></div><button type="button" class="b pr" data-a="cmn">آية أخرى</button>`:''}`}
A.cmn=()=>{C=null;cmp()};
/* المتشابهات اللفظية */
let GR=null;
async function grams(){if(GR)return GR;const W=await scopeWords('all'),m=new Map();W.forEach(x=>{const k=x.s+':'+x.a;if(!m.has(k))m.set(k,[]);m.get(k).push(x)});const g=new Map();m.forEach((v,k)=>{const b=v.map(x=>base(x.t));v.b=b;for(let i=0;i+4<=b.length;i++){const q=b.slice(i,i+4).join(' ');if(!g.has(q))g.set(q,[]);g.get(q).push([k,i])}});return GR={m,g}}
async function sims(){const box=$('smb'),me=SEL;box.innerHTML='<p class="mu">جارٍ البحث في المصحف كاملًا…</p>';let G;try{G=await grams()}catch(e){box.innerHTML='<p>تعذّر التحميل، تأكدي من الاتصال.</p>';return}
 if(SEL!==me||!$('smb'))return;const v=G.m.get(me),b=v.b,best={};for(let i=0;i+4<=b.length;i++)(G.g.get(b.slice(i,i+4).join(' '))||[]).forEach(([k,j])=>{if(k===me)return;const u=G.m.get(k).b;let n=4;while(i+n<b.length&&j+n<u.length&&b[i+n]===u[j+n])n++;if(!best[k]||best[k].n<n)best[k]={i,j,n}});
 const L=Object.entries(best).sort((x,y)=>y[1].n-x[1].n),sh=L.slice(0,20);$('smb').innerHTML=L.length?`<p><b>${ar(L.length)}</b> ${L.length>10?'موضعًا':'مواضع'}${L.length>20?'، يُعرض أقربها':''}. المظلَّل هو المشترك.</p>`+sh.map(([k,z])=>{const u=G.m.get(k),S1=new Set(u.slice(z.j,z.j+z.n));return ayBox(k,u,x=>S1.has(x),`، ${ar(z.n)} كلمات مشتركة`)}).join(''):'<p>لا مواضع تشترك معها في أربع كلمات متتالية.</p>'}
/* المسمّع */
const sk=t=>t.replace(/و\u0670/g,'').replace(MKS,'').replace(/[اأإآٱىءؤئ\u0654]/g,'').replace(/ة/g,'ه').replace(/[^\u0621-\u064a]/g,'');
function lev(a,b){const n=a.length,m=b.length;let p=[...Array(m+1).keys()];for(let i=1;i<=n;i++){const c=[i];for(let j=1;j<=m;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[m]}
const near=(e,t)=>e===t||(Math.max(e.length,t.length)>=3&&lev(e,t)<=(e.length<=5?1:2));
const muq=x=>/^(ا?ل\u0653|[^\u064e-\u0650]*\u0653[^\u064e-\u0650]*$)/.test(x.t)&&x.a<=2&&x.w<=1&&!/[\u064e-\u0650]/.test(x.t.replace(/\u06da/,''))||/^(طه|يس|حم|ق|ن|ص|طس|طسم|كهيعص|عسق|الم|المص|الر|المر)$/.test(base(x.t))&&x.a<=2;
function align(txt,i,fin){const T=txt.split(/\s+/).map(sk).filter(Boolean),E=RCT.W;let miss=0;
 for(let j=0;j<T.length&&i<E.length;j++){while(i<E.length&&(muq(E[i])||!E[i].q))i++;if(i>=E.length)break;const e=E[i].q,t=T[j];
  if(near(e,t)){i++;miss=0;continue}if(T[j+1]&&near(e,t+T[j+1])){i++;j++;miss=0;continue}
  if(E[i+1]&&t.length>=3&&near(e+E[i+1].q,t)){i+=2;miss=0;continue}
  if(i&&near(E[i-1].q,t))continue;
  let sk2=0;for(const d of [1,2])if(E[i+d]&&E[i+d].q.length>=3&&E[i+d].q===t&&T[j+1]&&E[i+d+1]&&near(E[i+d+1].q,T[j+1])){sk2=d;break}
  if(sk2){if(fin)for(let z=0;z<sk2;z++)recErr(i+z,'hf',true);i+=sk2+1;continue}miss++}
 while(i<E.length&&(muq(E[i])||!E[i].q))i++;
 if(fin&&miss&&i<E.length){RCT.bad=RCT.badI===i?RCT.bad+1:1;RCT.badI=i;RCT.msg=RCT.bad>1?'القراءة مختلفة عند الكلمة المظللة. أعيديها، أو اضغطي «ساعديني»، أو سجّليها خطأ.':'أعيدي من الكلمة المظللة بوضوح.'}else if(fin)RCT.msg='';return i}
function recErr(i,c,au){const w=RCT.W[i];if(!w||RCT.err.some(e=>e.k===w.k&&e.c===c))return;RCT.err.push({k:w.k,c,t:w.t,au})}
async function recSet(i){RCT.i=Math.max(0,Math.min(RCT.W.length,i));const w=RCT.W[Math.min(RCT.i,RCT.W.length-1)];if(w.p!==M.cur)await M.show(w.p);deco();const e=document.querySelector('.page .tnow');if(e){const r=e.getBoundingClientRect(),lim=innerWidth<700?innerHeight/2:innerHeight;if(r.top<20||r.bottom>lim-20)scrollBy({top:r.top-lim*.35,behavior:'smooth'})}if(RCT&&RCT.i>=RCT.W.length)recEnd();else recMsg()}
A.rcs=async()=>{let W;try{W=await rng()}catch(e){toast('تعذّر تحميل المقطع');return}if(!W.length){toast('تأكدي من المقطع');return}M.hzStop();HID=null;W.forEach(x=>x.q=sk(x.t));RCT={W,i:0,ix:{},err:[],h:0,m:RS.m,base:0,bad:0,badI:-1,msg:''};W.forEach((x,i)=>RCT.ix[x.k]=i);lastRep=null;if(RCT.m==='voice')listen();body();recSet(0)};
function listen(){const me=RCT;let r;try{r=new SR()}catch(e){me.m='hand';return}me.rec=r;r.lang='ar-SA';r.continuous=true;r.interimResults=true;
 r.onresult=e=>{if(RCT!==me)return;let it='';for(let i=e.resultIndex;i<e.results.length;i++){const x=e.results[i],t=x[0].transcript;if(x.isFinal){me.base=Math.max(align(t,me.base,true),me.base);it=''}else it+=' '+t}let n=me.base;if(it)n=Math.max(n,align(it,me.base,false));if(n!==me.i)recSet(n);else recMsg()};
 r.onerror=e=>{if(RCT!==me)return;if(e.error==='not-allowed'||e.error==='service-not-allowed'||e.error==='audio-capture'){me.m='hand';me.msg='لم يُسمح بالميكروفون، فتحولنا إلى المتابعة اليدوية.';body()}};
 r.onend=()=>{if(RCT===me&&me.m==='voice'){me.base=me.i;setTimeout(()=>{if(RCT===me)try{r.start()}catch(e){}},250)}};
 try{r.start()}catch(e){me.m='hand'}}
function recMsg(){const m=$('rmg');if(m&&RCT){m.textContent=RCT.msg||(RCT.m==='voice'?'أستمع إليك… اقرئي من الكلمة المظللة.':'اقرئي من حفظك ثم اكشفي للتأكد.');$('rpr').textContent=`${ar(RCT.i)} من ${ar(RCT.W.length)} كلمة · أخطاء ${ar(RCT.err.length)} · مساعدة ${ar(RCT.h)}`}}
function recUI(b){b.innerHTML=`<p><b>${rngName(RCT.W)}</b></p><p id="rpr"></p><div class="note" id="rmg" role="status"></div><div class="rw"><button type="button" class="b" data-a="rnw">كشف كلمة</button><button type="button" class="b" data-a="rna">كشف الآية</button><button type="button" class="b" data-a="rhp">ساعديني (٣ كلمات)</button><button type="button" class="b" data-a="rbk">تراجع</button></div><p class="mu">تسجيل خطأ في آخر كلمة كُشفت:</p><div class="rw">${[['hf','حفظ'],['hr','حركة'],['nt','نطق']].map(([k,l])=>`<button type="button" class="b dn" data-re="${k}">${l}</button>`).join('')}</div><button type="button" class="b pr" data-a="rfn">إنهاء التسميع</button>`;recMsg()}
const mv=n=>{RCT.base=Math.min(RCT.W.length,RCT.i+n);RCT.msg='';RCT.bad=0;recSet(RCT.base)};
A.rnw=()=>mv(1);A.rna=()=>{const w=RCT.W[RCT.i];let n=1;while(RCT.W[RCT.i+n]&&RCT.W[RCT.i+n].a===w.a&&RCT.W[RCT.i+n].s===w.s)n++;mv(n)};A.rhp=()=>{RCT.h++;mv(3)};A.rbk=()=>{RCT.err=RCT.err.filter(e=>RCT.ix[e.k]<RCT.i-1);mv(-Math.min(1,RCT.i))};A.rfn=()=>recEnd();
function recEnd(quiet){const r=RCT;if(!r)return;RCT=null;if(r.rec)try{r.rec.onend=null;r.rec.abort()}catch(e){}
 const done=r.i;if(done>0){const t=Date.now();r.err.forEach(e=>addErr(e.k,e.c,t));D.ses={t,l:[{t,r:rngName(r.W.slice(0,done)),w:done,e:r.err.length,h:r.h},...D.ses.l].slice(0,60)};save();
  lastRep=`<div class="note"><b>تقرير الجلسة</b><br>${rngName(r.W.slice(0,done))}<br>الكلمات ${ar(done)} · الأخطاء ${ar(r.err.length)} · المساعدة ${ar(r.h)}${r.err.length?'<br>'+r.err.map(e=>`<span class="qw">${esc(e.t)}</span> <small>(${ET[e.c]}${e.au?'، رصد آلي':''})</small>${e.au?` <button type="button" class="b" data-ud="${e.k}|${t}">لم أخطئ</button>`:''}`).join('<br>'):''}${r.err.length?'<br>أُضيفت مواضع الأخطاء إلى المراجعة المتباعدة.':''}</div>`}
 deco();if(!quiet&&cur==='rec'){body();$('tp').scrollTop=0}}

/* ───────── ٧) تقييم الطالبات ───────── */
let ev=null,evW=null,evN='';
const sqlNote=()=>NOSQL?'<div class="note">لم يُشغَّل أمر جدول المصحف في Supabase بعد، فيُحفظ التقييم على هذا الجهاز ولا يظهر عند الطالبات.</div>':'';
P.evl=async b=>{const pre=lg('rihlaEvN','');if(pre){evN=pre;mapWho=pre;try{localStorage.removeItem('rihlaEvN')}catch(e){}}if(!isT()){b.innerHTML='<p>هذه الأداة للمعلمة. ادخلي برمز المعلمة من صفحة «متابعتي» في موقع الطالبات، ثم عودي إلى المصحف.</p>';return}
 const n=evN,E=n?(TE[n]||{l:[],s:[]}):null,w=evW?await wordAt(evW):null;if(cur!=='evl')return;
 const cl=E?liv(E.l).filter(e=>!liv(E.s).some(s=>s.t>=e.t)):[];let L='';for(const e of cl.slice().reverse()){const x=await wordAt(e.k);L+=`<div class="rw"><button type="button" class="it" style="margin:0" data-go="${e.k}"><span class="g qw">${esc(x.t)}</span><small>${cname(e.c)}<br>${refA(x.s,x.a)}</small></button><button type="button" class="b dn" style="flex:0 0 46px" data-ex="${e.i}" aria-label="حذف الخطأ">✕</button></div>`}
 if(cur!=='evl')return;
 b.innerHTML=sqlNote()+`<label class="f">الطالبة<select id="evn"><option value="">اختاري الطالبة</option>${TN.map(x=>`<option${x===n?' selected':''}>${esc(x)}</option>`).join('')}</select></label>${n?`${w?`<div class="big">${wh(w)}</div><p style="text-align:center" class="mu">${refA(w.s,w.a)}</p><div class="rw">${Object.entries(ET).map(([k,l])=>`<button type="button" class="b dn" data-ea="${k}">${l}</button>`).join('')}</div><p class="mu">خطأ في حكم:</p><div class="rw">${[...w.r].filter(r=>R[r]&&!/^w[mqjst]$|^t[fkd]$/.test(r)).map(r=>`<button type="button" class="b" data-ea="${r}">${R[r][1]}</button>`).join('')||'<span class="mu">لا أحكام معلّمة في هذه الكلمة.</span>'}</div>`:'<div class="note">اضغطي في المصحف على الكلمة التي أخطأت فيها الطالبة، ثم اختاري نوع الخطأ.</div>'}
 <h3>أخطاء هذا التسميع (${ar(cl.length)})</h3>${L||'<p class="mu">لا أخطاء.</p>'}<div class="g2"><label class="f">المقطع<input id="evr" maxlength="60" value="${esc(ev||'')}" placeholder="مثل: الأعراف ١ – ٢٦"></label><label class="f">الدرجة<input id="evg" maxlength="8" placeholder="اختياري"></label></div><label class="f">ملاحظة للطالبة<input id="evm" maxlength="200"></label><button type="button" class="b pr" data-a="evs">حفظ التقييم</button>
 <h3>تقييمات سابقة</h3>${liv(E.s).slice().reverse().slice(0,15).map(evBox).join('')||'<p class="mu">لا تقييمات سابقة.</p>'}`:''}`};
const evBox=s=>`<div class="note"><b>${esc(s.r||'تسميع')}</b>${s.g?' · الدرجة '+esc(s.g):''} · الأخطاء ${ar(s.e)}<br><small>${new Date(s.t).toLocaleDateString('ar-SA')}</small>${s.n?'<br>'+esc(s.n):''}</div>`;
A.evs=()=>{const E=TE[evN]=TE[evN]||{l:[],s:[]},t=Date.now(),e=liv(E.l).filter(x=>!liv(E.s).some(s=>s.t>=x.t)).length;E.s.push({i:uid(),t,r:$('evr').value.trim(),g:$('evg').value.trim(),n:$('evm').value.trim(),e});ev='';evW=null;flash=null;saveEv(evN);deco();body();toast(NOSQL?'حُفظ على هذا الجهاز':'حُفظ التقييم')};
const oldMap=P.lrn;P.lrn=async b=>{await oldMap(b);if(cur==='lrn'&&sub.lrn==='map'&&!isT()&&EV.s.length&&$('tbd')){$('tbd').insertAdjacentHTML('beforeend','<h3>تقييمات معلمتي</h3>'+liv(EV.s).slice().reverse().slice(0,15).map(evBox).join(''))}};

/* ───────── الأحداث ───────── */
function onTp(e){const t=e.target.closest('button');if(!t||t.disabled)return;const d=t.dataset;
 if(d.a)return A[d.a]&&A[d.a]();
 if(d.sub){if(cur==='lrn'){qzK=null;Q=null}if(cur==='rec'){HID=null;C=null}flash=null;sub[cur]=d.sub;deco();body();return}
 if(d.go)return void go(d.go);
 if(d.ap){sub.rul='app';apR=d.ap;apN=30;body();$('tp').scrollTop=0;return}
 if(d.tip){leave();cur='rul';sub.rul='app';apR=d.tip;apS='l2';apN=30;draw();badge();return}
 if(d.qa&&Q&&!Q.a){Q.a=d.qa;const z=D.quiz[Q.r]||{n:0,k:0};D.quiz[Q.r]={n:z.n+1,k:z.k+(d.qa===Q.r?1:0),t:Date.now()};save();body();return}
 if(d.pw)return void playWord(d.pw);if(d.pa)return void playWord(d.pa,true);
 if(d.srs){const x=D.srs[d.srs],n=x.n+1,now=Date.now();D.srs[d.srs]=n>=3?{n,due:0,u:now}:{n,due:now+[1,3,7][n]*DAY,u:now};save();body();return}
 if(d.srl){const x=D.srs[d.srl];x.due=Date.now();x.u=Date.now();save();body();return}
 if(d.ik){if(d.ik==='mk'){IK.t='mk';inkMode(false)}else{IK.t=d.ik;inkMode(true)}body();return}
 if(d.ic){IK.c=d.ic;if(IK.t==='er'||IK.t==='mk'){IK.t='pn';inkMode(true)}body();return}
 if(d.md){setAm(D.am.l.filter(k=>k!==d.md));body();return}
 if(d.bc){bc=d.bc;qa('[data-bc]').forEach(x=>x.classList.toggle('on',x===t));return}
 if(d.bd){D.bm={t:Date.now(),l:D.bm.l.filter(x=>x.i!==d.bd)};save();deco();body();return}
 if(d.hm)return void hide(d.hm);
 if(d.ca!=null&&C&&C.a==null){C.a=+d.ca;cmp();return}
 if(d.rd!=null){URL.revokeObjectURL(RCL[+d.rd].u);RCL.splice(+d.rd,1);body();return}
 if(d.re&&RCT){if(!RCT.i){toast('لم تُكشف كلمة بعد');return}recErr(RCT.i-1,d.re);recMsg();return}
 if(d.ud){const [k,tm]=d.ud.split('|');D.err.forEach(e=>{if(e.k===k&&e.t===+tm)e.x=1});if(!myErr().some(e=>e.k===k))D.srs[k]={n:3,due:0,u:Date.now()};D.ses.l[0].e=Math.max(0,D.ses.l[0].e-1);D.ses.t=Date.now();save();t.disabled=true;t.textContent='أُزيل';deco();return}
 if(d.ea&&evW&&evN){const E=TE[evN]=TE[evN]||{l:[],s:[]};E.l.push({i:uid(),k:evW,c:d.ea,t:Date.now()});evW=null;flash=null;saveEv(evN);deco();ev=$('evr')?$('evr').value:ev;body();return}
 if(d.ex){const x=TE[evN].l.find(q=>q.i===d.ex);if(x)x.x=1;saveEv(evN);deco();ev=$('evr')?$('evr').value:ev;body();return}}
function onCh(e){const t=e.target,v=t.value,L=()=>ls('mushafListen',LS);
 if(t.dataset.rs){t.checked?ruleSel.add(t.dataset.rs):ruleSel.delete(t.dataset.rs);ls('mushafRuleSel',[...ruleSel]);needPg().then(deco);return}
 switch(t.id){
 case 'aps':apS=v;body();break;case 'mpo':mapOn=t.checked;deco();break;case 'mpw':mapWho=v;deco();body();break;
 case 'lrc':M.hzStop();M.rc=v;break;case 'lsp':try{localStorage.setItem('recSpeed',v)}catch(x){}if(M.HZ.a)M.HZ.a.playbackRate=+v;break;
 case 'lmo':LS.m=v;L();body();break;case 'lsu':LS.s=+v;LS.a=1;LS.b=M.AC[LS.s-1];L();body();break;case 'lfa':LS.a=num(v)||1;L();break;case 'lta':LS.b=num(v)||1;L();break;case 'lea':LS.e=+v;L();break;case 'lre':LS.r=+v;L();break;
 case 'lfo':LS.f=M.HZ.fol=t.checked;if(!LS.f)hay=null;L();deco();break;case 'lwo':LS.w=M.HZ.wh=t.checked;L();break;
 case 'rcr':RS.r=v;body();break;case 'rsu':RS.s=+v;RS.a=1;RS.b=Math.min(7,M.AC[RS.s-1]);body();break;case 'rfa':RS.a=num(v)||1;break;case 'rta':RS.b=num(v)||1;break;case 'rcm':RS.m=v;body();break;
 case 'cms':cmS=v;C=null;body();break;case 'evn':evN=v;evW=null;ev='';mapWho=v;body();deco();break;case 'ikw':IK.w=+v;break}}
function onIn(e){const t=e.target;if(t.id==='lpos'&&M.HZ.a&&M.HZ.a.duration)M.HZ.a.currentTime=t.value/1000*M.HZ.a.duration;if(t.id==='lvo'){LS.v=+t.value;if(M.HZ.a)M.HZ.a.volume=LS.v;ls('mushafListen',LS)}if(t.id==='ikw')IK.w=+t.value}
/* الآية تحت الإصبع: السطر أولًا ثم أقرب كلمة فيه، لأن الحروف العالية تتداخل بين الأسطر */
function ayAt(e){let L=null;for(const l of document.querySelectorAll('.page .ln')){const r=l.getBoundingClientRect();if(e.clientY>=r.top&&e.clientY<r.bottom){L=l;break}}if(!L)return null;let b=null,m=1e9;for(const x of L.children){if(!x.dataset.k&&!x.dataset.n)continue;const r=x.getBoundingClientRect(),d=e.clientX<r.left?r.left-e.clientX:e.clientX>r.right?e.clientX-r.right:0;if(d<m){m=d;b=x}}if(!b||m>24)return null;const k=b.dataset.k;return k?k.slice(0,k.lastIndexOf(':')):b.dataset.n}
function onPg(e){if(inkOn)return;if((!cur||cur==='aud')&&!RCT&&!HID){const y=ayAt(e);if(y)void playAy(y);return}const x=e.target.closest('[data-k],[data-n]');if(!x)return;const k=x.dataset.k,ay=k?k.slice(0,k.lastIndexOf(':')):x.dataset.n;
 if(!cur||cur==='aud')return;
 if(cur==='evl'&&k&&evN){evW=k;flash=k;ev=$('evr')?$('evr').value:ev;deco();body();$('tp').scrollTop=0;return}
 if(HID&&k&&HID.has(k)){HID.delete(k);deco();return}
 if(RCT)return;
 if(cur==='ink'&&IK.t==='mk'){setAm(D.am.l.includes(ay)?D.am.l.filter(q=>q!==ay):[...D.am.l,ay]);body();return}
 if(cur==='bmk'||(cur==='rec'&&sub.rec==='sim')){SEL=SEL===ay?null:ay;deco();body();return}
 if(!pin)close()}
window.MT={
 init(){M=window.MU;SE=null;D=Object.assign(blank(),lg('mushafData|زائرة',{}));M.HZ.fol=LS.f;M.HZ.wh=LS.w;
  if(M.HZ.pend)RS.r='ward';
  $('tbr').onclick=e=>{const b=e.target.closest('[data-p]');if(b)cur===b.dataset.p?close():open(b.dataset.p)};
  $('tp').addEventListener('click',onTp);$('tp').addEventListener('change',onCh);$('tp').addEventListener('input',onIn);$('pg').addEventListener('click',onPg);
  addEventListener('resize',()=>requestAnimationFrame(inkSize));addEventListener('focus',()=>user());user(true)},
 page(){const p=M.cur;stroke=null;inkSize();deco();pageWords(p).then(()=>{if(M.cur!==p)return;deco();
   if(HID&&![...HID].some(k=>M.pageAt(PK(k).s,PK(k).a)===p))hide(hidM);
   if(cur==='bmk'||cur==='ink'||(cur==='lrn'&&sub.lrn==='quz')||(cur==='rul'&&sub.rul==='app'&&apS==='page'))body()}).catch(()=>{})},
 off(){if(hay){hay=null;deco()}},
 ayah(k){if(!LS.f)return;const a=k.slice(0,k.lastIndexOf(':'));if(a!==hay){hay=a;deco()}},
 close,_t:{rulesOf,pageWords,align:(W,t)=>{W.forEach(x=>x.q=sk(x.t));RCT={W,err:[],ix:{},bad:0};const i=align(t,0,true),r={i,err:RCT.err.map(e=>e.t),msg:RCT.msg};RCT=null;return r},scopeWords}};
})();
