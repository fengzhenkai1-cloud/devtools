(function(){'use strict';
const $=s=>document.querySelector(s);
const $$=s=>document.querySelectorAll(s);
const html=(s,...v)=>{const t=document.createElement('template');t.innerHTML=String.raw(s,...v);return t.content.firstElementChild;};

// ── Icons (inline SVG) ──
const I={braces:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 3h3v18h-3M8 21H5V3h3"/></svg>',
binary:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 12h4M14 12h4"/></svg>',
link:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71"/></svg>',
regex:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 3v10M12.4 5.8C13.7 4.7 15.3 4 17 4c2.8 0 5 2.2 5 5s-2.2 5-5 5M7 21V11M11.6 18.2C10.3 19.3 8.7 20 7 20c-2.8 0-5-2.2-5-5s2.2-5 5-5"/></svg>',
fingerprint:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 12C2 6.5 6.5 2 12 2s10 4.5 10 10c0 3.5-1.8 6.6-4.5 8.3M6.5 10c0-3 2.5-5.5 5.5-5.5s5.5 2.5 5.5 5.5M9.5 12a2.5 2.5 0 015 0c0 1.8-1 3.4-2.5 4.2"/></svg>',
shield:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
markdown:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 3v4a1 1 0 001 1h4"/><path d="M17 21H7a2 2 0 01-2-2V5a2 2 0 012-2h7l5 5v11a2 2 0 01-2 2z"/><line x1="9" y1="9" x2="9" y2="17"/><path d="M13 13l-2 2-2-2M13 13l-2-2-2 2"/></svg>',
type:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><polyline points="4 7 4 4 20 4 20 7"/><line x1="9" y1="20" x2="15" y2="20"/><line x1="12" y1="4" x2="12" y2="20"/></svg>',
case:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="6" width="20" height="12" rx="2"/><path d="M12 12h.01M8 12h.01M16 12h.01"/></svg>',
diff:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="9" height="9"/><rect x="13" y="13" width="9" height="9"/><path d="M13 2v9h9M2 13h9v9"/></svg>',
image:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>',
palette:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 2a10 10 0 0110 10c0 1.7-1.3 3-3 3h-3.5c-.8 0-1.5.7-1.5 1.5 0 .4.2.8.5 1.1.3.3.5.7.5 1.1 0 .8-.7 1.5-1.5 1.5H12"/></svg>',
qrcode:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="3" height="3"/><rect x="18" y="18" width="3" height="3"/><rect x="18" y="14" width="3" height="3"/><rect x="14" y="18" width="3" height="3"/></svg>',
key:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 11-7.778 7.778 5.5 5.5 0 017.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"/></svg>',
ruler:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M21.21 15.89A10 10 0 118 2.83M22 12A10 10 0 0012 2v10z"/><path d="M12 2v10l10 .05"/></svg>',
percent:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><line x1="19" y1="5" x2="5" y2="19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/></svg>',
dollar:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/></svg>',
};

// ── Tool Registry ──
const TOOLS=[
{id:'json-formatter',name:'JSON Formatter',desc:'Format, validate, minify, and beautify JSON',category:'Developer',icon:'braces',render:rJsonFormatter},
{id:'base64',name:'Base64 Encoder/Decoder',desc:'Encode and decode Base64 strings',category:'Developer',icon:'binary',render:rBase64},
{id:'url-encoder',name:'URL Encoder/Decoder',desc:'Encode and decode URL strings',category:'Developer',icon:'link',render:rUrlEncoder},
{id:'regex-tester',name:'Regex Tester',desc:'Test regular expressions with flags',category:'Developer',icon:'regex',render:rRegexTester},
{id:'uuid-generator',name:'UUID Generator',desc:'Generate UUID v4 and v1',category:'Developer',icon:'fingerprint',render:rUuidGen},
{id:'jwt-debugger',name:'JWT Debugger',desc:'Decode and inspect JWT tokens',category:'Developer',icon:'shield',render:rJwtDebugger},
{id:'markdown-preview',name:'Markdown Preview',desc:'Write and preview Markdown in real-time',category:'Text',icon:'markdown',render:rMarkdown},
{id:'word-counter',name:'Word Counter',desc:'Count words, characters, lines, and more',category:'Text',icon:'type',render:rWordCounter},
{id:'case-converter',name:'Case Converter',desc:'Convert text to various cases',category:'Text',icon:'case',render:rCaseConverter},
{id:'text-diff',name:'Text Diff Checker',desc:'Compare two texts and find differences',category:'Text',icon:'diff',render:rTextDiff},
{id:'image-compressor',name:'Image Compressor',desc:'Compress images right in your browser',category:'Image',icon:'image',render:rImageCompressor},
{id:'image-base64',name:'Image to Base64',desc:'Convert images to Base64 data URIs',category:'Image',icon:'image',render:rImageBase64},
{id:'color-converter',name:'Color Converter',desc:'Convert between HEX, RGB, and HSL',category:'Image',icon:'palette',render:rColorConverter},
{id:'qr-generator',name:'QR Code Generator',desc:'Generate QR codes from text or URLs',category:'Generator',icon:'qrcode',render:rQrGenerator},
{id:'password-gen',name:'Password Generator',desc:'Generate strong random passwords',category:'Generator',icon:'key',render:rPasswordGen},
{id:'unit-converter',name:'Unit Converter',desc:'Convert length, weight, temperature, and more',category:'Converter',icon:'ruler',render:rUnitConverter},
{id:'percentage-calc',name:'Percentage Calculator',desc:'Calculate percentages and ratios',category:'Converter',icon:'percent',render:rPercentageCalc},
{id:'loan-calc',name:'Loan Calculator',desc:'Calculate monthly payments and total interest',category:'Converter',icon:'dollar',render:rLoanCalc},
];

// ── Toast ──
function toast(msg){const e=$('#toast')||(()=>{const t=document.createElement('div');t.id='toast';t.className='toast';document.body.appendChild(t);return t;})();e.textContent=msg;e.classList.add('show');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('show'),2000);}
function copyText(text){navigator.clipboard.writeText(text).then(()=>toast('Copied!')).catch(()=>toast('Copy failed'));}

// ── Build Navigation ──
function buildNav(){const nav=$('#toolNav'),seen=new Set();nav.innerHTML='';
TOOLS.forEach(t=>{if(!seen.has(t.category)){seen.add(t.category);nav.appendChild(html`<div class="nav-category">${t.category} Tools</div>`);}
const item=html`<button class="nav-item" data-tool="${t.id}">${I[t.icon]}<span>${t.name}</span></button>`;
item.addEventListener('click',()=>{location.hash='#'+t.id;if(window.innerWidth<=768)$('#sidebar').classList.remove('open');});
nav.appendChild(item);});}

function buildGrid(){const grid=$('#toolGrid');grid.innerHTML='';
TOOLS.forEach(t=>{const card=html`<a class="tool-card" href="#${t.id}"><div class="card-icon">${I[t.icon]}</div><h3>${t.name}</h3><p>${t.desc}</p></a>`;grid.appendChild(card);});}

// ── Search ──
function initSearch(){const input=$('#searchInput');
input.addEventListener('input',()=>{const q=input.value.toLowerCase();
$$('.nav-item').forEach(el=>{const name=el.querySelector('span').textContent.toLowerCase();el.style.display=name.includes(q)?'':'none';});
$$('.nav-category').forEach(el=>{const next=el.nextElementSibling;if(next&&next.style.display==='none'){let allHidden=true,cur=next;while(cur&&!cur.classList.contains('nav-category')){if(cur.style.display!=='none'){allHidden=false;break;}cur=cur.nextElementSibling;}el.style.display=allHidden?'none':'';}else{el.style.display='';}});
});}

// ── Theme ──
function initTheme(){const saved=localStorage.getItem('theme')||'dark';document.documentElement.setAttribute('data-theme',saved);
$('#themeToggle').addEventListener('click',()=>{const cur=document.documentElement.getAttribute('data-theme');const next=cur==='light'?'dark':'light';document.documentElement.setAttribute('data-theme',next);localStorage.setItem('theme',next);});}

// ── Router ──
function route(){const hash=location.hash.slice(1);const container=$('#toolContent');const home=$('#homePage');$$('.nav-item').forEach(el=>el.classList.toggle('active',el.dataset.tool===hash));
if(!hash){home.style.display='';container.querySelectorAll('.tool-page').forEach(e=>e.remove());return;}
const tool=TOOLS.find(t=>t.id===hash);if(!tool){home.style.display='';return;}
home.style.display='none';container.querySelectorAll('.tool-page').forEach(e=>e.remove());
const page=document.createElement('div');page.className='tool-page';page.id='tool-page';container.appendChild(page);
page.appendChild(html`<div class="tool-header"><h2>${tool.name}</h2><p>${tool.desc}</p></div>`);
tool.render(page);
page.appendChild(html`<div class="ad-slot">Ad Space — Monetize here with Google AdSense ($2–$15 CPM)</div>`);}
window.addEventListener('hashchange',route);

// ── Mobile Menu ──
function initMobile(){const sidebar=$('#sidebar'),toggle=$('#menuToggle');let overlay;
toggle.addEventListener('click',()=>{const open=sidebar.classList.toggle('open');
if(open){overlay=document.createElement('div');overlay.className='overlay show';overlay.addEventListener('click',()=>{sidebar.classList.remove('open');overlay.remove();});document.body.appendChild(overlay);}else{if(overlay)overlay.remove();}});}

// ═══════════════════════════════════════════════════════════════
// TOOL IMPLEMENTATIONS
// ═══════════════════════════════════════════════════════════════

function makeTextarea(placeholder){return html`<textarea placeholder="${placeholder||''}" spellcheck="false"></textarea>`;}
function makeOutput(){return html`<div class="output-box empty">Output will appear here</div>`;}
function btn(text,cls){return html`<button class="btn ${cls||''}">${text}</button>`;}

function rJsonFormatter(ct){const ta=makeTextarea('{"hello":"world"}');const out=makeOutput();
ct.appendChild(html`<div class="tool-area"><label>Input</label></div>`);ct.lastChild.appendChild(ta);
const row=html`<div class="btn-row"></div>`;row.appendChild(btn('Format','btn-primary'));row.appendChild(btn('Minify',''));row.appendChild(btn('Validate',''));row.appendChild(btn('Copy','btn-sm'));ct.appendChild(row);
ct.appendChild(html`<div class="tool-area"><label>Output</label></div>`);ct.lastChild.appendChild(out);
row.children[0].addEventListener('click',()=>{try{out.textContent=JSON.stringify(JSON.parse(ta.value),null,2);out.classList.remove('empty');}catch(e){out.textContent='Error: '+e.message;out.classList.remove('empty');}});
row.children[1].addEventListener('click',()=>{try{out.textContent=JSON.stringify(JSON.parse(ta.value));out.classList.remove('empty');}catch(e){out.textContent='Error: '+e.message;out.classList.remove('empty');}});
row.children[2].addEventListener('click',()=>{try{JSON.parse(ta.value);out.textContent='Valid JSON';out.style.color='var(--green)';}catch(e){out.textContent='Invalid: '+e.message;out.style.color='var(--red)';}out.classList.remove('empty');});
row.children[3].addEventListener('click',()=>copyText(out.textContent));}

function rBase64(ct){const ta=makeTextarea('Enter text to encode/decode...');const out=makeOutput();
ct.appendChild(html`<div class="tool-area"><label>Input</label></div>`);ct.lastChild.appendChild(ta);
const row=html`<div class="btn-row"></div>`;row.appendChild(btn('Encode','btn-primary'));row.appendChild(btn('Decode',''));row.appendChild(btn('Copy','btn-sm'));ct.appendChild(row);
ct.appendChild(html`<div class="tool-area"><label>Output</label></div>`);ct.lastChild.appendChild(out);
row.children[0].addEventListener('click',()=>{try{out.textContent=btoa(unescape(encodeURIComponent(ta.value)));out.classList.remove('empty');}catch(e){out.textContent='Error: '+e.message;}});
row.children[1].addEventListener('click',()=>{try{out.textContent=decodeURIComponent(escape(atob(ta.value.trim())));out.classList.remove('empty');}catch(e){out.textContent='Error: '+e.message;}});
row.children[2].addEventListener('click',()=>copyText(out.textContent));}

function rUrlEncoder(ct){const ta=makeTextarea('Enter text to encode/decode...');const out=makeOutput();
ct.appendChild(html`<div class="tool-area"><label>Input</label></div>`);ct.lastChild.appendChild(ta);
const row=html`<div class="btn-row"></div>`;row.appendChild(btn('Encode','btn-primary'));row.appendChild(btn('Decode',''));row.appendChild(btn('Copy','btn-sm'));ct.appendChild(row);
ct.appendChild(html`<div class="tool-area"><label>Output</label></div>`);ct.lastChild.appendChild(out);
row.children[0].addEventListener('click',()=>{out.textContent=encodeURIComponent(ta.value);out.classList.remove('empty');});
row.children[1].addEventListener('click',()=>{try{out.textContent=decodeURIComponent(ta.value);out.classList.remove('empty');}catch(e){out.textContent='Error: '+e.message;}});
row.children[2].addEventListener('click',()=>copyText(out.textContent));}

function rRegexTester(ct){const inpRow=html`<div style="display:flex;gap:8px;align-items:center;margin-bottom:12px;"></div>`;
inpRow.appendChild(html`<input type="text" placeholder="Pattern e.g. \\d+" style="flex:1;" id="rx-pattern">`);
inpRow.appendChild(html`<input type="text" placeholder="Flags e.g. gi" style="width:80px;" id="rx-flags">`);
ct.appendChild(html`<div class="tool-area"><label>Pattern</label></div>`);ct.lastChild.appendChild(inpRow);
const ta=makeTextarea('Test string...');ct.appendChild(html`<div class="tool-area"><label>Test String</label></div>`);ct.lastChild.appendChild(ta);
const out=makeOutput();ct.appendChild(html`<div class="tool-area"><label>Matches</label></div>`);ct.lastChild.appendChild(out);
ta.addEventListener('input',updateRx);$('#rx-pattern').addEventListener('input',updateRx);$('#rx-flags').addEventListener('input',updateRx);
function updateRx(){const p=$('#rx-pattern').value,f=$('#rx-flags').value;if(!p){out.textContent='Enter a pattern';out.className='output-box empty';return;}
try{const re=new RegExp(p,f);const matches=[...ta.value.matchAll(re)];if(matches.length===0){out.textContent='No matches';out.className='output-box empty';}else{out.textContent=matches.map((m,i)=>`Match ${i+1}: "${m[0]}" at index ${m.index}`+(m.length>1?'\n  Groups: '+[...m].slice(1).map((g,j)=>`${j+1}="${g}"`).join(', '):'')).join('\n\n');out.className='output-box';}}catch(e){out.textContent='Error: '+e.message;out.className='output-box';}}}

function rUuidGen(ct){const out=makeOutput();out.classList.remove('empty');out.textContent=crypto.randomUUID();
const row=html`<div class="btn-row"></div>`;row.appendChild(btn('Generate New','btn-primary'));row.appendChild(btn('Copy','btn-sm'));row.appendChild(btn('Bulk (10)','btn-sm'));ct.appendChild(row);
ct.appendChild(html`<div class="tool-area"><label>UUID v4</label></div>`);ct.lastChild.appendChild(out);
row.children[0].addEventListener('click',()=>{out.textContent=crypto.randomUUID();});
row.children[1].addEventListener('click',()=>copyText(out.textContent));
row.children[2].addEventListener('click',()=>{const uuids=Array.from({length:10},()=>crypto.randomUUID());out.textContent=uuids.join('\n');});}

function rJwtDebugger(ct){const ta=makeTextarea('eyJhbGciOiJIUzI1NiIs...');ct.appendChild(html`<div class="tool-area"><label>JWT Token</label></div>`);ct.lastChild.appendChild(ta);
const row=html`<div class="btn-row"></div>`;row.appendChild(btn('Decode','btn-primary'));ct.appendChild(row);
const headerOut=makeOutput(),payloadOut=makeOutput();
ct.appendChild(html`<div class="tool-area"><label>Header</label></div>`);ct.lastChild.appendChild(headerOut);
ct.appendChild(html`<div class="tool-area"><label>Payload</label></div>`);ct.lastChild.appendChild(payloadOut);
row.children[0].addEventListener('click',()=>{try{const parts=ta.value.trim().split('.');if(parts.length!==3){headerOut.textContent='Invalid JWT format';return;}
headerOut.textContent=JSON.stringify(JSON.parse(atob(parts[0])),null,2);headerOut.classList.remove('empty');
payloadOut.textContent=JSON.stringify(JSON.parse(atob(parts[1])),null,2);payloadOut.classList.remove('empty');}catch(e){headerOut.textContent='Error: '+e.message;headerOut.classList.remove('empty');payloadOut.textContent='';}});}

function rMarkdown(ct){const ta=makeTextarea('# Hello\n\nType **Markdown** here...');ta.style.minHeight='180px';
ct.appendChild(html`<div class="tool-area"><label>Markdown Input</label></div>`);ct.lastChild.appendChild(ta);
const tabBar=html`<div class="tab-bar"><button class="tab-btn active" data-tab="preview">Preview</button><button class="tab-btn" data-tab="html">Raw HTML</button></div>`;ct.appendChild(tabBar);
const preview=html`<div class="output-box" style="font-family:var(--font-sans);min-height:200px;"></div>`;ct.appendChild(preview);
const htmlOut=html`<div class="output-box empty" style="display:none;"></div>`;ct.appendChild(htmlOut);
ta.addEventListener('input',()=>{const md=ta.value;const h=md.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
.replace(/^### (.+)$/gm,'<h3>$1</h3>').replace(/^## (.+)$/gm,'<h2>$1</h2>').replace(/^# (.+)$/gm,'<h1>$1</h1>')
.replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/\*(.+?)\*/g,'<em>$1</em>')
.replace(/`([^`]+)`/g,'<code>$1</code>').replace(/```(\w*)\n([\s\S]*?)```/g,'<pre><code>$2</code></pre>')
.replace(/\[(.+?)\]\((.+?)\)/g,'<a href="$2">$1</a>')
.replace(/^- (.+)$/gm,'<li>$1</li>').replace(/(<li>.*<\/li>\n?)+/g,'<ul>$&</ul>')
.replace(/^(\d+)\. (.+)$/gm,'<li>$2</li>');
preview.innerHTML=h||'<em style="color:var(--text-muted)">Preview will appear here</em>';
htmlOut.textContent=h;htmlOut.classList.remove('empty');});
tabBar.querySelectorAll('.tab-btn').forEach(b=>b.addEventListener('click',()=>{tabBar.querySelectorAll('.tab-btn').forEach(x=>x.classList.remove('active'));b.classList.add('active');
const t=b.dataset.tab;preview.style.display=t==='preview'?'':'none';htmlOut.style.display=t==='html'?'':'none';}));
ta.dispatchEvent(new Event('input'));}

function rWordCounter(ct){const ta=makeTextarea('Type or paste your text here...');ct.appendChild(html`<div class="tool-area"><label>Text</label></div>`);ct.lastChild.appendChild(ta);
const stats=html`<div class="stats-row"></div>`;ct.appendChild(stats);
const metrics=['Words','Characters','Characters (no spaces)','Lines','Paragraphs','Sentences'];const ids=['w','c','cn','l','p','s'];
ids.forEach((id,i)=>{const card=html`<div class="stat-card"><div class="stat-value" id="s-${id}">0</div><div class="stat-label">${metrics[i]}</div></div>`;stats.appendChild(card);});
ta.addEventListener('input',()=>{const v=ta.value;$('#s-w').textContent=(v.trim()?v.trim().split(/\s+/).length:0);$('#s-c').textContent=v.length;$('#s-cn').textContent=v.replace(/\s/g,'').length;$('#s-l').textContent=(v?v.split('\n').length:0);$('#s-p').textContent=(v.trim()?v.trim().split(/\n\s*\n/).length:0);$('#s-s').textContent=(v.trim()?v.trim().split(/[.!?]+/).filter(Boolean).length:0);});}

function rCaseConverter(ct){const ta=makeTextarea('Enter text to convert...');ct.appendChild(html`<div class="tool-area"><label>Input</label></div>`);ct.lastChild.appendChild(ta);
const out=makeOutput();ct.appendChild(html`<div class="tool-area"><label>Output</label></div>`);ct.lastChild.appendChild(out);
const row=html`<div class="btn-row"></div>`;
['UPPER','lower','Title Case','Sentence','camelCase','snake_case','kebab-case'].forEach(c=>{const b=btn(c,'btn-sm');b.addEventListener('click',()=>{const v=ta.value;
switch(c){case'UPPER':out.textContent=v.toUpperCase();break;case'lower':out.textContent=v.toLowerCase();break;case'Title Case':out.textContent=v.replace(/\w\S*/g,t=>t.charAt(0).toUpperCase()+t.slice(1).toLowerCase());break;case'Sentence':out.textContent=v.toLowerCase().replace(/(^\w|\.\s+\w)/g,t=>t.toUpperCase());break;case'camelCase':out.textContent=v.toLowerCase().replace(/[^a-z0-9]+(.)/g,(_,c)=>c.toUpperCase());break;case'snake_case':out.textContent=v.toLowerCase().replace(/\s+/g,'_').replace(/[^a-z0-9_]/g,'');break;case'kebab-case':out.textContent=v.toLowerCase().replace(/\s+/g,'-').replace(/[^a-z0-9-]/g,'');break;}
out.classList.remove('empty');});row.appendChild(b);});
ct.appendChild(row);}

function rTextDiff(ct){const left=makeTextarea('Original text...');left.style.minHeight='150px';const right=makeTextarea('Modified text...');right.style.minHeight='150px';
ct.appendChild(html`<div class="tool-area"><label>Original</label></div>`);ct.lastChild.appendChild(left);
ct.appendChild(html`<div class="tool-area"><label>Modified</label></div>`);ct.lastChild.appendChild(right);
const row=html`<div class="btn-row"></div>`;row.appendChild(btn('Compare','btn-primary'));ct.appendChild(row);
const out=makeOutput();ct.appendChild(html`<div class="tool-area"><label>Diff</label></div>`);ct.lastChild.appendChild(out);
row.children[0].addEventListener('click',()=>{const a=left.value.split('\n'),b=right.value.split('\n');
const result=simpleDiff(a,b);out.innerHTML=result.map(l=>`<div class="${l.cls}">${l.prefix} ${escHtml(l.text)}</div>`).join('');out.classList.remove('empty');});}
function simpleDiff(a,b){const res=[];let i=0,j=0;const m=a.length,n=b.length;const dp=Array(m+1).fill().map(()=>Array(n+1).fill(0));
for(i=1;i<=m;i++)for(j=1;j<=n;j++)dp[i][j]=a[i-1]===b[j-1]?dp[i-1][j-1]+1:Math.max(dp[i-1][j],dp[i][j-1]);
i=m;j=n;const r=[];while(i>0||j>0){if(i>0&&j>0&&a[i-1]===b[j-1]){r.unshift({text:a[i-1],cls:'',prefix:' '});i--;j--;}else if(j>0&&(i===0||dp[i][j-1]>=dp[i-1][j])){r.unshift({text:b[j-1],cls:'diff-added',prefix:'+'});j--;}else{r.unshift({text:a[i-1],cls:'diff-removed',prefix:'-'});i--;}}return r;}
function escHtml(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}

function rImageCompressor(ct){const drop=html`<div class="drop-zone"><p>Click or drag an image here</p><p style="font-size:0.75rem;color:var(--text-muted)">PNG, JPG, WebP supported</p><input type="file" accept="image/*"></div>`;ct.appendChild(drop);
const preview=html`<div style="display:none;margin-top:16px;"></div>`;ct.appendChild(preview);
const controls=html`<div style="display:none;margin-top:12px;"></div>`;ct.appendChild(controls);
let imgData=null;
function handleFile(file){if(!file||!file.type.startsWith('image/'))return;const reader=new FileReader();reader.onload=function(e){imgData=e.target.result;showPreview(file);};reader.readAsDataURL(file);}
drop.addEventListener('click',()=>drop.querySelector('input').click());drop.addEventListener('dragover',e=>{e.preventDefault();drop.classList.add('drag-over');});drop.addEventListener('dragleave',()=>drop.classList.remove('drag-over'));drop.addEventListener('drop',e=>{e.preventDefault();drop.classList.remove('drag-over');handleFile(e.dataTransfer.files[0]);});drop.querySelector('input').addEventListener('change',e=>handleFile(e.target.files[0]));
function showPreview(file){drop.style.display='none';const size=(file.size/1024).toFixed(1);
preview.style.display='';preview.innerHTML=`<p style="margin-bottom:8px;">${file.name} (${size} KB)</p><img src="${imgData}" style="max-width:300px;max-height:200px;border-radius:6px;">`;
controls.style.display='';controls.innerHTML='';const qLabel=html`<label style="display:flex;align-items:center;gap:8px;margin-bottom:8px;"><span>Quality: <b id="qval">80</b>%</span><input type="range" id="qrange" min="10" max="100" value="80"></label>`;controls.appendChild(qLabel);
const fmtRow=html`<div class="btn-row"></div>`;controls.appendChild(fmtRow);
['image/jpeg','image/webp','image/png'].forEach(fmt=>{const b=btn(fmt.split('/')[1].toUpperCase(),'btn-sm');b.addEventListener('click',()=>compress(fmt));fmtRow.appendChild(b);});
$('#qrange').addEventListener('input',()=>{$('#qval').textContent=$('#qrange').value;});}
function compress(format){const q=parseInt($('#qrange').value)/100;const img=new Image();img.onload=()=>{const c=document.createElement('canvas');c.width=img.width;c.height=img.height;const ctx=c.getContext('2d');ctx.drawImage(img,0,0);c.toBlob(blob=>{const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='compressed.'+format.split('/')[1];a.click();toast('Downloaded! ('+(blob.size/1024).toFixed(1)+' KB)');},format,q);};img.src=imgData;}}

function rImageBase64(ct){const drop=html`<div class="drop-zone"><p>Click or drag an image here</p><input type="file" accept="image/*"></div>`;ct.appendChild(drop);
const out=makeOutput();ct.appendChild(html`<div class="tool-area"><label>Base64 Output</label></div>`);ct.lastChild.appendChild(out);
const row=html`<div class="btn-row"></div>`;row.appendChild(btn('Copy','btn-sm'));row.appendChild(btn('Download HTML','btn-sm'));ct.appendChild(row);
let b64='';
function handleFile(file){if(!file||!file.type.startsWith('image/'))return;const reader=new FileReader();reader.onload=function(e){b64=e.target.result;out.textContent=b64;out.classList.remove('empty');const preview=drop.querySelector('img')||document.createElement('img');preview.src=b64;preview.style.cssText='max-width:200px;max-height:150px;border-radius:6px;margin-top:8px;';if(!drop.contains(preview)){drop.querySelector('p').style.display='none';drop.appendChild(preview);}};reader.readAsDataURL(file);}
drop.addEventListener('click',()=>drop.querySelector('input').click());drop.addEventListener('dragover',e=>{e.preventDefault();drop.classList.add('drag-over');});drop.addEventListener('dragleave',()=>drop.classList.remove('drag-over'));drop.addEventListener('drop',e=>{e.preventDefault();drop.classList.remove('drag-over');handleFile(e.dataTransfer.files[0]);});drop.querySelector('input').addEventListener('change',e=>handleFile(e.target.files[0]));
row.children[0].addEventListener('click',()=>copyText(b64));row.children[1].addEventListener('click',()=>{const blob=new Blob([`<img src="${b64}" alt="">`],{type:'text/html'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='image.html';a.click();toast('Downloaded!');});}

function rColorConverter(ct){const inpRow=html`<div style="display:flex;gap:12px;align-items:center;margin-bottom:16px;"></div>`;
const inp=html`<input type="text" placeholder="#3b82f6" value="#3b82f6" style="flex:1;">`;inpRow.appendChild(inp);
const preview=html`<div class="color-preview" style="background:#3b82f6;"></div>`;inpRow.appendChild(preview);
ct.appendChild(html`<div class="tool-area"><label>Color (HEX, RGB, HSL)</label></div>`);ct.lastChild.appendChild(inpRow);
const outHex=makeOutput();outHex.textContent='#3b82f6';outHex.classList.remove('empty');
const outRgb=makeOutput();outRgb.textContent='rgb(59, 130, 246)';outRgb.classList.remove('empty');
const outHsl=makeOutput();outHsl.textContent='hsl(217, 91%, 60%)';outHsl.classList.remove('empty');
ct.appendChild(html`<div class="tool-area"><label>HEX</label></div>`);ct.lastChild.appendChild(outHex);
ct.appendChild(html`<div class="tool-area"><label>RGB</label></div>`);ct.lastChild.appendChild(outRgb);
ct.appendChild(html`<div class="tool-area"><label>HSL</label></div>`);ct.lastChild.appendChild(outHsl);
inp.addEventListener('input',()=>{const v=inp.value.trim();let r,g,b;
if(v.startsWith('#')){const h=v.replace('#','');if(h.length===3){r=parseInt(h[0]+h[0],16);g=parseInt(h[1]+h[1],16);b=parseInt(h[2]+h[2],16);}else{r=parseInt(h.slice(0,2),16);g=parseInt(h.slice(2,4),16);b=parseInt(h.slice(4,6),16);}}else if(v.startsWith('rgb')){const m=v.match(/[\d.]+/g);if(m&&m.length>=3){r=+m[0];g=+m[1];b=+m[2];}}else if(v.startsWith('hsl')){const m=v.match(/[\d.]+/g);if(m&&m.length>=3){const hh=+m[0],ss=+m[1]/100,ll=+m[2]/100;const c=(1-Math.abs(2*ll-1))*ss;const x=c*(1-Math.abs((hh/60)%2-1));const mm=ll-c/2;let rr,gg,bb;if(hh<60){rr=c;gg=x;bb=0;}else if(hh<120){rr=x;gg=c;bb=0;}else if(hh<180){rr=0;gg=c;bb=x;}else if(hh<240){rr=0;gg=x;bb=c;}else if(hh<300){rr=x;gg=0;bb=c;}else{rr=c;gg=0;bb=x;}r=Math.round((rr+mm)*255);g=Math.round((gg+mm)*255);b=Math.round((bb+mm)*255);}}
if(!isNaN(r)){preview.style.background=`rgb(${r},${g},${b})`;outHex.textContent=`#${[r,g,b].map(c=>c.toString(16).padStart(2,'0')).join('')}`;outRgb.textContent=`rgb(${r}, ${g}, ${b})`;const rr=r/255,gg=g/255,bb=b/255;const max=Math.max(rr,gg,bb),min=Math.min(rr,gg,bb);let hh=0;const ll=(max+min)/2;const s=max===min?0:ll>0.5?(max-min)/(2-max-min):(max-min)/(max+min);if(max!==min){if(max===rr)hh=((gg-bb)/(max-min)+(gg<bb?6:0))*60;else if(max===gg)hh=((bb-rr)/(max-min)+2)*60;else hh=((rr-gg)/(max-min)+4)*60;}outHsl.textContent=`hsl(${Math.round(hh)}, ${Math.round(s*100)}%, ${Math.round(ll*100)}%)`;}});}

function rQrGenerator(ct){const inpRow=html`<div style="display:flex;gap:8px;margin-bottom:16px;"></div>`;
const inp=html`<input type="text" placeholder="https://example.com" style="flex:1;">`;inpRow.appendChild(inp);inpRow.appendChild(btn('Generate','btn-primary'));
ct.appendChild(html`<div class="tool-area"><label>Text or URL</label></div>`);ct.lastChild.appendChild(inpRow);
const qrCont=html`<div class="qr-container"></div>`;ct.appendChild(qrCont);
inpRow.children[1].addEventListener('click',()=>{const v=inp.value.trim();if(!v){toast('Enter some text');return;}qrCont.innerHTML=`<img src="https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(v)}" alt="QR Code" style="max-width:250px;"><div class="btn-row" style="margin-top:12px;justify-content:center;">${btn('Download PNG','btn-sm').outerHTML}</div>`;qrCont.querySelector('.btn').addEventListener('click',async()=>{const r=await fetch(`https://api.qrserver.com/v1/create-qr-code/?size=500x500&data=${encodeURIComponent(v)}`);const blob=await r.blob();const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='qrcode.png';a.click();toast('Downloaded!');});});}

function rPasswordGen(ct){const lenLabel=html`<label style="display:flex;align-items:center;gap:8px;margin-bottom:16px;"><span>Length: <b id="plen-val">16</b></span><input type="range" id="plen" min="6" max="64" value="16" style="max-width:300px;"></label>`;ct.appendChild(lenLabel);
const opts=['Uppercase (A-Z)','Lowercase (a-z)','Numbers (0-9)','Symbols (!@#$...)'];const ids=['up','lo','nu','sy'];const checks=html`<div style="display:flex;flex-direction:column;gap:6px;margin-bottom:16px;"></div>`;ids.forEach((id,i)=>{const label=html`<label style="display:flex;align-items:center;gap:8px;cursor:pointer;"><input type="checkbox" id="chk-${id}" ${i<3?'checked':''}>${opts[i]}</label>`;checks.appendChild(label);});ct.appendChild(checks);
const out=makeOutput();out.classList.remove('empty');out.style.fontSize='1.2rem';out.style.textAlign='center';out.style.padding='24px';
ct.appendChild(html`<div class="tool-area"><label>Generated Password</label></div>`);ct.lastChild.appendChild(out);
const row=html`<div class="btn-row"></div>`;row.appendChild(btn('Generate','btn-primary'));row.appendChild(btn('Copy','btn-sm'));ct.appendChild(row);
function gen(){const len=parseInt($('#plen').value);$('#plen-val').textContent=len;const pools=[],up='ABCDEFGHIJKLMNOPQRSTUVWXYZ',lo='abcdefghijklmnopqrstuvwxyz',nu='0123456789',sy='!@#$%^&*()_+-=[]{}|;:,.<>?';if($('#chk-up').checked)pools.push(up);if($('#chk-lo').checked)pools.push(lo);if($('#chk-nu').checked)pools.push(nu);if($('#chk-sy').checked)pools.push(sy);if(!pools.length){out.textContent='Select at least one option';return;}const all=pools.join('');const arr=new Uint32Array(len);crypto.getRandomValues(arr);out.textContent=Array.from(arr,a=>all[a%all.length]).join('');}
$('#plen').addEventListener('input',()=>{$('#plen-val').textContent=$('#plen').value;});row.children[0].addEventListener('click',gen);row.children[1].addEventListener('click',()=>copyText(out.textContent));gen();}

function rUnitConverter(ct){const units={Length:{m:1,km:1000,cm:0.01,mm:0.001,mi:1609.344,yd:0.9144,ft:0.3048,in:0.0254},Weight:{kg:1,g:0.001,mg:1e-6,lb:0.453592,oz:0.0283495},Temperature:'temp',Area:{m2:1,km2:1e6,ha:10000,acre:4046.86,ft2:0.092903},Volume:{L:1,mL:0.001,m3:1000,gal:3.78541,qt:0.946353,pt:0.473176,floz:0.0295735,ft3:28.3168},Speed:{'m/s':1,'km/h':0.277778,mph:0.44704,knot:0.514444},Time:{s:1,min:60,h:3600,day:86400,week:604800,mo:2.628e6,yr:3.154e7}};
const catSel=html`<select>${Object.keys(units).map(c=>`<option>${c}</option>`).join('')}</select>`;catSel.style.marginBottom='12px';
ct.appendChild(html`<div class="tool-area"><label>Category</label></div>`);ct.lastChild.appendChild(catSel);
const convRow=html`<div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap;"></div>`;const inpVal=html`<input type="number" value="1" style="width:120px;">`;const fromSel=html`<select></select>`;const toSel=html`<select></select>`;convRow.appendChild(inpVal);convRow.appendChild(fromSel);convRow.appendChild(html`<span style="color:var(--text-muted);">=</span>`);convRow.appendChild(html`<input type="text" readonly style="width:150px;background:var(--bg-tertiary);" id="conv-result">`);convRow.appendChild(toSel);
ct.appendChild(html`<div class="tool-area"><label>Convert</label></div>`);ct.lastChild.appendChild(convRow);
function populateSelects(){const cat=catSel.value;const u=units[cat];fromSel.innerHTML='';toSel.innerHTML='';
if(u==='temp'){['Celsius','Fahrenheit','Kelvin'].forEach(t=>{fromSel.appendChild(html`<option>${t}</option>`);toSel.appendChild(html`<option>${t}</option>`);});toSel.selectedIndex=1;}else{Object.keys(u).forEach(k=>{fromSel.appendChild(html`<option>${k}</option>`);toSel.appendChild(html`<option>${k}</option>`);});toSel.selectedIndex=1;}}
function convert(){const cat=catSel.value;const u=units[cat];const val=parseFloat(inpVal.value)||0;
if(u==='temp'){let c;const f=fromSel.value;if(f==='Celsius')c=val;else if(f==='Fahrenheit')c=(val-32)*5/9;else c=val-273.15;const t=toSel.value;let r;if(t==='Celsius')r=c;else if(t==='Fahrenheit')r=c*9/5+32;else r=c+273.15;$('#conv-result').value=r.toFixed(4);}else{const baseVal=val*u[fromSel.value];const result=baseVal/u[toSel.value];$('#conv-result').value=parseFloat(result.toPrecision(10));}}
catSel.addEventListener('change',()=>{populateSelects();convert();});inpVal.addEventListener('input',convert);fromSel.addEventListener('change',convert);toSel.addEventListener('change',convert);populateSelects();convert();}

function rPercentageCalc(ct){const modes=['What is X% of Y?','X is what % of Y?','X is Y% of what?','% Change from X to Y'];const modeSel=html`<select style="margin-bottom:16px;">${modes.map((m,i)=>`<option value="${i}">${m}</option>`).join('')}</select>`;
ct.appendChild(html`<div class="tool-area"><label>Calculation</label></div>`);ct.lastChild.appendChild(modeSel);
const inpRow=html`<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:16px;"></div>`;const xInp=html`<input type="number" id="pc-x" value="10" style="width:120px;">`;const yInp=html`<input type="number" id="pc-y" value="200" style="width:120px;">`;inpRow.appendChild(xInp);inpRow.appendChild(html`<span id="pc-label" style="font-size:0.85rem;color:var(--text-secondary);">% of</span>`);inpRow.appendChild(yInp);inpRow.appendChild(btn('Calculate','btn-primary'));
ct.appendChild(inpRow);
const result=html`<div class="output-box" style="font-size:1.2rem;text-align:center;padding:24px;"></div>`;result.classList.remove('empty');result.textContent='= 20';ct.appendChild(result);
function calc(){const mode=parseInt(modeSel.value);const x=parseFloat($('#pc-x').value)||0;const y=parseFloat($('#pc-y').value)||0;let r;
const labels=['% of','is what % of','is','% Change from','to'];const l=labels[mode];$('#pc-label').textContent=l;
if(mode===3){$('#pc-label').textContent='to';$('#pc-x').parentElement.insertBefore(html`<span>from </span>`,$('#pc-x'));}
switch(mode){case 0:r=(x/100)*y;break;case 1:r=y!==0?(x/y)*100:0;break;case 2:r=x!==0?(y/x)*100:0;break;case 3:r=y!==0?((y-x)/Math.abs(x))*100:0;break;}
result.textContent=`= ${parseFloat(r.toPrecision(10))}${mode===1||mode===3?'%':''}`;}
modeSel.addEventListener('change',calc);$('#pc-x').addEventListener('input',calc);$('#pc-y').addEventListener('input',calc);inpRow.querySelector('.btn').addEventListener('click',calc);calc();}

function rLoanCalc(ct){const fields=[{id:'la',label:'Loan Amount',val:300000},{id:'lr',label:'Annual Interest Rate (%)',val:4.5},{id:'lt',label:'Loan Term (years)',val:30}];
fields.forEach(f=>{const row=html`<div class="tool-area"><label>${f.label}</label><input type="number" id="li-${f.id}" value="${f.val}" step="any" style="width:200px;"></div>`;ct.appendChild(row);});
const row=html`<div class="btn-row"></div>`;row.appendChild(btn('Calculate','btn-primary'));ct.appendChild(row);
const stats=html`<div class="stats-row"></div>`;ct.appendChild(stats);
const results=[{id:'mp',label:'Monthly Payment'},{id:'tp',label:'Total Payment'},{id:'ti',label:'Total Interest'}];
results.forEach(r=>{const card=html`<div class="stat-card"><div class="stat-value" id="lr-${r.id}">-</div><div class="stat-label">${r.label}</div></div>`;stats.appendChild(card);});
function calc(){const a=parseFloat($('#li-la').value)||0;const rate=(parseFloat($('#li-lr').value)||0)/100/12;const n=(parseFloat($('#li-lt').value)||0)*12;if(rate===0){const mp=a/n;$('#lr-mp').textContent='¥'+mp.toFixed(2);$('#lr-tp').textContent='¥'+a.toFixed(2);$('#lr-ti').textContent='¥0.00';return;}
const mp=a*(rate*Math.pow(1+rate,n))/(Math.pow(1+rate,n)-1);const tp=mp*n;$('#lr-mp').textContent='¥'+mp.toFixed(2);$('#lr-tp').textContent='¥'+tp.toFixed(2);$('#lr-ti').textContent='¥'+(tp-a).toFixed(2);}
row.children[0].addEventListener('click',calc);calc();}

// ═══════════════════════════════════════════════════════════════
// INIT
// ═══════════════════════════════════════════════════════════════
function init(){buildNav();buildGrid();initSearch();initTheme();initMobile();route();}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
