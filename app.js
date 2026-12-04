const D=window.STUDY_DATA;
let currentCase=D.visibleCases[0],device='c',selection=null;
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const data=(contextDevice=device)=>D.cases[currentCase].devices[contextDevice];
const selectedOptions={};
const originalTopology=document.querySelector('.topology').innerHTML;
let flowPaused=false;
let q2PathIndex=0;
const q2=()=>currentCase==='q2' ? window.Q2_PATH_DATA : currentCase==='q4' ? window.Q4_PATH_DATA : null;
const pathData=()=>currentCase==='q4'?window.Q4_PATH_DATA:window.Q2_PATH_DATA;
const q2Path=()=>pathData().paths[q2PathIndex];
const q2Contract=(kind,key,dev=device)=>q2Path().devices[dev]?.[kind==='field'?'fields':'lines']?.[key];
const keySubspec=(kind,key)=>q2Path().key_subspecs?.[kind==='field'?'fields':'lines']?.[key];
const forwardingOpen=new Set();
const isHidden=(kind,key,contextDevice=device)=>(data(contextDevice).hidden?.[kind==='field'?'fields':'lines']||[]).includes(key);
function label(key){const suffix=key.split('__').slice(2).join('__');return D.labels[suffix]||D.labels[key.split('__').at(-1)]||suffix;}
function formula(kind,key,view='published',contextDevice=device){
 const group=kind==='field'?'fields':'lines';
 return data(contextDevice).formulas[group][view][key]??'';
}
function rawFormula(kind,key){return formula(kind,key,'raw');}
function translation(kind,key,contextDevice=device){const text=data(contextDevice).translations[kind==='field'?'fields':'lines'][key]||'';return text.trim()?text:'';}
function isEmptySubspec(kind,key,contextDevice=device){
 if(q2()){const item=$('showKeySubspecs').checked?keySubspec(kind,key):q2Contract(kind,key,contextDevice);return item?.unrestricted===true || item?.availability==='unrestricted';}
 const displayed=(translation(kind,key,contextDevice)||formula(kind,key,'published',contextDevice)).trim().toLowerCase();
 return displayed==='empty'||displayed==='true';
}
function annotatedLine(row,contextDevice=device){
 if(!$('showSubspecs').checked&&!(q2()&&$('showKeySubspecs').checked))return esc(row.annotated.replace(/\[([^\]]+)\]\(([^)]+)\)/g,'$1'));
 let html='',pos=0;
 for(const m of row.annotated.matchAll(/\[([^\]]+)\]\(([^)]+)\)/g)){
  html+=esc(row.annotated.slice(pos,m.index));
  const kind=m[2] in data(contextDevice).fields?'field':'line';
  if(isHidden(kind,m[2],contextDevice)||(q2()&&$('showKeySubspecs').checked&&!keySubspec(kind,m[2]))){html+=esc(m[1]);pos=m.index+m[0].length;continue;}
  html+=`<button class="config-field ${kind==='line'?'line-level':''} ${isEmptySubspec(kind,m[2],contextDevice)?'empty-subspec':'nonempty-subspec'} ${selection?.key===m[2]?'active':''}" data-key="${esc(m[2])}" data-kind="${kind}" data-device-context="${contextDevice}" aria-label="${kind==='line'?'Line-level':label(m[2])} subspecification: ${esc(m[1])}">${esc(m[1])}</button>`;
  pos=m.index+m[0].length;
 }
 return html+esc(row.annotated.slice(pos));
}
function render(){
 pinnedTooltip=null;hideTooltip(true);$('tooltip').classList.remove('pinned');const traffic=D.cases[currentCase].variant==='traffic';
 if(!D.cases[currentCase].devices[device])device=D.cases[currentCase].defaultDevice||(traffic?'s':'c');
 const q1=D.cases[currentCase].variant==='q1';
 $('keySubspecsLabel').hidden=!q2();
 document.body.classList.toggle('traffic-question',traffic);
 document.body.classList.toggle('prefix-question',q1);
 document.querySelector('.topology').innerHTML=originalTopology;
 $('questionNav').innerHTML=D.visibleCases.map(id=>{const q=D.cases[id];return `<button data-case="${id}" class="${id===currentCase?'active':''}" aria-pressed="${id===currentCase}">Question ${q.number} <b>${esc(q.title)}</b></button>`}).join('');
 $('title').textContent=q1?'Does D continue to select the route from site X?':'Is 5.5.5.5/32 at C always reachable from X?';
 $('spec').textContent=q1?'A and B set site preference based on route origin. Routes learned from X are preferred, while routes learned from S serve as a backup. The business requirement is that D continues to select the route from site X under k ≤ 2 physical link failures.':'After any set of at most two physical link failures, traffic from X to 5.5.5.5/32 must still reach C. Delivery to I does not satisfy this specification.';
 document.querySelectorAll('[data-case]').forEach(b=>b.classList.toggle('active',b.dataset.case===currentCase));
 $('devices').innerHTML=(D.cases[currentCase].deviceOrder||(traffic?['x','s','a','b','d']:['c','i','a','b','t','x'])).map(d=>`<button data-device="${d}" class="${device===d?'active':''}" aria-pressed="${device===d}">${d.toUpperCase()}</button>`).join('');
 const positions=q1?{x:[110,170],s:[110,420],a:[390,170],b:[390,420],d:[690,170]}:{c:[60,110],i:[60,185],a:[220,40],b:[220,110],t:[220,185],x:[380,110]};
 if(q1){
  const svg=document.querySelector('.topology svg');
  svg.setAttribute('viewBox','0 0 800 510');
  svg.setAttribute('aria-label','Seven bidirectional physical links: D–X, D–A, A–X, D–B, B–X, B–S, A–S. X advertises 5.5.5.5/32; D is the destination.');
  svg.querySelector('path').setAttribute('d','M110 170 Q400 -80 690 170 M110 170 L390 170 L690 170 M110 170 L390 420 L690 170 M110 420 L390 420 M110 420 L390 170');
  const labels=svg.querySelectorAll('.topology-labels text');
  labels[0].textContent='Prefix advertised by X';
  labels[1].textContent='Destination';
  labels[0].setAttribute('x','110');labels[0].setAttribute('y','495');
  labels[1].setAttribute('x','690');labels[1].setAttribute('y','495');
 }
 $('nodes').innerHTML=Object.entries(positions).map(([d,[x,y]])=>`<g class="node ${(q1?['x','s']:['c','i']).includes(d)?'origin':''} ${d===device?'selected':''}" data-device="${d}" tabindex="0" role="button" aria-label="View device ${d.toUpperCase()}"><circle cx="${x}" cy="${y}" r="${q1?35:19}"/><text x="${x}" y="${y}">${d.toUpperCase()}</text></g>`).join('');
 const filtered=D.cases[currentCase].configs[device].filter(r=>traffic||!$('keyOnly').checked||r.key||r.text.startsWith('hostname')||r.text.startsWith('route-map')||r.text==='!');
 $('configuration').innerHTML=filtered.map(r=>`<div class="row ${selection&&(r.key===selection.key||r.fields.includes(selection.key))?'chosen':''}"><span class="num">${r.number}</span><code>${annotatedLine(r)}</code></div>`).join('');
 $('counts').textContent=q2()&&$('showKeySubspecs').checked?`${Object.keys(q2Path().key_subspecs.fields).filter(k=>k.startsWith('Config_'+device+'_')&&!isHidden('field',k)).length} fields · ${Object.keys(q2Path().key_subspecs.lines).filter(k=>k.startsWith('Config_'+device+'_')&&!isHidden('line',k)).length} lines`:`${Object.keys(data().fields).filter(k=>!isHidden('field',k)).length} fields · ${Object.keys(data().lines).filter(k=>!isHidden('line',k)).length} lines`;
 if(currentCase==='q4' && q2()) { const rows=D.cases.q4.configs[device]; const fields=rows.flatMap(r=>r.fields).filter(k=>!$('showKeySubspecs').checked||keySubspec('field',k)); const lines=rows.filter(r=>r.key&&(!$('showKeySubspecs').checked||keySubspec('line',r.key))); $('counts').textContent=`${fields.length} fields · ${lines.length} lines`; }
 $('sourcePath').textContent=D.cases[currentCase].path+(traffic?'/'+device+'.cfg':'/'+device+'/');
 document.querySelector('.source').hidden=traffic;
 document.querySelector('.options-panel').hidden=traffic&&!D.cases[currentCase].forwarding;
 document.querySelector('.options-panel').setAttribute('aria-label',traffic?'Forwarding combinations':'Options');
 document.querySelector('.options-panel>h2').textContent=traffic?'Forwarding combinations':'Options';
 $('rawFields').textContent=data().displayRawFields||'No original raw field-level report was provided for this device.';
 $('rawLines').textContent=data().displayRawLines||'No original raw line-level report was provided for this device.';
 $('publishedFields').textContent=data().displayPublishedFields||'No exported field-level subspecifications for this device.';
 $('publishedLines').textContent=data().displayPublishedLines||'No exported line-level subspecifications for this device.';
 $('q2RouteTables').hidden=!q2();
 if(q2())renderQ2Routes();
 if(traffic)renderTraffic();
 else if(q1)document.querySelector('.tags').innerHTML='<span>Preferred site: X</span><span>Backup site: S</span><span>Destination: D</span><span>k ≤ 2 link failures</span>';
 else document.querySelector('.tags').innerHTML=`<span>Ingress: X</span><span>Destination: 5.5.5.5/32</span><span>At most 2 physical link failures</span>`;
 renderOptions();
 updateConfigurationHeight();
}
function updateConfigurationHeight(){
 const panel=$('configuration').parentElement;
 const previous=$('configuration').previousElementSibling;
 if(panel&&previous)panel.style.setProperty('--config-content-top',(previous.getBoundingClientRect().bottom-panel.getBoundingClientRect().top)+'px');
}
if(typeof ResizeObserver!=='undefined'){
 const panel=$('configuration').parentElement;
 if(panel){const observer=new ResizeObserver(updateConfigurationHeight);observer.observe(panel);}
}
window.addEventListener('resize',updateConfigurationHeight);
function renderOptions(){
 if(q2()){
  if(currentCase==='q4' && D.cases.q4.forwarding){renderForwarding();const existing=$('options').innerHTML;renderQ2Paths();$('options').insertAdjacentHTML('beforeend',`<details class="forwarding-section"><summary>F1 + F2 forwarding combinations</summary>${existing}</details>`);}
  else renderQ2Paths();
  return;
 }
 const exercise=D.cases[currentCase].exercise;
 $('taskInstructions').hidden=!exercise;
 $('exercisePrompt').textContent=exercise?.prompt||'';
 $('exerciseNote').textContent=exercise?.note||'';
 if(D.cases[currentCase].forwarding){renderForwarding();return;}
 if(!exercise){$('options').innerHTML='';return;}
 const answers=selectedOptions[currentCase]||new Set();
 $('options').innerHTML=`<div class="option-list">${exercise.options.map(o=>`<article class="study-option"><label class="option-heading"><input type="checkbox" data-answer="${o.id}" ${answers.has(o.id)?'checked':''}><span><strong>Option ${o.number}</strong></span></label><div class="option-diff-content"><button type="button" class="config-reference" data-reference="${o.device}" data-reference-line="${o.line}">@@ ${o.device.toUpperCase()} Configuration ${o.line} @@</button>${o.diff.map(d=>`<div class="diff-${d.type}"><span class="diff-sign">${d.type==='removed'?'−':d.type==='added'?'+':' '}</span><code>${annotatedLine({annotated:d.annotated},o.device)}</code></div>`).join('')}</div></article>`).join('')}</div>`;
}
let pinnedTooltip=null;
function hideTooltip(force=false){if(pinnedTooltip&&force!==true)return;const t=$('tooltip');if(t)t.hidden=true;}
function showTooltip(target){
 if(!$('showSubspecs').checked&&!(q2()&&$('showKeySubspecs').checked)){hideTooltip();return;}
 const contextDevice=target.dataset.deviceContext||device;
 const kind=target.dataset.kind,key=target.dataset.key,trans=translation(kind,key,contextDevice),t=$('tooltip');
 if(isHidden(kind,key,contextDevice)){hideTooltip();return;}
 if(q2()){t.innerHTML=q2Tooltip(kind,key,contextDevice);t.style.width='';t.hidden=false;const r=target.getBoundingClientRect(),size=t.getBoundingClientRect();t.style.left=Math.max(12,Math.min(r.left,window.innerWidth-size.width-12))+'px';t.style.top=Math.max(12,Math.min(r.top>=size.height+16?r.top-size.height-10:r.bottom+10,window.innerHeight-size.height-12))+'px';return;}
 t.innerHTML=`${trans?`<p class="manual-text">${esc(trans)}</p>`:`<pre>${esc(formula(kind,key,'published',contextDevice))}</pre>`}`;
 t.style.width='';t.hidden=false;
 const r=target.getBoundingClientRect(),size=t.getBoundingClientRect();
 t.style.left=Math.max(12,Math.min(r.left,window.innerWidth-size.width-12))+'px';
 const top=r.top>=size.height+16?r.top-size.height-10:r.bottom+10;
 t.style.top=Math.max(12,Math.min(top,window.innerHeight-size.height-12))+'px';
}
document.addEventListener('click',e=>{
 const path=e.target.closest('[data-q2-path]');if(path){q2PathIndex=Number(path.dataset.q2Path);selection=null;render();return;}
 const pause=e.target.closest('[data-flow-pause]');if(pause){flowPaused=!flowPaused;render();return;}
 const c=e.target.closest('[data-case]');if(c){currentCase=c.dataset.case;q2PathIndex=0;if(!q2()&&$('showKeySubspecs').checked){$('showKeySubspecs').checked=false;$('showSubspecs').checked=true;}render();return;}
 const d=e.target.closest('[data-device]');if(d){device=d.dataset.device;selection=null;render();return;}
 const ref=e.target.closest('[data-reference]');if(ref){pinnedTooltip=null;hideTooltip(true);$('tooltip').classList.remove('pinned');device=ref.dataset.reference;const row=D.cases[currentCase].configs[device].find(r=>r.number===Number(ref.dataset.referenceLine));selection=row?.key?{key:row.key,kind:'line'}:null;render();$('configuration').scrollTop=Math.max(0,(row.number-3)*26);return;}
 const k=e.target.closest('.config-field');if(k){
  const identity=[currentCase,k.dataset.deviceContext||device,k.dataset.kind,k.dataset.key].join('|');
  if(pinnedTooltip===identity)return;
  pinnedTooltip=null;showTooltip(k);pinnedTooltip=identity;$('tooltip').classList.add('pinned');
  selection={key:k.dataset.key,kind:k.dataset.kind};
  document.querySelectorAll('.config-field.active').forEach(item=>item.classList.remove('active'));
  k.classList.add('active');
  return;
 }
 if(pinnedTooltip&&e.target.closest('.config-panel, .options-panel')&&!e.target.closest('button, input, label, a, summary')){
  pinnedTooltip=null;
  $('tooltip').classList.remove('pinned');
  hideTooltip(true);
 }
});
document.addEventListener('mouseover',e=>{const f=e.target.closest('.config-field');if(f&&!pinnedTooltip&&!f.contains(e.relatedTarget))showTooltip(f)});
document.addEventListener('mouseout',e=>{if(e.target.closest('.config-field'))hideTooltip()});
document.addEventListener('focusin',e=>{if(!pinnedTooltip&&e.target.matches('.config-field'))showTooltip(e.target)});
document.addEventListener('focusout',hideTooltip);
document.addEventListener('keydown',e=>{if(e.key==='Escape'){pinnedTooltip=null;$('tooltip').classList.remove('pinned');hideTooltip(true);return;}if((e.key==='Enter'||e.key===' ')&&e.target.matches('.node')){e.preventDefault();e.target.dispatchEvent(new MouseEvent('click',{bubbles:true}));}});
window.addEventListener('scroll',hideTooltip,true);window.addEventListener('resize',hideTooltip);
$('toggleQuestions').addEventListener('click',()=>{
 const collapsed=$('studyLayout').classList.toggle('sidebar-collapsed');
 $('questionNav').hidden=collapsed;
 $('toggleQuestions').setAttribute('aria-expanded',String(!collapsed));
 $('toggleQuestions').setAttribute('aria-label',collapsed?'Show questions':'Hide questions');
 $('toggleQuestions').title=collapsed?'Show questions':'Hide questions';
 hideTooltip();
});
$('keyOnly').addEventListener('change',render);$('showSubspecs').addEventListener('change',()=>{if($('showSubspecs').checked)$('showKeySubspecs').checked=false;selection=null;render()});$('showKeySubspecs').addEventListener('change',()=>{if($('showKeySubspecs').checked)$('showSubspecs').checked=false;selection=null;render()});render();

document.addEventListener('change',e=>{const id=e.target.dataset.answer;if(!id)return;const answers=selectedOptions[currentCase]??=new Set();e.target.checked?answers.add(id):answers.delete(id);});


// Switch layouts explicitly using the Overview control.
const overview=document.querySelector('.overview');
const workspace=document.querySelector('.workspace');
const questionSidebar=document.querySelector('.question-sidebar');
const overviewHome=document.createComment('overview home');
overview.before(overviewHome);
let readingMode=false;
const readingDesktop=()=>window.innerWidth>1100;
function enterReadingMode(){
 if(readingMode||!readingDesktop())return;
 readingMode=true;
 questionSidebar.prepend(overview);
 $('studyLayout').classList.add('reading-mode');
 document.documentElement.classList.add('reading-active');
 $('returnOverview').checked=false;
 hideTooltip();
 updateConfigurationHeight();
}
function leaveReadingMode(){
 if(!readingMode)return;
 readingMode=false;
 overviewHome.after(overview);
 $('studyLayout').classList.remove('reading-mode');
 document.documentElement.classList.remove('reading-active');
 $('returnOverview').checked=true;
 window.scrollTo({top:0,behavior:'instant'});
 hideTooltip();
 updateConfigurationHeight();
}
$('returnOverview').addEventListener('change',()=>{
 if($('returnOverview').checked)leaveReadingMode();
 else{enterReadingMode();$('returnOverview').checked=!readingMode;}
});
window.addEventListener('resize',()=>{if(!readingDesktop())leaveReadingMode();});

function renderQ2Traffic(){
 $('title').textContent='F1 reachability and link load';
 $('spec').textContent='F1 must reach X and the combined link load of F1 and F2 must remain at or below 95 Gbps under up to two physical link failures. The full traffic property is not yet verified.';
 document.querySelector('.tags').innerHTML='<span>F1: D → X · 20 Gbps</span><span>F2: S → X · 80 Gbps</span><span>SR split: 80:20</span><span>Fault k ≤ 2</span>';
 const nodes={x:[110,170],s:[110,420],a:[390,170],b:[390,420],d:[690,170]};
 const paths=['M110 170 Q400 -80 690 170','M110 170 L390 170','M110 170 L390 420','M110 420 L390 170','M110 420 L390 420','M390 170 L690 170','M390 420 L690 170'];
 document.querySelector('.topology').innerHTML=`<div class="flow-heading"><span>No failure</span><button type="button" data-flow-pause aria-pressed="${flowPaused}">${flowPaused?'Play flow':'Pause flow'}</button></div><svg viewBox="0 0 800 510" role="img" aria-label="No failure: F1 carries 20 Gbps from D to X. F2 carries 64 Gbps via A and 16 Gbps via B from S to X."><g class="physical-links">${paths.map(d=>`<path d="${d}"/>`).join('')}</g><g class="flow-traces ${flowPaused?'paused':''}"><path class="flow-f1" d="M690 170 Q400 -80 110 170"/><path class="flow-f2 upper" d="M110 420 L390 170 L110 170"/><path class="flow-f2 lower" d="M110 420 L390 420 L110 170"/></g><g class="load-labels"><text x="400" y="34" text-anchor="middle">20 / 95</text><text x="245" y="148" text-anchor="middle">64 / 95</text><text x="270" y="335" text-anchor="middle">16 / 95</text><text x="225" y="280" text-anchor="middle">64 / 95</text><text x="250" y="460" text-anchor="middle">16 / 95</text><text x="540" y="148" text-anchor="middle">0 / 95</text><text x="570" y="335" text-anchor="middle">0 / 95</text></g><g>${Object.entries(nodes).map(([dev,[x,y]])=>`<g class="node ${dev===device?'selected':''}" data-device="${dev}" tabindex="0" role="button" aria-label="View device ${dev.toUpperCase()}"><circle cx="${x}" cy="${y}" r="35"/><text x="${x}" y="${y}">${dev.toUpperCase()}</text></g>`).join('')}</g><g class="sr-labels"><text x="155" y="365">24001</text><text x="225" y="405">24003</text><text x="245" y="205">24002</text><text x="190" y="310">24004</text><text x="110" y="225" text-anchor="middle">X · 5.5.5.5</text></g></svg><div class="flow-legend"><span class="f1-key">F1 · D → X · 20 Gbps</span><span class="f2-key">F2 · S → X · 80 Gbps</span></div><p class="flow-caption">No-failure link load / 95 Gbps. Full SR traffic verification is pending; a reference path model identifies capacity violations under some two-link failures.</p>`;
}
function renderTraffic(){
 if(currentCase==='q2_trafficflow'){renderQ2Traffic();return;}
 const scenario=D.cases[currentCase].scenario;
 const f1Only=scenario.reachabilityFlows?.length===1&&scenario.reachabilityFlows[0]==='F1';
 $('title').textContent=`${f1Only?'F1':'F1 and F2'} can reach D and LoadF(all_e) ≤ 95`;
 $('spec').textContent=`${f1Only?'F1':'Both flows'} must reach D, and the combined load of F1 and F2 on every physical link must stay at or below 95 Gbps, after any set of at most ${scenario.maxFailures} physical link failure${scenario.maxFailures===1?'':'s'}.`;
 document.querySelector('.tags').innerHTML=`<span>F1: X · 20 Gbps</span><span>F2: S · 80 Gbps</span><span>Destination: D · 5.5.5.5/32</span><span>Fault k ≤ ${scenario.maxFailures}</span>`;
 const nodes={x:[110,170],s:[110,420],a:[390,170],b:[390,420],d:[690,170]};
 const paths=[['xd','M110 170 Q400 -80 690 170'],['xa','M110 170 L390 170'],['xb','M110 170 L390 420'],['sa','M110 420 L390 170'],['sb','M110 420 L390 420'],['ad','M390 170 L690 170'],['bd','M390 420 L690 170']];
 const labels=[['xd',400,34,'20 / 95'],['xa',245,148,'0 / 95'],['xb',270,335,'0 / 95'],['sa',225,280,'64 / 95'],['sb',250,460,'16 / 95'],['ad',540,148,'64 / 95'],['bd',570,335,'16 / 95']];
 document.querySelector('.topology').innerHTML=`<div class="flow-heading"><span>No failure</span><button type="button" data-flow-pause aria-pressed="${flowPaused}">${flowPaused?'Play flow':'Pause flow'}</button></div><svg viewBox="0 0 800 510" role="img" aria-label="No failure: F1 carries 20 Gbps directly from X to D. F2 splits from S via A to D at 64 Gbps and via B to D at 16 Gbps. Every link load is at most 95 Gbps."><g class="physical-links">${paths.map(([id,d])=>`<path d="${d}"/>`).join('')}</g><g class="flow-traces ${flowPaused?'paused':''}"><path class="flow-f1" d="${paths[0][1]}"/><path class="flow-f2 upper" d="M110 420 L390 170 L690 170"/><path class="flow-f2 lower" d="M110 420 L390 420 L690 170"/></g><g class="load-labels">${labels.map(([id,x,y,t])=>`<text x="${x}" y="${y}" text-anchor="middle">${t}</text>`).join('')}</g><g>${Object.entries(nodes).map(([dev,[x,y]])=>`<g class="node ${dev===device?'selected':''}" data-device="${dev}" tabindex="0" role="button" aria-label="View device ${dev.toUpperCase()}"><circle cx="${x}" cy="${y}" r="35"/><text x="${x}" y="${y}">${dev.toUpperCase()}</text></g>`).join('')}</g><defs><marker id="f1-origin-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M1 1 L9 5 L1 9" fill="none" stroke="#00865e" stroke-width="1.7"/></marker><marker id="f2-origin-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M1 1 L9 5 L1 9" fill="none" stroke="#af6400" stroke-width="1.7"/></marker></defs><g class="flow-origin-labels"><text x="55" y="155" text-anchor="end" fill="#00865e">F1</text><path d="M16 170 H70" fill="none" stroke="#00865e" stroke-width="3" marker-end="url(#f1-origin-arrow)"/><text x="55" y="405" text-anchor="end" fill="#af6400">F2</text><path d="M16 420 H70" fill="none" stroke="#af6400" stroke-width="3" marker-end="url(#f2-origin-arrow)"/></g><g class="sr-labels"><text x="155" y="365">24001</text><text x="225" y="405">24003</text><text x="520" y="205">24002</text><text x="590" y="310">24004</text><text x="690" y="225" text-anchor="middle">D · 5.5.5.5</text></g></svg><div class="flow-legend"><span class="f1-key">F1 · X → D · 20 Gbps</span><span class="f2-key">F2 · S → D · 80 Gbps</span></div><p class="flow-caption">Link labels: combined load / 95 Gbps. X exit preferences: D 200 · A 100 · B 50.</p>`;
}

function renderForwarding(){
 const cases=D.cases[currentCase].forwarding.cases;
 const miniTopology=(sample,view,id)=>{
  const positions={X:[30,57],S:[30,132],A:[130,57],B:[130,132],D:[230,57]};
  const edges=[['X','D'],['X','A'],['X','B'],['S','A'],['S','B'],['A','D'],['B','D']];
  const edgePath=(a,b,short=false)=>{
   if(a==='X'&&b==='D')return short?'M30 57 Q128 -20 217 48':'M30 57 Q130 -22 230 57';
   const [x,y]=positions[a],[tx,ty]=positions[b],length=Math.hypot(tx-x,ty-y),inset=short?16:0;
   return `M${x} ${y} L${tx-(tx-x)*inset/length} ${ty-(ty-y)*inset/length}`;
  };
  const flows=view==='Combined'?['F1','F2']:[view];
  const edgeKey=(a,b)=>[a,b].sort().join(':');
  const usedEdges=Object.fromEntries(flows.map(flow=>[flow,new Set(sample[flow].flatMap(path=>path.slice(1).map((to,i)=>edgeKey(path[i],to))))]));
  const sharedOffset=(flow,a,b)=>{
   if(flows.length<2||!flows.every(f=>usedEdges[f].has(edgeKey(a,b))))return '';
   const [first,last]=[a,b].sort(),[x,y]=positions[first],[tx,ty]=positions[last];
   const distance=Math.hypot(tx-x,ty-y),offset=flow==='F1'?-3:3;
   return `translate(${-(ty-y)*offset/distance} ${(tx-x)*offset/distance})`;
  };
  const active=new Set(flows.flatMap(flow=>sample[flow].flat()));
  const description=flows.map(flow=>flow+': '+(sample[flow].map(path=>path.join(' → ')).join(' + ')||'No available path')).join('; ');
  return `<svg class="forwarding-mini" viewBox="0 0 260 158" role="img" aria-label="${esc(description)}"><defs>${flows.map(flow=>`<marker id="mini-${id}-${flow}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M1 1 L9 5 L1 9" fill="none" stroke="${flow==='F1'?'#009e70':'#df8706'}" stroke-width="2"/></marker>`).join('')}</defs><g class="mini-background">${edges.map(([a,b])=>`<path d="${edgePath(a,b)}"/>`).join('')}</g>${flows.map(flow=>sample[flow].map(path=>path.slice(1).map((to,i)=>`<path class="mini-active" transform="${sharedOffset(flow,path[i],to)}" d="${edgePath(path[i],to,true)}" stroke="${flow==='F1'?'#009e70':'#df8706'}" marker-end="url(#mini-${id}-${flow})"/>`).join('')).join('')).join('')}<g>${Object.entries(positions).map(([node,[x,y]])=>`<g class="mini-node ${active.has(node)?'active':''}"><circle cx="${x}" cy="${y}" r="13"/><text x="${x}" y="${y}">${node}</text></g>`).join('')}</g></svg><div class="mini-caption">${flows.map(flow=>`<span class="${flow==='F1'?'f1-key':'f2-key'}">${view==='Combined'?flow+' · ':''}${sample[flow].map(path=>esc(path.join(' → '))).join(' + ')||'No available path'}</span>`).join('')}</div>`;
 };
 const groupCases=(items,view)=>{
  const groups=new Map();
  for(const item of items){
   const key=JSON.stringify(view==='Combined'?[item.F1,item.F2]:item[view]);
   if(!groups.has(key))groups.set(key,{sample:item,failures:[],cases:[]});
   groups.get(key).failures.push(item.failures);
   groups.get(key).cases.push(item);
  }
  return Array.from(groups.values());
 };
 const cards=(items,view,prefix)=>`<div class="forwarding-grid ${view==='F2'?'three-patterns':''}">${groupCases(items,view).map(({sample,failures},index)=>{
  const id=currentCase+'-'+prefix+'-'+index;
  return `<details class="forwarding-group" data-forwarding-id="${id}" ${forwardingOpen.has(id)?'open':''}><summary><div class="forwarding-pattern">${miniTopology(sample,view,id)}</div><span class="failure-count">${failures.length} ${failures.length===1?'scenario':'scenarios'}</span></summary><div class="failure-sets"><span>Failure sets</span><ul>${failures.map(set=>`<li>${set.length?'{'+set.map(link=>esc(link)+' failed').join(', ')+'}':'No failure (∅)'}</li>`).join('')}</ul></div></details>`;
 }).join('')}</div>`;
 const q=D.cases[currentCase],f1Only=q.scenario.reachabilityFlows?.length===1&&q.scenario.reachabilityFlows[0]==='F1';
 const hint=`<p class="forwarding-hint">No failure and up to ${q.scenario.maxFailures} physical link failure${q.scenario.maxFailures===1?'':'s'} · Click a pattern to see its failure sets.</p>`;
 if(f1Only){
  $('options').innerHTML=hint+`<section class="forwarding-section"><h3>F1</h3>${cards(cases,'F1','F1')}</section><section class="forwarding-section"><h3>F1 + F2</h3>${groupCases(cases,'F1').map(({sample,cases:subset},index)=>{
   const id=currentCase+'-parent-'+index;
   return `<details class="forwarding-parent" data-forwarding-id="${id}" ${forwardingOpen.has(id)?'open':''}><summary><span class="f1-key">F1 · ${esc(sample.F1[0].join(' → '))}</span><span>${groupCases(subset,'Combined').length} forwarding combinations · ${subset.length} scenarios</span></summary><div class="forwarding-children">${cards(subset,'Combined','Combined-'+index)}</div></details>`;
  }).join('')}</section>`;
 }else{
  $('options').innerHTML=hint+['F1','F2','Combined'].map(view=>`<section class="forwarding-section"><h3>${view==='Combined'?'F1 + F2':view}</h3>${cards(cases,view,view)}</section>`).join('');
 }

}
document.addEventListener('toggle',event=>{
 const id=event.target.dataset?.forwardingId;
 if(id)event.target.open?forwardingOpen.add(id):forwardingOpen.delete(id);
},true);

function q2Link(id){const link=pathData().links.find(x=>x.id===id);return link?link.endpoints.map(x=>x.toUpperCase()).join('–'):id;}
function q2Fault(ctx){const s=ctx.link_states;const parts=[];if(s.required_down.length)parts.push('Failed: '+s.required_down.map(q2Link).join(', '));if(s.required_up.length)parts.push('Up: '+s.required_up.map(q2Link).join(', '));if(!parts.length)parts.push('All admitted link states');return parts.join(' · ');}
function q2BranchLabel(source){return `${String(source.router||source.verification_device||'').toUpperCase()}: ${source.branch_name||''}`;}
function q2ConstraintLabel(formula,item){
 const symbols=item.configs||[];
 const m=String(formula).match(/^\(\s*(<=|>=|<|>|=)\s+([^\s()]+)\s+(-?\d+)\s*\)$/);
 if(m&&symbols.includes(m[2])){const desc={'<=':'Upper bound','<':'Upper bound','>=':'Lower bound','>':'Lower bound','=':'Required value'};return `${desc[m[1]]}: ${m[1]} ${m[3]}`;}
 return formula;
}
function q2Refs(item,atom){
 const refs=new Map(),ids=atom.branch_lineage_refs||[];
 for(const id of ids){const lineage=item.branch_lineage?.[id];if(!lineage)continue;
  for(const context of lineage.model_context||[]){for(const ref of context.configuration_references||[]){
   if((item.configs||[]).includes(ref.symbol))continue;
   const command=ref.source_command?.source;
   if(!command||!Number.isInteger(command.line))continue;
   const owner=ref.symbol.match(/^Config_([^_]+)_/)?.[1]?.toLowerCase();
   if(!owner||!D.cases.q2.configs[owner]?.some(row=>row.number===command.line))continue;
   refs.set(`${owner}:${command.line}`,{owner,line:command.line,command:command.command});
  }}
 }
 return [...refs.values()];
}
function q2Selection(item,atom){
 const seen=new Set(),out=[];
 for(const id of atom.branch_lineage_refs||[]){const l=item.branch_lineage?.[id];if(!l)continue;
  const sel=l.selection||{},owner=String(l.router||'').toUpperCase();
  const message=sel.forwarding_action==='LOCAL'?`${owner} delivers locally`:sel.selected_peer?`${owner} selects the route from ${String(sel.selected_peer).toUpperCase()}`:`${owner}: ${l.branch_name}`;
  if(!seen.has(message)){seen.add(message);out.push(message);}
 }
 return out;
}
function q2Atom(item,atom){
 const scope=atom.derivation?.attribution_scope;
 const branches=[...new Set((atom.sources||[]).map(s=>q2BranchLabel(item.branch_lineage?.[s.provenance_id]||q2Path().selection_contexts?.[s.provenance_id]||s)))];
 const refs=q2Refs(item,atom),selection=q2Selection(item,atom);
 const label=q2ConstraintLabel(atom.formula,item);
 return `<section class="q2-constraint"><div class="q2-constraint-label">${esc(label)}</div>${selection.length?`<div><span class="q2-detail-key">Route</span> ${esc(selection.join('; '))}</div>`:''}${branches.length?`<div><span class="q2-detail-key">Branches</span> ${esc(branches.join(' · '))}</div>`:''}${scope==='whole_target_conjunction'?'<div class="q2-detail-hint">Source covers the full combined formula.</div>':''}${refs.length?`<div class="q2-related"><span class="q2-detail-key">Related model context</span>${refs.map(r=>`<button type="button" class="q2-related-config" data-reference="${esc(r.owner)}" data-reference-line="${r.line}">${esc(r.owner.toUpperCase())} · ${esc(r.command)} <span>line ${r.line} ↗</span></button>`).join('')}</div>`:''}</section>`;
}
function q2Tooltip(kind,key,dev){
 const title=esc(q2Path().path.join(' → ').toUpperCase());
 const keyMode=$('showKeySubspecs').checked;
 const item=keyMode?keySubspec(kind,key):q2Contract(kind,key,dev);
 if(!item)return '<strong>Not represented in this path contract</strong>';
 if(item.availability==='not_editable'||Array.isArray(item.configs)&&item.configs.length===0)return '<strong>No editable argument is represented</strong>';
 const sources=keyMode?(item.sources||[]):(item.contributions||[]).map(c=>{const b=q2Path().selection_contexts[c.context_id];return b?{router:b.verification_device,branch_name:b.branch_name}:null}).filter(Boolean);
 const branches=[...new Set(sources.map(q2BranchLabel))];
 const atoms=item.constraint_provenance||[];
 const summary=item.unrestricted||item.availability==='unrestricted'?'empty':item.constraint;
 const details=atoms.length?atoms.map(a=>q2Atom(item,a)).join(''):branches.length?`<div><span class="q2-detail-key">Branches</span> ${esc(branches.join(' · '))}</div>`:'';
 return `<div class="q2-tip-title">Forwarding path · ${title}</div><pre>${esc(summary)}</pre>${details?`<details class="q2-raw"><summary>Details</summary>${details}</details>`:''}`;
}

function q2Mini(path, context, id='selected'){
 path=path.at(-1)==='d'?path:[...path].reverse();
 const pos={x:[22,60],s:[22,126],a:[112,60],b:[112,126],d:[202,60]};
 const states=context.link_states,up=new Set(states.required_up),down=new Set(states.required_down);
 const marker='q2-arrow-'+id;
 const edgeKey=(a,b)=>[a,b].sort().join(':');
 const used=new Set(path.slice(1).map((n,i)=>edgeKey(path[i],n)));
 const shape=(a,b)=>{
  const [x,y]=pos[a],[u,v]=pos[b];
  if(edgeKey(a,b)==='d:x')return `M${x} ${y} Q${(x+112)/2} 20 112 20 Q${(u+112)/2} 20 ${u} ${v}`;
  return `M${x} ${y} L${(x+u)/2} ${(y+v)/2} L${u} ${v}`;
 };
 const links=pathData().links.map(link=>{
  const [a,b]=link.endpoints,state=down.has(link.id)?'down':up.has(link.id)?'up':'variable';
  const [x,y]=pos[a],[u,v]=pos[b];const mx=(x+u)/2,my=edgeKey(a,b)==='d:x'?20:(y+v)/2;
  return `<g class="q2-fault-link ${state}" data-link="${esc(link.id)}" data-state="${state}"><title>${esc(q2Link(link.id))}: ${state==='variable'?'varies across admitted scenarios':state==='up'?'must be UP':'must be DOWN'}</title><path d="${shape(a,b)}"/>${state!=='up'?`<path class="q2-down-cross" d="M${mx-5} ${my-5} L${mx+5} ${my+5} M${mx-5} ${my+5} L${mx+5} ${my-5}"/>`:''}</g>`;
 }).join('');
 const forward=path.slice(1).map((n,i)=>`<path class="q2-forward-overlay" d="${shape(path[i],n)}" marker-mid="url(#${marker})"/>`).join('');
 const desc=`Forwarding path ${path.join(' to ').toUpperCase()}. ${q2Fault(context)}. Grey links vary across scenarios, subject to the failure budget.`;
 return `<svg class="q2-mini" viewBox="0 0 225 150" role="img" aria-label="${esc(desc)}"><defs><marker id="${marker}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M1 1 L9 5 L1 9" fill="none" stroke="#009e70" stroke-width="2"/></marker></defs>${links}${forward}${Object.entries(pos).map(([n,[x,y]])=>`<g class="q2-fault-node ${path.includes(n)?'on-path':''}"><circle cx="${x}" cy="${y}" r="11"/><text x="${x}" y="${y+4}">${n.toUpperCase()}</text></g>`).join('')}</svg>`;
}

function q2ScenarioRelation(p){
 const key=ends=>[...ends].sort().join(':');
 const common=new Set(p.fault_context.link_states.required_down.map(id=>key(pathData().links.find(l=>l.id===id).endpoints)));
 const residual=p.failure_sets.map(set=>set.filter(ends=>!common.has(key(ends))));
 if(residual.length<2 || !residual.every(set=>set.length===1))return '';
 const choices=[...new Set(residual.map(set=>key(set[0])))];
 if(choices.length!==residual.length)return '';
 return 'Additional failure: exactly one of '+choices.map(x=>x.split(':').map(n=>n.toUpperCase()).join('–')).join(' or ')+'.';
}
function renderQ2Paths(){const paths=pathData().paths;$('taskInstructions').hidden=false;$('exercisePrompt').textContent='Select a forwarding path to inspect its configuration subspecifications.';$('exerciseNote').textContent=currentCase==='q4'?'F1 IP/BGP paths only. F2 SR policy and link-load subspecifications are not included.':'Each subspecification applies to an independent field or line change.';document.querySelector('.options-panel').hidden=false;document.querySelector('.options-panel>h2').textContent=currentCase==='q4'?'F1 forwarding paths':'Forwarding paths';$('options').innerHTML=`<div class="q2-fault-legend"><span class="up">Green: forwarding path</span><span class="down">Red ×: must be DOWN</span><span class="variable">Grey: varies</span></div><div class="q2-path-list">${paths.map((p,i)=>`<div class="q2-path-card ${q2PathIndex===i?'selected':''}"><button data-q2-path="${i}" aria-pressed="${q2PathIndex===i}">${q2Mini(p.path,p.fault_context,i)}<span class="q2-path-label">${esc((currentCase==='q4'?p.path:[...p.path].reverse()).map(x=>x.toUpperCase()).join(' → '))}</span><span>${p.failure_sets.length} failure ${p.failure_sets.length===1?'scenario':'scenarios'}</span><small>${esc(q2Fault(p.fault_context))}</small>${q2ScenarioRelation(p)?`<small class="q2-combined-fault">${esc(q2ScenarioRelation(p))}</small>`:""}</button><details><summary>View failure scenarios</summary><ul>${p.failure_sets.map(f=>`<li>${f.length?esc(f.map(l=>l.map(x=>x.toUpperCase()).join('–')).join(', ')):'No failure'}</li>`).join('')}</ul></details></div>`).join('')}</div>`;}
function renderQ2Routes(){const p=q2Path();const rows=pathData().routes;const fmt=x=>x==null||x==='AUTO/NONE(-1l)'||x==='dynamic'||x==='unset'?'—':String(x);$('q2RouteTables').innerHTML=`<div class="q2-routes-heading"><div><h2>Routing tables · no failures</h2><p>Reference configuration · MAIN routes exported for this snapshot. These tables do not change when a path is selected.</p></div></div><div class="q2-route-grid">${Object.entries(rows).map(([dev,entries])=>`<details ${dev===device?'open':''}><summary>${esc(dev.toUpperCase())}<span>${entries.length} routes</span></summary><div class="q2-table-wrap"><table><thead><tr><th>Prefix</th><th>Protocol</th><th>Next hop IP</th><th>Interface</th><th>AD</th><th>Metric</th></tr></thead><tbody>${entries.map(r=>`<tr><td>${esc(r.prefix)}</td><td>${esc(r.protocol)}</td><td>${esc(fmt(r.nextHop))}</td><td>${esc(fmt(r.interface))}</td><td>${esc(fmt(r.admin))}</td><td>${esc(fmt(r.metric))}</td></tr>`).join('')}</tbody></table></div></details>`).join('')}</div>`;}

