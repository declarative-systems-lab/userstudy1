// Map the legacy Q4 export's policy identifiers to its verified source commands.
// The export has no source-command metadata, so only unambiguous visible tokens are linked.
(() => {
 const q=window.STUDY_DATA.cases.q4, report=window.Q4_PATH_DATA;
 const all={fields:{},lines:{}};
 for(const path of report.paths) for(const kind of ['fields','lines']) Object.assign(all[kind],path.key_subspecs[kind]);
 for(const dev of ['x','d']) {
  const data=q.devices[dev];
  for(const kind of ['fields','lines']) for(const [key,item] of Object.entries(all[kind])) if(key.startsWith(`Config_${dev}_`)) data[kind][key]=item;
  let policy='';
  for(const row of q.configs[dev]) {
   const text=row.text, trimmed=text.trim();
   const m=trimmed.match(/^route-map (\S+) permit 10$/); if(m) policy=m[1];
   let key=null, field=null, token=null;
   if(trimmed==='ip prefix-list D_LOOPBACK seq 5 permit 5.5.5.5/32') {
    key=`Config_${dev}_RouteFilterList_D_LOOPBACK__Line1`;
    field=`${key}__5_5_5_5__action`; token='permit';
   } else if(trimmed==='match ip address prefix-list D_LOOPBACK' && (policy==='BGP_ORIGINATE'||policy.startsWith('X_IN_FROM_'))) {
    key=`Config_${dev}_RoutingPolicy_${policy}__Seq10__Line1`;
   } else if(/^set local-preference (50|100|200)$/.test(trimmed) && policy.startsWith('X_IN_FROM_')) {
    key=`Config_${dev}_RoutingPolicy_${policy}__Seq10__Line2`;
    token=trimmed.split(' ').at(-1);field=`${key}__set_localpreference_${token}`;
   }
   if(!key || !all.lines[key]) continue;
   const start=text.indexOf(trimmed), command=trimmed.startsWith('ip prefix-list')?'ip prefix-list':trimmed.startsWith('match ')?'match ip address prefix-list':'set local-preference';
   let annotated=text.slice(0,start)+`[${command}](${key})`+text.slice(start+command.length);
   if(field && all.fields[field]) {
    const at=annotated.lastIndexOf(token); annotated=annotated.slice(0,at)+`[${token}](${field})`+annotated.slice(at+token.length); row.fields=[field];
   }
   row.key=key;row.annotated=annotated;
  }
 }
})();
