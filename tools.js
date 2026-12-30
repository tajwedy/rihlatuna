/* أدوات مصحف «رياض القرآن» */
(()=>{
'use strict';
const css=`
@font-face{font-family:AQ;src:url(aq.woff2) format('woff2');font-display:swap}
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
#tp .qw{font-family:AQ,'Amiri Quran',serif;font-size:25px;line-height:1.9}
#tp .big{font-family:AQ,'Amiri Quran',serif;font-size:38px;line-height:1.8;text-align:center;margin:2px 0}
#tp .ay{font-family:AQ,'Amiri Quran',serif;font-size:22px;line-height:2.15;border:1.5px solid var(--line);border-radius:12px;padding:4px 12px;margin:8px 0}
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
#tp .rtb{grid-template-columns:repeat(3,1fr)}#tp .rtb button{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;min-height:62px;padding:6px 4px;font-size:14px}#tp .rtb .i{width:22px;height:22px}#tp .r3 button{min-height:56px}
#tp .rgc{border:1.5px solid var(--line);border-radius:14px;padding:0 12px 6px;margin:8px 0}#tp .rgc summary{justify-content:flex-start;color:light-dark(#0b1f4b,#e8d9b0)}#tp .rgc summary .g{flex:1}#tp .rgc summary small{color:var(--mut);font-weight:400;font-size:13.5px}
#tp .rgm{display:grid;grid-template-columns:repeat(auto-fit,minmax(56px,1fr));gap:6px}#tp .rgm .b{padding:6px 2px;font-size:13.5px}#tp .rgj{display:grid;grid-template-columns:repeat(6,1fr);gap:6px;margin-top:8px}#tp .rgj .b{padding:0;font-size:15px}
#tp .rgs{display:grid;grid-template-columns:1fr 1fr;column-gap:8px;max-height:230px;overflow:auto;border:1.5px solid var(--line);border-radius:12px;padding:4px 10px;margin-top:8px;overscroll-behavior:contain}#tp .rgs label.ck{min-height:42px;font-size:14.5px}
#tp .rgx{display:grid;grid-template-columns:34px 1fr 76px;gap:0 8px;align-items:end}#tp .rgw{padding-bottom:12px;color:light-dark(#0b1f4b,#e8d9b0)}
#tp .rgv,#tp .g3{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:6px 0}#tp .rgv .b,#tp .g3 .b{padding:6px 4px;font-size:14px}
#tp .ri{border-inline-start:6px solid var(--c)}
#tp .rc{border:1.5px solid var(--line);border-radius:14px;margin:8px 0;padding:10px 12px}#tp .rc>button:first-child{display:block;width:100%;background:none;border:0;color:inherit;text-align:start;padding:0;cursor:pointer;font-size:15px}#tp .rc.on{border-color:var(--gold);background:rgb(201 164 90/.13)}#tp .rch{display:flex;align-items:center;gap:8px;font-size:17px}#tp .rcd{display:block;line-height:1.75;margin:6px 0;color:var(--mut)}#tp .rc .qw{display:block}#tp .rc>.b{margin-top:4px}
#tp .wq{border:2px solid var(--gold);border-radius:14px;padding:8px 12px;margin:8px 0}#tp .wq .dot{display:inline-block;vertical-align:-3px}#tp h3 .dot{display:inline-block;vertical-align:-3px}
#tp .wt>div:first-child{display:flex;flex-wrap:wrap;gap:4px 16px;font-size:30px;justify-content:center}#tp .ay .ref .b{min-width:44px}#tp .ay .pgh,#tp .ay .sh{display:block;font:700 14px Thm,sans-serif;color:var(--mut);padding:8px 0 2px}#tp .ay .sh{text-align:center;color:light-dark(#0b1f4b,#e8d9b0)}#tp .ay .an{white-space:nowrap}
#tp .rwl{border:1.5px solid var(--line);border-radius:12px;margin:8px 0}#tp .rwr{display:flex;align-items:center;gap:6px;padding:4px 10px;border-bottom:1px solid var(--line)}#tp .rwr:last-child{border:0}#tp .rwr .g{flex:1}#tp .rwr .b{font-size:14px;padding:4px 10px}#tp .rwr.on{background:rgb(201 164 90/.2)}
#tp .b.rcg{background:#a3221c;border-color:#a3221c}
.ln span.trg{outline:2px solid var(--rg);outline-offset:-1px;border-radius:7px;background:color-mix(in srgb,var(--rg) 13%,transparent)}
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
/* أساسيات القراءة: تُستخرج من الرسم نفسه، والموضع المعلَّم في حكم آخر من أحكام المد لا يُحسب هنا */
const BG='أساسيات القراءة',LONG=/\[(m6|m4|m2|ma|bd|sl)\](.*?)\[\/\]/g;
Object.assign(R,{
zf:[BG,'الفتح','#b45309','أن ينفتح الفم بالحرف، وعلامته الفتحة فوقه. والأمثلة هنا كلمات خالية من المد والسكون والشدة ليتضح صوت الحركة.','خَلَقَ'],
zk:[BG,'الكسر','#be123c','أن ينخفض الفك بالحرف، وعلامته الكسرة تحته. والأمثلة هنا كلمات خالية من المد والسكون والشدة ليتضح صوت الحركة.','رُسُلِهِ'],
zd:[BG,'الضم','#1d4ed8','أن تُضم الشفتان عند النطق بالحرف، وعلامته الضمة فوقه. والأمثلة هنا كلمات خالية من المد والسكون والشدة ليتضح صوت الحركة.','رُسُلُ'],
zs:[BG,'السكون','#475569','خلوّ الحرف من الحركة، وعلامته رأس حاء صغيرة فوقه.','قَدۡ'],
zh:[BG,'الشدة','#7e22ce','حرف مشدد أصله حرفان من جنسه، الأول ساكن والثاني متحرك.','رَبِّ'],
za:[BG,'المد الطبيعي (الألف)','#a16207','ألف قبلها حرف مفتوح، وليس بعدها همز ولا سكون، وتُمد حركتين.','قَالَ'],
zw:[BG,'المد الطبيعي (الواو)','#0e7490','واو ساكنة قبلها حرف مضموم، وليس بعدها همز ولا سكون، وتُمد حركتين.','يَقُولُ'],
zy:[BG,'المد الطبيعي (الياء)','#15803d','ياء ساكنة قبلها حرف مكسور، وليس بعدها همز ولا سكون، وتُمد حركتين.','قِيلَ']});
const PUR=/^(?:[\u0621-\u064a]\u0654?[\u064e\u064f\u0650])+[\u06d6-\u06dc]*$/;
const fnd=(re,t)=>{const o=[];let m;re=new RegExp(re,'g');while(m=re.exec(t))o.push([m.index,m.index+m[0].length]);return o};
const msk=raw=>raw.replace(LONG,(m,c,g)=>'\uffff'.repeat(g.length)).replace(/\[\/?\w*\]/g,'').replace('۞','').trim();
const har=c=>raw=>{const t=strip(raw);return PUR.test(t)&&t.length>3?fnd('[\u0621-\u064a]\u0654?'+c,t):[]};
/* لا يُعد المد طبيعيًا إن سقط وصلًا قبل همزة الوصل، ولا إن سبقته همزة لأنه بدل */
const nat=(re)=>(raw,nx)=>{const t=msk(raw);return fnd(re,t).filter(([a,b])=>!/[ءأ\u0654]/.test(t[a-1]||'')&&!(nx&&nx[0]==='ٱ'&&!t.slice(b).replace(/[\u06d6-\u06dc]/g,'').replace(/^اْ?$/,'')))};
const BZ={zf:har('\u064e'),zk:har('\u0650'),zd:har('\u064f'),zs:raw=>fnd('[\u0621-\u064a]\u0654?\u06e1',strip(raw)),zh:raw=>fnd('[\u0621-\u064a][\u064e-\u0650]?\u0651[\u064e-\u0650]?',strip(raw)),
 za:nat('\u0651?\u064e\u0651?(?:ا|[ىو]?\u0670)(?![\u0652\u0653\u06e0\u06df])'),zw:nat('\u0651?\u064f\u0651?و(?![\u064b-\u0655\u0670\u06e1\u06e4])'),zy:nat('\u0651?\u0650\u0651?ي(?![\u064b-\u0655\u0670\u06e1\u06e4])')};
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
 for(const c in BZ)if(BZ[c](raw,nx).length)o.add(c);
 return o}
/* ───────── كلمات المصحف ───────── */
const PW={};
async function pageWords(p){if(PW[p])return PW[p];const c=await M.load(p);let [s,a]=M.PS[p-1],w=1;const L=[];
 c[p].forEach(l=>{if(l[0]==='s'){s=l[1];a=1;w=1}else if(l[0]==='a')l[2].forEach(x=>{if(x[0]==='#'){L.push({n:s+':'+x.slice(1)});a=+x.slice(1)+1;w=1}else{L.push({k:s+':'+a+':'+w,s,a,w,raw:x.replace('۞ ',''),p});w++}})});
 const O=[];L.forEach((x,i)=>{if(!x.k)return;const n=L[i+1];x.t=strip(x.raw);x.nx=n&&n.k?base(strip(n.raw)):'';x.last=!n||!n.k;x.r=rulesOf(x.raw,n&&n.k?n.raw:'',x.s);O.push(x)});return PW[p]=O}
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
async function rpc(n,b){const A=window.RIHLA_API;if(!A)throw 0;const r=await fetch(A.url+'/rest/v1/rpc/rihla_'+n,{method:'POST',headers:{apikey:A.key,Authorization:'Bearer '+A.key,'Content-Type':'application/json'},body:JSON.stringify(b)});if(r.status===404){NOSQL=true;throw 0}if(!r.ok)throw 0;return JSON.parse((await r.text()).replace(/("g": ?)"متقنة"/g,'$1"تم التسميع"')||'null')}
let sT=0;
function save(){ls('mushafData|'+who(),D);badge();if(!SE||SE.r!=='s'||NOSQL)return;clearTimeout(sT);sT=setTimeout(()=>rpc('msave',{p_tok:SE.tok,p_d:D}).catch(()=>{}),900)}
let UK=null;
async function user(force){const s=lg('rihlaSess',null),k=s?s.r+(s.name||''):'';if(!force&&UK===k)return;UK=k;SE=s;D=Object.assign(blank(),lg('mushafData|'+who(),{}));EV={l:[],s:[]};TE=lg('mushafEvals',{});badge();
 if(!SE||!window.RIHLA_API)return;
 try{if(SE.r==='s'){const j=await rpc('mget',{p_tok:SE.tok});if(j.ok){D=merge(D,j.d);EV=Object.assign({l:[],s:[]},j.e||{});seed();save()}}
  else{const j=await rpc('mall',{p_tok:SE.tok});if(j.ok){TN=j.names;j.rows.forEach(x=>{TD[x.id]=x.d||{};const L=TE[x.id]||{l:[],s:[]},E=x.e||{};TE[x.id]=Object.assign({},E,L,{l:byId(L.l,E.l),s:byId(L.s,E.s),k:byId(L.k,E.k),p:pz(E.p,L.p),h:pz(E.h,L.h)})});ls('mushafEvals',TE)}}
 }catch(e){if(isT())try{const j=await rpc('all',{p_tok:SE.tok});if(j.ok)TN=j.names}catch(x){}}
 deco()}
const pz=(a,b)=>{const o=Object.assign({},a);for(const k in b||{})if(!o[k]||(b[k].z||0)>(o[k].z||0))o[k]=b[k];return o};
function saveEv(n){const o0=(lg('mushafEvals',{})||{})[n];if(o0)TE[n]=Object.assign({},TE[n],o0,{l:byId(o0.l,(TE[n]||{}).l),s:byId(o0.s,(TE[n]||{}).s),k:byId(o0.k,(TE[n]||{}).k),p:pz((TE[n]||{}).p,o0.p),h:pz((TE[n]||{}).h,o0.h)});ls('mushafEvals',TE);if(!NOSQL&&isT())rpc('meval',{p_tok:SE.tok,p_name:n,p_e:TE[n]}).then(j=>{if(!j.ok)toast(j.err||'تعذّر الحفظ')}).catch(()=>{if(!NOSQL)toast('تعذّر الاتصال، والتقييم محفوظ على هذا الجهاز')})}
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
 const c=mapOn?counts(mapErrs()):null,pw=PW[M.cur],rm={};if(ruleSel.size&&pw)pw.forEach(x=>{const h=[...ruleSel].find(r=>x.r.has(r));if(h)rm[x.k]=R[h][2]});const rg=new Set(RO&&pw?pw.filter(x=>x.r.has(RO)).map(x=>x.k):[]);
 qa('[data-k]',pg).forEach(e=>{const k=e.dataset.k,ay=k.slice(0,k.lastIndexOf(':'));const L=e.classList;
  ['e1','e2','e3','e4','tsel','tqz','trl','trg','thd','tnow','hay'].forEach(x=>L.remove(x));
  if(c&&c[k])L.add('e'+Math.min(4,c[k].n));
  if(SEL===ay)L.add('tsel');if(hay===ay)L.add('hay');if(qzK===k||flash===k)L.add('tqz');
  if(rm[k]){L.add('trl');e.style.setProperty('--rc',rm[k])}
  if(rg.has(k)){L.add('trg');e.style.setProperty('--rg',R[RO][2])}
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
function leave(){if(cur==='ink')inkMode(false);if(cur==='lrn')qzK=null;if(RCT)recEnd(true);if(cur==='rec')HID=null;if(MR&&MR.state==='recording')MR.stop();cmpStop();RO=null;WQ=null;flash=null;evW=null;deco()}
function close(){if(!cur)return;leave();cur=null;$('tp').hidden=true;document.querySelector('.wrap').classList.remove('tpon');document.body.classList.remove('tpo');badge();requestAnimationFrame(()=>{M.fit();inkSize()})}
function draw(){if(!cur)return;$('tp').innerHTML=`<div class="hd"><h2>${TT[cur]}</h2><button type="button" data-a="pin" class="${pin?'on':''}" aria-pressed="${pin}" title="تثبيت اللوحة" aria-label="تثبيت اللوحة">📌</button><button type="button" data-a="cls" aria-label="إغلاق">✕</button></div><div class="bd" id="tbd"></div>`;body()}
function body(){const b=$('tbd');if(b)P[cur](b)}
const seg=(n,L)=>`<div class="sg" role="tablist">${L.map(([k,l])=>`<button type="button" role="tab" data-sub="${k}" aria-selected="${sub[n]===k}" class="${sub[n]===k?'on':''}">${l}</button>`).join('')}</div>`;
const A={pin(){pin=!pin;ls('mushafPin',pin);draw()},cls(){close()}};
const surSel=(id,v)=>`<select id="${id}">${M.SURA.map((n,i)=>`<option value="${i+1}"${i+1===v?' selected':''}>${ar(i+1)}. ${n}</option>`).join('')}</select>`;
const needPg=async()=>{const w=await pageWords(M.cur);return w};
const loginNote=()=>SE?'':'<div class="note">أنتِ تتصفحين دون دخول، فتُحفظ بياناتك على هذا الجهاز فقط. ادخلي باسمك من «متابعتي» لتُحفظ عند معلمتك.</div>';

/* ───────── ١) الأحكام ───────── */
let apR=null,apN=0,busy=false,RO=null,WQ=null;
async function scopeWords(sc){if(sc==='page')return needPg();
 let o=[];const t0=[];for(let p=1;p<=604;p+=20)t0.push(M.load(p));await Promise.all(t0);
 for(let p=1;p<=604;p++){o=o.concat(await pageWords(p));if(p%80===0)await new Promise(q=>setTimeout(q))}return o}
/* نطاق الآيات: كل آية لها رقم متسلسل من ٠ إلى ٦٢٣٥ */
const J0=['1:1','2:142','2:253','3:93','4:24','4:148','5:82','6:111','7:88','8:41','9:93','11:6','12:53','15:1','17:1','18:75','21:1','23:1','25:21','27:56','29:46','33:31','36:28','39:32','41:47','46:1','51:31','58:1','67:1','78:1'];
let CU=null;const cu=()=>{if(!CU){CU=[0];M.AC.forEach((n,i)=>CU.push(CU[i]+n))}return CU};
const gi=(s,a)=>cu()[s-1]+a-1,un=g=>{const c=cu();let s=1;while(c[s]<=g)s++;return [s,g-c[s-1]+1]},TOT=()=>cu()[114];
const RG=Object.assign({app:{m:'all',j:[],s:[],f:[1,1],t:[114,6]},rec:{m:'page',j:[],s:[],f:[1,1],t:[114,6]}},lg('mushafRng',{}));
let RGO={app:true,rec:true},RGQ={app:'',rec:''};
const rgSave=()=>ls('mushafRng',RG);
function ivs(k){const r=RG[k];let I=[];const one=(a,b)=>I.push([gi(...a),gi(...b)]);
 if(r.m==='page'){const p=M.cur,a=M.PS[p-1],z=p<604?gi(...M.PS[p])-(M.PS[p][2]>1?0:1):TOT()-1;I.push([gi(a[0],a[1]),z])}
 else if(r.m==='ward'&&wardRange()){const w=wardRange();one(w.f,w.t)}
 else if(r.m==='juz'&&r.j.length)r.j.slice().sort((a,b)=>a-b).forEach(j=>I.push([gi(...J0[j-1].split(':').map(Number)),j<30?gi(...J0[j].split(':').map(Number))-1:TOT()-1]));
 else if(r.m==='sur'&&r.s.length)r.s.slice().sort((a,b)=>a-b).forEach(s=>one([s,1],[s,M.AC[s-1]]));
 else if(r.m==='rng'){let a=gi(...r.f),b=gi(...r.t);if(b<a)[a,b]=[b,a];I.push([a,b])}
 else I=[[0,TOT()-1]];
 return I}
const ivN=I=>I.reduce((n,x)=>n+x[1]-x[0]+1,0),ivAt=(I,n)=>{for(const x of I){const l=x[1]-x[0]+1;if(n<l)return x[0]+n;n-=l}return I[0][0]},ivHas=(I,g)=>I.some(x=>g>=x[0]&&g<=x[1]),ivIx=(I,g)=>{let n=0;for(const x of I){if(g>=x[0]&&g<=x[1])return n+g-x[0];n+=x[1]-x[0]+1}return -1};
const rgT={page:'الصفحة',ward:'الورد',all:'المصحف كاملًا',juz:'أجزاء',sur:'سور',rng:'من / إلى'};
function rgSum(k){const r=RG[k];if(r.m==='juz')return r.j.length?'الأجزاء: '+r.j.slice().sort((a,b)=>a-b).map(ar).join('، '):'اختاري جزءًا أو أكثر، ويُعرض المصحف كاملًا حتى تختاري.';
 if(r.m==='sur')return r.s.length?(r.s.length>6?ar(r.s.length)+' سورة':'السور: '+r.s.slice().sort((a,b)=>a-b).map(s=>M.SURA[s-1]).join('، ')):'اختاري سورة أو أكثر، ويُعرض المصحف كاملًا حتى تختاري.';
 if(r.m==='rng')return `من ${refA(...r.f)} إلى ${refA(...r.t)}`;if(r.m==='page')return 'النطاق: الصفحة '+ar(M.cur);if(r.m==='ward')return 'النطاق: الورد المفتوح';return 'النطاق: المصحف كاملًا.'}
const ends=(k,w)=>{const r=RG[k],x=r[w];return `<b class="rgw">${w==='f'?'من':'إلى'}</b><label class="f">السورة${surSel('rg'+w+'s'+k,x[0]).replace('<select','<select data-rgx="'+k+w+'s"')}</label><label class="f">الآية<input data-rgx="${k}${w}a" type="text" inputmode="numeric" maxlength="3" value="${ar(x[1])}"></label>`};
const surLs=k=>{const q=base(RGQ[k]).replace(/[أإآ]/g,'ا'),n=num(RGQ[k]);return M.SURA.map((t,i)=>[t,i+1]).filter(([t,i])=>!q||base(t).replace(/[أإآ]/g,'ا').includes(q)||i===n).map(([t,i])=>`<label class="ck"><input type="checkbox" data-rgs="${k}|${i}"${RG[k].s.includes(i)?' checked':''}>${ar(i)}. ${t}</label>`).join('')||'<p class="mu">لا سورة بهذا الاسم.</p>'};
function rgUI(k,title){const r=RG[k];if(r.m==='ward'&&!wardRange())r.m='page';
 const ms=k==='rec'?[...(wardRange()?['ward']:[]),'page','all','juz','sur','rng']:['all','juz','sur','rng'];
 return `<details class="rgc" data-rgd="${k}"${RGO[k]?' open':''}><summary><span class="g">${title}</span><small>${rgT[r.m]}</small></summary><div class="rgm">${ms.map(m=>`<button type="button" class="b${r.m===m?' on':''}" data-rgm="${k}|${m}" aria-pressed="${r.m===m}">${rgT[m]}</button>`).join('')}</div>${
 r.m==='juz'?`<div class="rgj">${[...Array(30)].map((_,i)=>`<button type="button" class="b${r.j.includes(i+1)?' on':''}" data-rgj="${k}|${i+1}" aria-pressed="${r.j.includes(i+1)}" aria-label="الجزء ${ar(i+1)}">${ar(i+1)}</button>`).join('')}</div>`:
 r.m==='sur'?`<label class="f">ابحثي عن سورة<input type="text" data-rgq="${k}" value="${esc(RGQ[k])}" placeholder="اسم السورة أو رقمها" autocomplete="off"></label><div class="rgs" data-rgl="${k}">${surLs(k)}</div>`:
 r.m==='rng'?`<div class="rgx">${ends(k,'f')}${ends(k,'t')}</div>`:''}<p class="mu" data-rgt="${k}">${rgSum(k)}</p></details>`}
function rgCh(k,full){rgSave();if(k==='app')apN=0;else{RI=0;C=null}
 if(full)return void body();const t=document.querySelector(`[data-rgt="${k}"]`);if(t)t.textContent=rgSum(k);clearTimeout(rgCh.t);rgCh.t=setTimeout(()=>{if(k==='app'&&cur==='rul')drawAp();if(k==='rec'&&cur==='rec')recOut()},250)}
function rgClick(d){if(d.rgm){const [k,m]=d.rgm.split('|');RG[k].m=m;rgCh(k,1);return true}
 if(d.rgj){const [k,j]=d.rgj.split('|'),L=RG[k].j,i=L.indexOf(+j);i<0?L.push(+j):L.splice(i,1);const b=document.querySelector(`[data-rgj="${d.rgj}"]`);b.classList.toggle('on',i<0);b.setAttribute('aria-pressed',String(i<0));rgCh(k);return true}
 return false}
function rgChange(t){const d=t.dataset;if(d.rgs){const [k,s]=d.rgs.split('|'),L=RG[k].s.filter(x=>x!==+s);if(t.checked)L.push(+s);RG[k].s=L;rgCh(k);return true}
 if(d.rgx){const k=d.rgx.slice(0,3),w=d.rgx[3],x=RG[k][w];if(d.rgx[4]==='s'){x[0]=+t.value;x[1]=w==='f'?1:M.AC[x[0]-1];const i=document.querySelector(`[data-rgx="${k}${w}a"]`);i.value=ar(x[1])}else{x[1]=Math.max(1,Math.min(M.AC[x[0]-1],num(t.value)||1));t.value=ar(x[1])}
  if(gi(...RG[k].t)<gi(...RG[k].f))toast('آية النهاية قبل آية البداية، فعُكس الترتيب');rgCh(k);return true}
 return !!d.rgq}
function rgInput(t){const k=t.dataset.rgq;if(!k)return false;RGQ[k]=t.value;document.querySelector(`[data-rgl="${k}"]`).innerHTML=surLs(k);return true}
/* فهرس الأحكام لكل آية: يغني عن تحميل المصحف كله عند العدّ */
let RX=null;const B64='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
const rxLoad=()=>RX?Promise.resolve(RX):fetch('rx.json').then(r=>{if(!r.ok)throw 0;return r.json()}).then(j=>RX=j);
const rxHas=(g,c)=>{const i=RX.c.indexOf(c);return i>=0&&(B64.indexOf(RX.d[g*8+(i/6|0)])>>(i%6)&1)===1};
/* تلوين موضع الحكم داخل الكلمة */
const HM={iz:/ن\u06e1|[ء-ي]\u0651?[\u064b-\u064d\u08f0-\u08f2]/g,mt:/ن\u06e1/g,im:/م\u06e1/g,fk:/[خصضغطقظ]/g,tf:/[ء-ي]\u0651?[\u064b\u08f0]ا?/g,tk:/[ء-ي]\u0651?[\u064d\u08f2]/g,td:/[ء-ي]\u0651?[\u064c\u08f1]/g};
function hw(x,c){let q=x.raw.replace('۞','').trim();const col=`color:light-dark(${R[c][2]},color-mix(in srgb,${R[c][2]} 50%,#fff));font-style:normal`;
 if(q.includes('['+c+']'))q=q.replace(/\[(\w+)\](.*?)\[\/\]/g,(m,k,g)=>k===c?'\u0001'+g+'\u0002':g);
 else{const t=strip(x.raw);let L=BZ[c]?BZ[c](x.raw,x.nx):[],m;if(HM[c]){const re=new RegExp(HM[c].source,'g');while(m=re.exec(t))L.push([m.index,m.index+m[0].length])}
  if(!L.length)return `<mark>${esc(t)}</mark>`;q='';let i=0;L.forEach(([a,b])=>{q+=t.slice(i,a)+'\u0001'+t.slice(a,b)+'\u0002';i=b});q+=t.slice(i)}
 return esc(q).replace(/\u0001/g,`<i style="${col}">`).replace(/\u0002/g,'</i>')}
let AV=lg('mushafApView','w'),AN=lg('mushafApN',5);
const cards=(g,f)=>g.map(q=>`<h3>${q}</h3>`+Object.entries(R).filter(([,x])=>x[0]===q).map(f).join('')).join('');
const rTab=()=>`<div class="sg rtb" role="tablist">${[['def','book','الأحكام التجويدية'],['app','chk','التطبيقات التجويدية'],['sel','list','الأحكام المختارة']].map(([k,i,l])=>`<button type="button" role="tab" data-sub="${k}" aria-selected="${sub.rul===k}" class="${sub.rul===k?'on':''}"><svg class="i" aria-hidden="true"><use href="#i-${i}"/></svg>${l}</button>`).join('')}</div>`;
const dot=c=>`<b class="dot" style="background:${R[c][2]}"></b>`;
const wqBox=()=>WQ?`<div class="wq" role="status"><div class="rw"><div class="big" style="flex:1 1 60%">${wh(WQ)}</div><button type="button" class="b" style="flex:0 0 46px" data-a="wqx" aria-label="إغلاق أحكام الكلمة">✕</button></div><p class="mu" style="text-align:center">${refA(WQ.s,WQ.a)}</p>${[...WQ.r].filter(c=>R[c][0]!==BG).map(c=>`<p>${dot(c)} <b>${R[c][1]}</b><br>${R[c][3]}</p>`).join('')||'<p>لا حكم خاص في هذه الكلمة مما تشرحه القائمة.</p>'}<button type="button" class="b" style="width:100%" data-pw="${WQ.k}"><svg class="i" aria-hidden="true"><use href="#i-sound"/></svg> استمعي إلى الكلمة بصوت الحصري</button></div>`:'';
P.rul=async b=>{const t=sub.rul,groups=[...new Set(Object.values(R).map(x=>x[0]))],h=rTab()+wqBox();
 if(t==='def'){const off=document.body.classList.contains('plain');b.innerHTML=h+`<p class="mu">اضغطي على حكم لتُحاط كلماته في الصفحة، أو اضغطي على كلمة في الصفحة لترَي أحكامها. ومن الأحكام ما لا تُلوَّن حروفه، مثل الإظهار.</p>${off?'<p class="mu">الألوان مُوقفة الآن، ويمكنك إظهارها من زر «الألوان».</p>':''}`+cards([...groups.filter(g=>g!==BG),BG],([k,x])=>`<div class="rc${RO===k?' on':''}"><button type="button" data-ro="${k}" aria-pressed="${RO===k}"><span class="rch">${dot(k)}<b>${x[1]}</b></span><span class="rcd">${x[3]}</span>${x[4]?`<span class="qw">${M.word(x[4]).replace(/class="c-\w+"/g,'').replace(/font-style:normal/g,'font-style:normal;color:light-dark('+x[2]+',color-mix(in srgb,'+x[2]+' 50%,#fff))')}</span>`:''}</button><button type="button" class="b" data-ap="${k}">أمثلته من المصحف</button></div>`);return}
 if(t==='sel'){b.innerHTML=h+'<p class="mu">اختاري أحكامًا ليوضع خط تحت كلماتها في صفحات المصحف.</p>'+(ruleSel.size?'<button type="button" class="b" data-a="rsc">إلغاء الاختيار</button>':'')+cards([...groups.filter(g=>g!==BG),BG],([k,x])=>`<label class="ck"><input type="checkbox" data-rs="${k}"${ruleSel.has(k)?' checked':''}>${dot(k)}${x[1]}</label>`);return}
 b.innerHTML=h+rgUI('app','نطاق الآيات')+`<div class="rgc" style="padding-block:10px"><div class="rgv">${[['w','موضع الشاهد'],['a','الآية'],['p','الوجه كاملًا']].map(([k,l])=>`<button type="button" class="b${AV===k?' on':''}" data-av="${k}" aria-pressed="${AV===k}">${l}</button>`).join('')}</div><label class="f">عدد الأمثلة في كل مرة<select id="apn">${[3,5,10,20,30].map(n=>`<option value="${n}"${n===AN?' selected':''}>${ar(n)}${n>10?' مثالًا':' أمثلة'}</option>`).join('')}</select></label></div><div id="apl"></div>`;await drawAp()};
async function drawAp(){const box=$('apl');if(!box)return;const tk=busy={};if(!RX)box.innerHTML='<p class="mu">جارٍ التحضير…</p>';
 try{await rxLoad()}catch(e){if(busy===tk&&$('apl'))$('apl').innerHTML='<p>تعذّر التحميل، تأكدي من الاتصال.</p>';return}
 if(busy!==tk||!$('apl'))return;const I=ivs('app');
 if(!apR){const c={};Object.keys(R).forEach(k=>c[k]=0);const ix=Object.keys(R).filter(k=>RX.c.includes(k));I.forEach(([a,z])=>{for(let g=a;g<=z;g++)for(const k of ix)if(rxHas(g,k))c[k]++});
  $('apl').innerHTML=`<p class="mu">اختاري حكمًا لعرض أمثلته، ${ar(AN)} ${AN>10?'مثالًا':'أمثلة'} في كل مرة.</p>`+[BG,...new Set(Object.values(R).map(x=>x[0]).filter(g=>g!==BG))].map(g=>{const L=Object.entries(R).filter(([k,x])=>x[0]===g&&c[k]);return L.length?`<h3>${g}</h3>`+L.map(([k,x])=>`<button type="button" class="it ri" style="--c:${x[2]}" data-ap="${k}">${dot(k)}<span class="g">${x[1]}</span><small>${ar(c[k])} آية</small></button>`).join(''):''}).join('');return}
 let L=[];I.forEach(([a,z])=>{for(let g=a;g<=z;g++)if(rxHas(g,apR))L.push(g)});const tot=L.length;let pg=null;
 if(AV==='p'){const S=[];L.forEach(g=>{const p=M.pageAt(...un(g));if(S[S.length-1]!==p)S.push(p)});pg=[...new Set(S)]}
 const n=Math.max(apN,AN),src=pg||L,sh=src.slice(0,n);let o='';
 try{if(pg){await Promise.all([...new Set(sh.map(p=>Math.floor((p-1)/20)))].map(q=>M.load(q*20+1)));for(const p of sh){const W=await pageWords(p),H=W.filter(x=>x.r.has(apR)&&ivHas(I,gi(x.s,x.a)));if(!H.length)continue;let last='';o+=`<div class="ay"><b class="pgh">صفحة ${ar(p)}، ${H.length===1?'موضع واحد':H.length===2?'موضعان':ar(H.length)+(H.length>10?' موضعًا':' مواضع')}</b>${W.map(x=>{const e=x.last?` <span class="an">۝${ar(x.a)}</span> `:' ',s=x.s!==last&&x.a===1&&x.w===1?`<span class="sh">سورة ${M.SURA[x.s-1]}</span>`:'';last=x.s;return s+(H.includes(x)?`<mark>${hw(x,apR)}</mark>`:esc(x.t))+e}).join('')}<div class="ref"><span></span><button type="button" class="b" data-gop="${H[0].k}">فتح الصفحة</button></div></div>`}}
  else{const Ws=await Promise.all(sh.map(g=>{const [s,a]=un(g);return rangeWords(s,a,s,a)}));Ws.forEach(v=>{const H=v.filter(x=>x.r.has(apR));if(!H.length)return;if(AV==='a'){o+=ayBox(v[0].s+':'+v[0].a,v,x=>x.r.has(apR),'',x=>hw(x,apR));return}
   o+=`<div class="ay wt"><div>${H.slice(0,8).map(x=>`<span class="wtw">${hw(x,apR)}</span>`).join('')}</div><div class="ref"><span>${refA(v[0].s,v[0].a)}</span><button type="button" class="b" data-pw="${H[0].k}" aria-label="استماع"><svg class="i" aria-hidden="true"><use href="#i-sound"/></svg></button><button type="button" class="b" data-go="${H[0].k}">فتح الموضع</button></div></div>`})}
 }catch(e){o='<p>تعذّر تحميل الأمثلة، تأكدي من الاتصال.</p>'}
 if(busy!==tk||!$('apl'))return;
 $('apl').innerHTML=`<button type="button" class="b" data-a="apb">→ كل الأحكام</button><h3>${dot(apR)} ${R[apR][1]}</h3><p class="mu">${R[apR][3]}</p><p><b>${ar(tot)}</b> آية في النطاق${pg?`، في ${ar(pg.length)} صفحة`:''}</p>`+(o||'<p>لا موضع لهذا الحكم في النطاق المختار.</p>')+(src.length>n?`<button type="button" class="b pr" data-a="apm">${ar(Math.min(AN,src.length-n))} ${AN>10?'مثالًا آخر':'أمثلة أخرى'}</button>`:'')}
function ayBox(k,v,hit,extra,mk){const f=v.find(hit)||v[0];let a=v;if(v.length>26){const i=v.indexOf(f),s=Math.max(0,i-9);a=v.slice(s,s+24);}
 return `<div class="ay">${a!==v&&a[0]!==v[0]?'… ':''}${a.map(x=>hit(x)?`<mark>${mk?mk(x):esc(x.t)}</mark>`:esc(x.t)).join(' ')}${a!==v&&a[a.length-1]!==v[v.length-1]?' …':''}<div class="ref"><span>${refA(f.s,f.a)}${extra||''}</span><button type="button" class="b" data-go="${f.k}">فتح الموضع</button></div></div>`}
A.apb=()=>{apR=null;apN=0;drawAp()};A.apm=()=>{apN=Math.max(apN,AN)+AN;const y=$('tp').scrollTop;drawAp().then(()=>$('tp').scrollTop=y)};A.rsc=()=>{ruleSel.clear();ls('mushafRuleSel',[]);deco();body()};A.wqx=()=>{WQ=null;flash=null;deco();body()};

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
/* صوت الكلمة: يُقتطع مقطعها من ملف الآية بعد فكّه، فلا يعتمد على القفز داخل الملف */
const CB=new Map(),pwEl=()=>{if(!pwA){pwA=new Audio();pwA.preload='auto'}return pwA};
const PSIL='data:audio/wav;base64,UklGRiwAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQgAAACAgICAgICAgA==';
/* داخل اللمسة نفسها حتى يسمح الآيفون بالتشغيل بعد التحميل */
const pwOpen=()=>{const A=pwEl();if(A._ul)return;A._ul=1;A.src=PSIL;const q=A.play();if(q)q.catch(()=>{A._ul=0})};
function ayBuf(u){if(CB.has(u))return CB.get(u);const p=fetch(u).catch(()=>fetch(u,{cache:'reload'})).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(ab=>new Promise((ok,no)=>{AX=AX||new (window.AudioContext||window.webkitAudioContext)();const q=AX.decodeAudioData(ab,ok,no);if(q&&q.catch)q.catch(no)}));p.catch(()=>CB.delete(u));CB.set(u,p);if(CB.size>3)CB.delete(CB.keys().next().value);return p}
function wavOf(buf,a,z){const sr=buf.sampleRate,d=buf.getChannelData(0),i0=Math.max(0,Math.round(a*sr)),n=Math.max(1,Math.min(d.length,Math.round(z*sr))-i0),v=new DataView(new ArrayBuffer(44+n*2)),S=(o,x)=>{for(let i=0;i<x.length;i++)v.setUint8(o+i,x.charCodeAt(i))},fd=Math.min(n>>1,Math.round(sr*.012));
 S(0,'RIFF');v.setUint32(4,36+n*2,true);S(8,'WAVEfmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,sr,true);v.setUint32(28,sr*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);S(36,'data');v.setUint32(40,n*2,true);
 for(let i=0;i<n;i++){const g=Math.min(1,i/fd,(n-1-i)/fd);v.setInt16(44+i*2,Math.max(-1,Math.min(1,d[i0+i]*g))*32767,true)}return new Blob([v],{type:'audio/wav'})}
/* a وz بالثواني، ودونهما تُشغّل الآية كلها */
async function clip(u,a,z){const A=pwEl(),tk=A._tk=(A._tk||0)+1;A.pause();let src=u;if(a!=null){const m=Math.max(0,.3-(z-a))/2;src=URL.createObjectURL(wavOf(await ayBuf(u),a-.03-m,z+.05+m))}if(A._tk!==tk)return;
 if(A._b)URL.revokeObjectURL(A._b);A._b=a!=null?src:null;A.src=src;return new Promise((ok,no)=>{const end=()=>{A.removeEventListener('ended',end);A.removeEventListener('pause',end);A.removeEventListener('error',bad);ok()},bad=()=>{end();no()};A.play().then(()=>{A.addEventListener('ended',end);A.addEventListener('pause',end);A.addEventListener('error',bad)}).catch(no)})}
const wT=(x,k)=>x.f.find(q=>q[2]===k);
async function playWord(k,whole){const {s,a}=PK(k);pwOpen();M.hzStop();try{const d=await M.hzData(s,'h'),x=d.ay[a],w=!whole&&wT(x,k);if(!whole&&!w)toast('توقيت هذه الكلمة غير متوفر، فهذه الآية كاملة');await(w?clip(x.url,w[0]/1000,w[1]/1000):clip(x.url))}catch(e){toast(navigator.onLine===false?'تعذّر تحميل الصوت، تأكدي من الاتصال':'تعذّر تشغيل الصوت، اضغطي مرة أخرى')}}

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
/* الآية الحالية داخل نطاق التسميع */
let RI=0;const rcI=()=>ivs('rec'),rcG=()=>{const I=rcI(),n=ivN(I);RI=Math.max(0,Math.min(n-1,RI));return ivAt(I,RI)};
const big=()=>!['page','ward'].includes(RG.rec.m);
const navUI=t=>{const I=rcI(),n=ivN(I),g=rcG(),[s,a]=un(g);return `<p><b>${t}: ${refA(s,a)}</b> <span class="mu">— ${ar(RI+1)} من ${ar(n)} في النطاق</span></p><div class="g3"><button type="button" class="b" data-a="rgp"${RI?'':' disabled'}>→ السابقة</button><button type="button" class="b" data-a="rgr"${n>1?'':' disabled'}>آية عشوائية</button><button type="button" class="b" data-a="rgn"${RI<n-1?'':' disabled'}>التالية ←</button></div><button type="button" class="b" style="width:100%;margin-top:6px" data-a="rgc">الآية المحددة في المصحف</button>`};
const mvA=async i=>{if(MR&&MR.state==='recording')return toast('أوقفي التسجيل أولًا');cmpStop();RI=i;const [s,a]=un(rcG());recOut();const p=M.pageAt(s,a);if(RG.rec.m!=='page'){if(p!==M.cur)await M.show(p);SEL=s+':'+a;deco()}};
A.rgp=()=>mvA(RI-1);A.rgn=()=>mvA(RI+1);A.rgr=()=>{const n=ivN(rcI());let i=RI;while(i===RI)i=Math.floor(Math.random()*n);return mvA(i)};
A.rgc=()=>{if(!SEL){toast('اضغطي على آية في صفحة المصحف أولًا');return}pickA(SEL)};
function pickA(ay){const g=gi(...ay.split(':').map(Number));let i=ivIx(rcI(),g);if(i<0){toast('الآية خارج النطاق المختار، فوُسّع النطاق إلى المصحف كاملًا');RG.rec.m='all';rgSave();i=g;RI=i;body();return}mvA(i)}
async function rng(){const I=rcI(),g0=rcG();let W=[],p0=0;for(let [a,z] of I){if(z<g0)continue;a=Math.max(a,g0);const [s1,a1]=un(a),p1=M.pageAt(s1,a1);if(!p0)p0=p1;if(W.length&&p1>p0+14)break;const pz=Math.min(604,p0+14);if(M.pageAt(...un(z))>pz)z=pz<604?gi(...M.PS[pz])-1:z;if(z<a)break;W=W.concat(await rangeWords(...un(a),...un(z)))}return W}
const rngName=W=>{const a=W[0],b=W[W.length-1];return a.s===b.s?`${M.SURA[a.s-1]} ${ar(a.a)} – ${ar(b.a)}`:`${refA(a.s,a.a)} – ${refA(b.s,b.a)}`};
P.rec=async b=>{const t=sub.rec;if(RCT){recUI(b);return}
 b.innerHTML=`<div class="sg rtb r3" role="tablist">${[['self','mic','المسمّع الذاتي'],['hid','lock','الحفظ الغيبي'],['cmp','pen','أكملي الآية'],['sim','doc','المتشابهات'],['mic','play','التسجيل']].map(([k,i,l])=>`<button type="button" role="tab" data-sub="${k}" aria-selected="${t===k}" class="${t===k?'on':''}"><svg class="i" aria-hidden="true"><use href="#i-${i}"/></svg>${l}</button>`).join('')}</div>${t==='self'?loginNote()+(lastRep||''):''}${rgUI('rec','نطاق التسميع')}<div id="rgo"></div>`;await recOut()};
async function recOut(){const b=$('rgo'),t=sub.rec;if(!b||RCT)return;
 if(t==='self'){if(!SR&&RS.m==='voice')RS.m='hand';
  b.innerHTML=`<p class="mu">سمّعي من حفظك والكلمات مخفية، واستعيني بثلاث كلمات عند التعثر.</p>${big()?navUI('بداية التسميع')+'<p class="mu">يبدأ التسميع من هذه الآية ويكمل في النطاق حتى تنهيه، وأقصاه خمس عشرة صفحة في الجلسة.</p>':''}<label class="f">طريقة المتابعة<select id="rcm"><option value="voice"${RS.m==='voice'?' selected':''}${SR?'':' disabled'}>متابعة صوتية${SR?'':' (غير متاحة في هذا المتصفح)'}</option><option value="hand"${RS.m==='hand'?' selected':''}>متابعة يدوية</option></select></label>
  <div class="note">${RS.m==='voice'?'تنكشف الكلمات التي تعرّف عليها المتصفح أثناء قراءتك، وقد يُرسل الصوت إلى خدمة المتصفح لمعالجته. الصوت غير الواضح لا يُحسب خطأ.<br>':''}<b>أخطاء الحركات والتجويد لا تُكتشف آليًا</b>، فسجّليها بنفسك أو في التسميع عند معلمتك.</div><button type="button" class="b pr" data-a="rcs">ابدئي التسميع</button><h3>جلساتي السابقة</h3>${D.ses.l.slice(0,12).map(x=>`<div class="it" style="cursor:default"><span class="g">${esc(x.r)}<br><small>${new Date(x.t).toLocaleDateString('ar-SA')}، ${ar(x.w)} كلمة</small></span><small>الأخطاء ${ar(x.e)}<br>المساعدة ${ar(x.h)}</small></div>`).join('')||'<p class="mu">لا جلسات بعد.</p>'}`;return}
 if(t==='hid'){b.innerHTML=`<p class="mu">تُخفى كلمات آيات النطاق من الصفحة المعروضة. اضغطي على الكلمة لكشفها.</p>${big()?navUI('الآية'):''}<div class="sg" style="margin-top:8px">${[['all','إخفاء الكل'],['fst','إبقاء أول الآية'],['alt','كلمة وكلمة'],['end','أواخر الآي']].map(([k,l])=>`<button type="button" data-hm="${k}" class="${HID&&hidM===k?'on':''}">${l}</button>`).join('')}</div><button type="button" class="b" style="width:100%" data-a="hof">إظهار الكل</button>`;return}
 if(t==='cmp'){b.innerHTML='<div id="cmb"><p class="mu">جارٍ التحضير…</p></div>';await cmp();return}
 if(t==='sim'){b.innerHTML=`<p class="mu">${SEL?'الآية المحددة: <b>'+refA(...SEL.split(':').map(Number))+'</b>، وتُعرض المواضع الواقعة في النطاق المختار.':'اضغطي على آية في الصفحة لترَي المواضع التي تشترك معها في أربع كلمات متتالية فأكثر، في النطاق المختار.'}</p><div class="note">هذه مقارنة لفظية آلية لنص المصحف كله، وليست من كتاب في المتشابهات.</div><div id="smb"></div>`;if(SEL)sims();return}
 micUI(b)}
A.hof=()=>{HID=null;deco();recOut()};
async function hide(m,turn){hidM=m;const I=rcI();let W=(await needPg()).filter(x=>ivHas(I,gi(x.s,x.a)));if(!W.length&&!turn){const [s,a]=un(rcG());await M.show(M.pageAt(s,a));W=(await needPg()).filter(x=>ivHas(I,gi(x.s,x.a)))}
 HID=new Set(W.filter((x,i)=>m==='all'||(m==='fst'&&x.w>1)||(m==='alt'&&x.w%2===0)||(m==='end'&&(x.last||(W[i+1]&&W[i+1].last)))).map(x=>x.k));HID.pg=M.cur;deco();if(cur==='rec')recOut()}
/* أكملي الآية */
async function cmp(){let m={};const I=rcI(),n=ivN(I);
 if(!C){try{const S=new Set();for(let z=0;z<200&&S.size<Math.min(n,14);z++)S.add(ivAt(I,Math.floor(Math.random()*n)));const Ws=await Promise.all([...S].map(g=>{const [s,a]=un(g);return rangeWords(s,a,s,a)}));Ws.forEach(v=>{if(v.length)m[v[0].s+':'+v[0].a]=v})}catch(e){if($('cmb'))$('cmb').innerHTML='<p>تعذّر التحميل، تأكدي من الاتصال.</p>';return}
  if(!$('cmb'))return;const L=Object.values(m).filter(v=>v.length>=6);
  const pick=a=>a[Math.floor(Math.random()*a.length)];for(let z=0;z<40&&!C&&L.length>2;z++){const v=pick(L),cut=3+Math.floor(Math.random()*(v.length-5)),q=Math.min(3,v.length-cut),an=v.slice(cut,cut+q).map(x=>x.t).join(' ');const o=new Set([an]);for(let y=0;y<60&&o.size<3;y++){const u=pick(L);if(u===v)continue;const c=2+Math.floor(Math.random()*(u.length-4));const t=u.slice(c,c+q).map(x=>x.t).join(' ');if(base(t)!==base(an)&&![...o].some(q=>base(q)===base(t)))o.add(t)}if(o.size===3)C={v,cut,an,o:[...o].sort(()=>Math.random()-.5),a:null}}
  if(!C){$('cmb').innerHTML='<p>آيات هذا النطاق قليلة أو قصيرة، اختاري نطاقًا أوسع.</p>';return}}
 const q=C.v.slice(Math.max(0,C.cut-12),C.cut);$('cmb').innerHTML=`<div class="ay">${C.cut>12?'… ':''}${q.map(x=>esc(x.t)).join(' ')} <b>……</b><div class="ref">${refA(C.v[0].s,C.v[0].a)}</div></div>${C.o.map((o,i)=>`<button type="button" class="b qw ${C.a!=null?(o===C.an?'ok':i===C.a?'no':''):''}" style="display:block;width:100%;margin:6px 0" data-ca="${i}" ${C.a!=null?'disabled':''}>${esc(o)}</button>`).join('')}${C.a!=null?`<p role="status"><b>${C.o[C.a]===C.an?'أحسنتِ، إجابة صحيحة!':'راجعي الموضع في المصحف.'}</b></p><div class="rw"><button type="button" class="b" data-go="${C.v[C.cut].k}">فتح الموضع</button></div><button type="button" class="b pr" data-a="cmn">آية أخرى</button>`:''}`}
A.cmn=()=>{C=null;cmp()};
/* التسجيل: آية آية، ويُحفظ على الجهاز نفسه */
const IDB=()=>new Promise((ok,no)=>{const q=indexedDB.open('rihlaRec',1);q.onupgradeneeded=()=>q.result.createObjectStore('r');q.onsuccess=()=>ok(q.result);q.onerror=()=>no(q.error)});
const MEM={};async function idb(m,k,v){try{const d=await IDB();return await new Promise((ok,no)=>{const t=d.transaction('r',m==='get'?'readonly':'readwrite'),q=m==='get'?t.objectStore('r').get(k):m==='put'?t.objectStore('r').put(v,k):t.objectStore('r').delete(k);t.oncomplete=()=>{d.close();ok(q.result)};t.onerror=t.onabort=()=>{d.close();no(t.error)}})}catch(e){if(m==='get')return MEM[k];if(m==='put'){MEM[k]=v;return 'mem'}delete MEM[k]}}
let AX=null,RB=null,CT=0,recT=0;const ax=()=>{AX=AX||new (window.AudioContext||window.webkitAudioContext)();if(AX.state!=='running')AX.resume();return AX};
const rKey=ay=>who()+'|'+ay;
function cmpStop(){CT++;if(cmpStop.s)try{cmpStop.s.stop()}catch(e){}cmpStop.s=null;if(pwA)pwA.pause();qa('.rwr.on').forEach(x=>x.classList.remove('on'));const q=document.querySelector('[data-a=ralt]');if(q)q.classList.remove('on')}
/* حدود الكلمات في تسجيل الطالبة تقريبية: على نسبة كلمات الحصري، ثم إلى أقرب موضع خافت */
function segs(buf,H){const d=buf.getChannelData(0),sr=buf.sampleRate,st=Math.floor(sr*.01),E=[];for(let i=0;i+st<=d.length;i+=st){let s=0;for(let j=i;j<i+st;j+=2)s+=d[j]*d[j];E.push(Math.sqrt(s/(st/2)))}
 const mx=Math.max(...E,1e-6),th=Math.max(mx*.06,.0015);let a=E.findIndex(x=>x>th),z=E.length-1;while(z>a&&E[z]<=th)z--;if(a<0){a=0;z=E.length-1}a=Math.max(0,a-6);z=Math.min(E.length-1,z+14);
 const h0=H[0][0],h1=H[H.length-1][1],f=(z-a)/Math.max(1,h1-h0),cut=[a];for(let i=1;i<H.length;i++){const c=a+((H[i-1][1]+H[i][0])/2-h0)*f,w=Math.max(4,Math.min(30,(H[i][1]-H[i-1][0])*f*.22));let b=Math.round(c),m=1e9;for(let j=Math.max(cut[i-1]+5,Math.round(c-w));j<=Math.min(z-5,c+w);j++){const v=((E[j-1]||0)+E[j]+(E[j+1]||0))/3+Math.abs(j-c)/w*mx*.04;if(v<m){m=v;b=j}}cut.push(Math.max(cut[i-1]+2,b))}cut.push(z);
 return {a:a/100,z:(z+1)/100,w:H.map((_,i)=>[cut[i]/100,cut[i+1]/100])}}
async function recLoad(ay){const k=rKey(ay);if(RB&&RB.k===k&&!RB.re)return RB;const v=await idb('get',k),[s,a]=ay.split(':').map(Number),o={k,ay,v,W:await rangeWords(s,a,s,a)};
 try{const x=(await M.hzData(s,'h')).ay[a];o.H=o.W.map(q=>{const y=wT(x,q.k);return y?[y[0],y[1]]:null});o.url=x.url}catch(e){o.H=null}
 if(v)try{const X=AX||(AX=new (window.AudioContext||window.webkitAudioContext)()),ab=await v.b.arrayBuffer();o.buf=await new Promise((ok,no)=>{const p=X.decodeAudioData(ab,ok,no);if(p&&p.catch)p.catch(no)});if(o.H&&o.H.every(Boolean))o.S=segs(o.buf,o.H)}catch(e){o.bad=1}
 return RB=o}
const ms=()=>MR&&MR.state==='recording'&&MR.ay;
async function micUI(b){const ay=un(rcG()).join(':'),tk=micUI.t={};let o=RB&&RB.k===rKey(ay)?RB:null;
 const top=`<p class="mu">سجّلي تلاوتك لآية من النطاق، ثم استمعي لتسجيلك ولتسجيل الحصري كلمةً بكلمة. يبقى التسجيل على جهازك ولا يُرسل إلى أي جهة.</p>${navUI('الآية')}`;
 b.innerHTML=top+'<div id="mcb"><p class="mu">جارٍ التحضير…</p></div>';if(!o)try{o=await recLoad(ay)}catch(e){if(micUI.t===tk&&$('mcb'))$('mcb').innerHTML='<p>تعذّر تحميل الآية، تأكدي من الاتصال.</p>';return}
 if(micUI.t!==tk||!$('mcb'))return;const on=!!ms(),v=o.v,ok=v&&o.buf;
 $('mcb').innerHTML=`<button type="button" class="b pr${on?' rcg':''}" data-a="mrec">${on?'<span id="rtm"></span> إيقاف التسجيل':(v?'⏺ إعادة التسجيل':'⏺ ابدئي التسجيل')}</button><div class="g3"><button type="button" class="b" data-a="rmine"${ok&&!on?'':' disabled'}>▶ تسجيلي</button><button type="button" class="b" data-a="rhus"${o.H&&!on?'':' disabled'}>▶ الحصري</button><button type="button" class="b" data-a="ralt"${o.S&&!on?'':' disabled'}>⇄ كلمةً بكلمة</button></div>
 <p class="mu" role="status">${on?'يُسجَّل الآن، اقرئي الآية كاملة ثم اضغطي «إيقاف التسجيل».':v?(o.bad?'تعذّرت قراءة التسجيل، أعيديه.':`حُفظ تسجيلك على هذا الجهاز (${ar(Math.max(1,Math.round(o.buf?o.buf.duration:v.d||1)))} ث). استمعي له وقارنيه بالحصري.${o.S?' تقسيم تسجيلك على الكلمات تقريبي، فقد يسبق أو يتأخر قليلًا.':''}`):'لا تسجيل لهذه الآية بعد.'}${o.H?'':' تعذّر تحميل صوت الحصري، تأكدي من الاتصال.'}</p>
 <div class="rwl">${o.W.map((x,i)=>`<div class="rwr" data-rwi="${i}"><span class="qw g">${wh(x)}</span><button type="button" class="b" data-rh="${i}"${o.H&&o.H[i]&&!on?'':' disabled'}>الحصري</button><button type="button" class="b" data-rm="${i}"${o.S&&!on?'':' disabled'}>تسجيلي</button></div>`).join('')}</div>
 ${v&&!on?`<div class="rw"><a class="b" style="text-align:center;text-decoration:none" href="${v.u||(v.u=URL.createObjectURL(v.b))}" download="tilawa-${ay.replace(':','-')}.${/mp4/.test(v.b.type)?'m4a':/ogg/.test(v.b.type)?'ogg':'webm'}">حفظ نسخة</a><button type="button" class="b dn" data-a="mdel">حذف التسجيل</button></div>`:''}
 <details data-free><summary>تسجيل حر لصفحة أو أكثر</summary><p class="mu">يزول هذا التسجيل عند إغلاق الصفحة ما لم تحفظيه.</p><button type="button" class="b" style="width:100%" data-a="mic">${MR&&MR.state==='recording'&&!MR.ay?'⏹ إيقاف التسجيل':'⏺ ابدئي'}</button>${RCL.map((x,i)=>`<h3>التسجيل ${ar(RCL.length-i)}، ${esc(x.n)}</h3><audio controls src="${x.u}"></audio><div class="rw"><a class="b" style="text-align:center;text-decoration:none" href="${x.u}" download="tilawa-${RCL.length-i}.${x.e}">حفظ على الجهاز</a><button type="button" class="b dn" data-rd="${i}">حذف</button></div>`).join('')}</details>`;
 if(RCL.length||(MR&&!MR.ay))document.querySelector('[data-free]').open=true}
async function mrStart(done,ay){let s;try{s=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false}})}catch(e){toast('لم يُسمح باستخدام الميكروفون في هذه الصفحة');return}
 M.hzStop();cmpStop();MR=new MediaRecorder(s);const me=MR,ch=[],t0=Date.now();me.ay=ay;me.ondataavailable=e=>{if(e.data.size)ch.push(e.data)};me.onstop=async()=>{clearInterval(recT);s.getTracks().forEach(t=>t.stop());const ty=me.mimeType||'audio/mp4';MR=null;await done(new Blob(ch,{type:ty}),(Date.now()-t0)/1000);if(cur==='rec')recOut()};
 me.start();recOut();clearInterval(recT);recT=setInterval(()=>{const n=Math.floor((Date.now()-t0)/1000),e=$('rtm');if(e)e.textContent=ar(Math.floor(n/60)+':'+String(n%60).padStart(2,'0'));if(ay&&n>=300&&me.state==='recording')me.stop()},300)}
A.mrec=()=>{if(MR&&MR.state==='recording'){MR.stop();return}ax();const ay=un(rcG()).join(':');return mrStart(async(b,d)=>{if(!b.size||d<.4){toast('التسجيل قصير جدًا، أعيديه');return}const r=await idb('put',rKey(ay),{b,d,t:Date.now()});if(r==='mem')toast('تعذّر الحفظ الدائم، فيبقى التسجيل حتى إغلاق الصفحة');RB=null},ay)};
A.mic=()=>{if(MR&&MR.state==='recording'){MR.stop();return}const nm='صفحة '+ar(M.cur);return mrStart(async b=>{const ty=b.type;RCL.unshift({u:URL.createObjectURL(b),n:nm,e:/mp4/.test(ty)?'m4a':/ogg/.test(ty)?'ogg':'webm'})})};
A.mdel=async()=>{if(!A.mdel.a){A.mdel.a=1;toast('اضغطي مرة أخرى لحذف تسجيل الآية');setTimeout(()=>A.mdel.a=0,3000);return}A.mdel.a=0;await idb('del',RB.k);RB=null;recOut()};
const mine=(a,z)=>new Promise(ok=>{const X=ax(),q=X.createBufferSource();q.buffer=RB.buf;q.connect(X.destination);q.onended=ok;cmpStop.s=q;q.start(0,a,Math.max(.05,z-a))});
const hus=(a,z)=>a==null?clip(RB.url):clip(RB.url,a/1000,z/1000);
async function play(f,i){M.hzStop();cmpStop();const me=CT;const row=n=>{qa('.rwr').forEach(x=>x.classList.toggle('on',+x.dataset.rwi===n))};try{if(i!=null)row(i);await f(()=>CT===me,row)}catch(e){toast('تعذّر تشغيل الصوت، تأكدي من الاتصال')}if(CT===me)row(-1)}
A.rmine=()=>play(()=>RB.S?mine(RB.S.a,RB.S.z):mine(0,RB.buf.duration));
A.rhus=()=>{pwOpen();return play(()=>hus())};
A.ralt=()=>{const b=document.querySelector('[data-a=ralt]');if(b.classList.contains('on')){cmpStop();return}pwOpen();return play(async(go,row)=>{b.classList.add('on');b.textContent='⏹ إيقاف';for(let i=0;i<RB.W.length&&go();i++){row(i);const e=document.querySelector(`[data-rwi="${i}"]`);if(e)e.scrollIntoView({block:'nearest',behavior:'smooth'});await hus(...RB.H[i]);if(!go())break;await new Promise(r=>setTimeout(r,120));await mine(...RB.S.w[i]);await new Promise(r=>setTimeout(r,260))}}).then(()=>{b.classList.remove('on');b.textContent='⇄ كلمةً بكلمة'})};
/* المتشابهات اللفظية */
let GR=null;
async function grams(){if(GR)return GR;const W=await scopeWords('all'),m=new Map();W.forEach(x=>{const k=x.s+':'+x.a;if(!m.has(k))m.set(k,[]);m.get(k).push(x)});const g=new Map();m.forEach((v,k)=>{const b=v.map(x=>base(x.t));v.b=b;for(let i=0;i+4<=b.length;i++){const q=b.slice(i,i+4).join(' ');if(!g.has(q))g.set(q,[]);g.get(q).push([k,i])}});return GR={m,g}}
async function sims(){const box=$('smb'),me=SEL;box.innerHTML='<p class="mu">جارٍ البحث في المصحف كاملًا…</p>';let G;try{G=await grams()}catch(e){box.innerHTML='<p>تعذّر التحميل، تأكدي من الاتصال.</p>';return}
 if(SEL!==me||!$('smb'))return;const v=G.m.get(me),b=v.b,best={};for(let i=0;i+4<=b.length;i++)(G.g.get(b.slice(i,i+4).join(' '))||[]).forEach(([k,j])=>{if(k===me)return;const u=G.m.get(k).b;let n=4;while(i+n<b.length&&j+n<u.length&&b[i+n]===u[j+n])n++;if(!best[k]||best[k].n<n)best[k]={i,j,n}});
 const I=rcI(),L=Object.entries(best).filter(([k])=>RG.rec.m==='page'||RG.rec.m==='ward'||ivHas(I,gi(...k.split(':').map(Number)))).sort((x,y)=>y[1].n-x[1].n),sh=L.slice(0,20);$('smb').innerHTML=L.length?`<p><b>${L.length===1?'موضع واحد':L.length===2?'موضعان':ar(L.length)+(L.length>10?' موضعًا':' مواضع')}</b>${L.length>20?'، يُعرض أقربها':''}. المظلَّل هو المشترك.</p>`+sh.map(([k,z])=>{const u=G.m.get(k),S1=new Set(u.slice(z.j,z.j+z.n));return ayBox(k,u,x=>S1.has(x),`، ${ar(z.n)} كلمات مشتركة`)}).join(''):'<p>لا مواضع في هذا النطاق تشترك معها في أربع كلمات متتالية.</p>'}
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
 if(d.sub){if(cur==='lrn'){qzK=null;Q=null}if(cur==='rec'){if(MR&&MR.state==='recording')MR.stop();cmpStop();HID=null;C=null}flash=null;WQ=null;sub[cur]=d.sub;if(d.sub!=='def')RO=null;deco();body();return}
 if(d.go)return void go(d.go);
 if(d.rgm||d.rgj)return void rgClick(d);
 if(d.ro){RO=RO===d.ro?null:d.ro;const y=$('tp').scrollTop;body();$('tp').scrollTop=y;needPg().then(w=>{deco();if(RO&&!w.some(x=>x.r.has(RO)))toast('لا موضع لهذا الحكم في الصفحة المعروضة')});return}
 if(d.av){AV=d.av;ls('mushafApView',AV);apN=0;qa('[data-av]').forEach(x=>{x.classList.toggle('on',x===t);x.setAttribute('aria-pressed',String(x===t))});drawAp();return}
 if(d.gop){RO=apR;return void go(d.gop)}
 if(d.rh!=null)return void play(()=>hus(...RB.H[+d.rh]),+d.rh);
 if(d.rm!=null)return void play(()=>mine(...RB.S.w[+d.rm]),+d.rm);
 if(d.ap){WQ=null;sub.rul='app';apR=d.ap;apN=0;body();$('tp').scrollTop=0;return}
 if(d.tip){leave();cur='rul';sub.rul='app';apR=d.tip;RG.app={m:'sur',j:[],s:[7,8,9,10,11,12,13,14,15,16,17,18],f:[1,1],t:[114,6]};rgSave();AV='a';apN=0;draw();badge();return}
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
 if(rgChange(t))return;if(t.id==='apn'){AN=+v;ls('mushafApN',AN);apN=0;drawAp();return}
 if(t.dataset.rs){t.checked?ruleSel.add(t.dataset.rs):ruleSel.delete(t.dataset.rs);ls('mushafRuleSel',[...ruleSel]);needPg().then(deco);return}
 switch(t.id){
 case 'mpo':mapOn=t.checked;deco();break;case 'mpw':mapWho=v;deco();body();break;
 case 'lrc':M.hzStop();M.rc=v;break;case 'lsp':try{localStorage.setItem('recSpeed',v)}catch(x){}if(M.HZ.a)M.HZ.a.playbackRate=+v;break;
 case 'lmo':LS.m=v;L();body();break;case 'lsu':LS.s=+v;LS.a=1;LS.b=M.AC[LS.s-1];L();body();break;case 'lfa':LS.a=num(v)||1;L();break;case 'lta':LS.b=num(v)||1;L();break;case 'lea':LS.e=+v;L();break;case 'lre':LS.r=+v;L();break;
 case 'lfo':LS.f=M.HZ.fol=t.checked;if(!LS.f)hay=null;L();deco();break;case 'lwo':LS.w=M.HZ.wh=t.checked;L();break;
 case 'rcm':RS.m=v;recOut();break;
 case 'evn':evN=v;evW=null;ev='';mapWho=v;body();deco();break;case 'ikw':IK.w=+v;break}}
function onIn(e){const t=e.target;if(rgInput(t))return;if(t.id==='lpos'&&M.HZ.a&&M.HZ.a.duration)M.HZ.a.currentTime=t.value/1000*M.HZ.a.duration;if(t.id==='lvo'){LS.v=+t.value;if(M.HZ.a)M.HZ.a.volume=LS.v;ls('mushafListen',LS)}if(t.id==='ikw')IK.w=+t.value}
/* الآية تحت الإصبع: السطر أولًا ثم أقرب كلمة فيه، لأن الحروف العالية تتداخل بين الأسطر */
function elAt(e){let L=null;for(const l of document.querySelectorAll('.page .ln')){const r=l.getBoundingClientRect();if(e.clientY>=r.top&&e.clientY<r.bottom){L=l;break}}if(!L)return null;let b=null,m=1e9;for(const x of L.children){if(!x.dataset.k&&!x.dataset.n)continue;const r=x.getBoundingClientRect(),d=e.clientX<r.left?r.left-e.clientX:e.clientX>r.right?e.clientX-r.right:0;if(d<m){m=d;b=x}}return b&&m<=24?b:null}
function ayAt(e){const b=elAt(e);if(!b)return null;const k=b.dataset.k;return k?k.slice(0,k.lastIndexOf(':')):b.dataset.n}
function onPg(e){if(inkOn)return;if((!cur||cur==='aud')&&!RCT&&!HID){const y=ayAt(e);if(y)void playAy(y);return}const x=elAt(e);if(!x)return;const k=x.dataset.k,ay=k?k.slice(0,k.lastIndexOf(':')):x.dataset.n;
 if(!cur||cur==='aud')return;
 if(cur==='rul'){if(!k)return;wordAt(k).then(w=>{if(cur!=='rul'||!w)return;WQ=w;flash=k;deco();body();$('tp').scrollTop=0});return}
 if(cur==='rec'&&(sub.rec==='mic'||(sub.rec==='self'&&big()))){SEL=ay;deco();pickA(ay);return}
 if(cur==='evl'&&k&&evN){evW=k;flash=k;ev=$('evr')?$('evr').value:ev;deco();body();$('tp').scrollTop=0;return}
 if(HID&&k&&HID.has(k)){HID.delete(k);deco();return}
 if(RCT)return;
 if(cur==='ink'&&IK.t==='mk'){setAm(D.am.l.includes(ay)?D.am.l.filter(q=>q!==ay):[...D.am.l,ay]);body();return}
 if(cur==='bmk'||(cur==='rec'&&sub.rec==='sim')){SEL=SEL===ay?null:ay;deco();body();return}
 if(!pin)close()}
window.MT={
 init(){M=window.MU;SE=null;D=Object.assign(blank(),lg('mushafData|زائرة',{}));M.HZ.fol=LS.f;M.HZ.wh=LS.w;
  if(M.HZ.pend)RG.rec.m='ward';else if(RG.rec.m==='ward')RG.rec.m='page';$('tp').addEventListener('toggle',e=>{const k=e.target.dataset&&e.target.dataset.rgd;if(k)RGO[k]=e.target.open},true);
  $('tbr').onclick=e=>{const b=e.target.closest('[data-p]');if(b)cur===b.dataset.p?close():open(b.dataset.p)};
  $('tp').addEventListener('click',onTp);$('tp').addEventListener('change',onCh);$('tp').addEventListener('input',onIn);$('pg').addEventListener('click',onPg);
  addEventListener('resize',()=>requestAnimationFrame(inkSize));addEventListener('focus',()=>user());user(true)},
 page(){const p=M.cur;stroke=null;inkSize();deco();pageWords(p).then(()=>{if(M.cur!==p)return;deco();
   if(HID&&HID.pg!==p)hide(hidM,1);if(cur==='rec'&&RG.rec.m==='page'&&!RCT&&!MR){RI=0;C=null;if(sub.rec!=='sim'&&sub.rec!=='hid')body()}
   if(cur==='bmk'||cur==='ink'||(cur==='lrn'&&sub.lrn==='quz'))body()}).catch(()=>{})},
 off(){if(hay){hay=null;deco()}},
 ayah(k){if(!LS.f)return;const a=k.slice(0,k.lastIndexOf(':'));if(a!==hay){hay=a;deco()}},
 close,_t:{rulesOf,pageWords,align:(W,t)=>{W.forEach(x=>x.q=sk(x.t));RCT={W,err:[],ix:{},bad:0};const i=align(t,0,true),r={i,err:RCT.err.map(e=>e.t),msg:RCT.msg};RCT=null;return r},scopeWords}};
})();
