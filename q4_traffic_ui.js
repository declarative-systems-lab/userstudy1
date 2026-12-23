let q4TrafficSelection=null;
const q4TrafficGroups=()=>window.Q4_TRAFFIC_DATA.groups;
function q4TrafficContext(){
 if(currentCase!=='q4')return null;
 if(q4TrafficSelection)return q4TrafficGroups().find(g=>g.id===q4TrafficSelection);
 return null;
}
function q4TrafficItem(kind,key){
 if(currentCase!=='q4')return null;
 const weights=window.Q4_TRAFFIC_DATA.weights;
 const which=Object.keys(weights).find(k=>key===weights[k]||key===weights[k]+'_line');
 if(!which)return null;
 const ctx=q4TrafficContext();
 return {constraint:ctx?q4TrafficRange(ctx,which):'Select a forwarding combination',unrestricted:ctx?.status==='unrestricted',availability:ctx?.status==='unrestricted'?'unrestricted':'constrained',sources:[],traffic_context:ctx,weight:which};
}
function q4TrafficCard(sample,view){
 if(currentCase!=='q4'||view!=='Combined')return '';
 const g=q4TrafficGroups().find(g=>JSON.stringify([g.F1,g.F2])===JSON.stringify([sample.F1[0],sample.F2]));
 if(!g)return '';
 return `<div class="traffic-constraint"><p><b>Traffic · ${esc(g.status==='unsatisfiable'?'No feasible weights':g.status==='unrestricted'?'Unrestricted weights':g.constraint)}</b></p><button type="button" data-traffic-group="${g.id}" aria-pressed="${q4TrafficSelection===g.id}">${q4TrafficSelection===g.id?'Selected':'Inspect weights on S'}</button><details><summary>Link loads</summary><ul>${g.loads.map(x=>`<li>${esc(x.link.join('–'))}: ${esc(x.load_gbps)} ≤ ${x.capacity_gbps} Gbps</li>`).join('')}</ul></details></div>`;
}
function q4TrafficRange(group,which){
 if(group.status==='unsatisfiable')return 'No feasible weight · shared load 100 > 95 Gbps';
 if(group.status==='unrestricted')return 'Unrestricted';
 return group.localized[which].replace(/ \(.*\)/,'');
}
function q4TrafficLabel(group){
 return group.F2.length?group.F2.map(p=>p.join(' → ')).join(' + '):'No F2 path';
}
function q4TrafficTooltip(item){
 const group=item.traffic_context,which=item.weight;
 const fixed=which==='upper'?'lower = 20':'upper = 80';
 if(group)return `<div class="traffic-tip-title">Traffic · ${esc(which)} weight</div><p class="traffic-range">${esc(q4TrafficRange(group,which))}</p><small>F2: ${esc(q4TrafficLabel(group))} · ${fixed}</small>`;
 const groups=q4TrafficGroups().filter(g=>g.F1.join(':')===q2Path().path.join(':').toUpperCase());
 return `<div class="traffic-tip-title">Traffic · ${esc(which)} weight</div><table class="traffic-ranges"><thead><tr><th>F2 forwarding</th><th>Weight range</th></tr></thead><tbody>${groups.map(g=>`<tr><td>${esc(q4TrafficLabel(g))}</td><td>${esc(q4TrafficRange(g,which))}</td></tr>`).join('')}</tbody></table><small>${fixed}</small>`;
}
(() => {
 const q=window.STUDY_DATA.cases.q4,s=q.devices.s;
 for(const row of q.configs.s){
  const match=row.text.match(/explicit segment-list (upper-via-A|lower-via-B) weight (80|20)/);if(!match)continue;
  const which=match[1].startsWith('upper')?'upper':'lower',key=window.Q4_TRAFFIC_DATA.weights[which],line=key+'_line';
  s.fields[key]={};s.lines[line]={};row.fields=[key];row.key=line;
  row.annotated=row.text.replace('explicit segment-list',`[explicit segment-list](${line})`).replace(/weight (80|20)/,`weight [$1](${key})`);
 }
})();
