// Shared by the path-first and device-first viewers. Each scenario is one
// concrete set of failed links with one active branch per device.
function createQ2Priorities(snapshot,priority){
 const paths=snapshot.paths;
 if(!priority?.scenarios || paths.some((p,i)=>p.intersection_sha256!==priority.paths[i] ||
    p.failure_sets.length!==priority.scenarios[i]?.length)){
  throw new Error('Regenerate Q2 priorities for the current path snapshot.');
 }
 const contexts={}, targets=new Map();
 const globalView={path:[],selection_contexts:contexts,devices:{}};
 for(const path of paths){
  Object.assign(contexts,path.selection_contexts);
  for(const [dev,device] of Object.entries(path.devices)){
   const owner=globalView.devices[dev]??={fields:{},lines:{}};
   for(const level of ['fields','lines']){
    for(const [key,item] of Object.entries(device[level])){
     owner[level][key]??={configs:item.configs};
     if(!targets.has(key))targets.set(key,new Map());
     for(const c of item.contributions)targets.get(key).set(c.context_id,c);
    }
   }
  }
 }
 const rows=priority.scenarios.flatMap((group,pathIndex)=>group.map((branches,i)=>({
  branches,pathIndex,failures:paths[pathIndex].failure_sets[i]
 })));
 const candidates=snapshot.priority_bgp.map(row=>({
  ...row,rank:row.id?priority.ranks[row.id]:null,
  scenarios:new Set(row.availableIn.map(i=>rows[i]))
 }));
 function filter(pathIndex,choices){
  const scope=pathIndex===null?rows:rows.filter(r=>r.pathIndex===pathIndex);
  const matches=[], available=new Set(), included=new Set();
  for(const row of scope){
   // A choice on the same router can be replaced in one click. All other
   // routers must agree, even when every pair of choices is feasible.
   const conflicts=[];
   for(const [dev,id] of choices)if(row.branches[dev]!==id)conflicts.push(dev);
   if(!conflicts.length){
    matches.push(row);
    for(const id of Object.values(row.branches)){
     included.add(id);
     available.add(id);
    }
   }else if(conflicts.length===1)available.add(row.branches[conflicts[0]]);
  }
  if(!matches.length)throw new Error('No common Q2 scenario for this selection.');
  return {matches,available,included};
 }
 function routeTables(state,locked){
  const groups={};
  for(const route of candidates){
   const {id,router}=route;
   const onPath=locked.includes(router);
   // BGP receipt and MAIN selection have different guards. Alternatives on
   // the same device can require replacing its current choice.
   const received=state.matches.some(row=>route.scenarios.has(row));
   const allowed=!!id&&state.available.has(id);
   (groups[router]??=[]).push({...route,received,selectable:allowed&&!onPath,
    active:allowed&&onPath,infeasible:!allowed});
  }
  for(const entries of Object.values(groups)){
   entries.sort((a,b)=>(a.rank??Infinity)-(b.rank??Infinity));
   const feasible=entries.filter(r=>!r.infeasible);
   if(feasible.length===1){
    const only=feasible[0];
    only.fixed=entries.length===1||!only.active;
    only.active=true;
    only.selectable=false;
   }
  }
  return groups;
 }
 function pathContractDetails(key,item){
  const lineage={};
  for(const {context_id:id} of item.contributions){
   const ctx=contexts[id];
   lineage[id]={router:ctx.verification_device,branch_name:ctx.branch_name,selection:ctx.selection,
    model_context:[{configuration_references:priority.references[key][id]}]};
  }
  const atoms=item.constraint_provenance.map(atom=>({...atom,branch_lineage_refs:atom.sources.map(s=>s.provenance_id)}));
  return {...item,branch_lineage:lineage,constraint_provenance:atoms};
 }
 function contract(key,base,included){
  const sources=targets.get(key);
  const ids=[...sources.keys()].filter(id=>included.has(id)).sort();
  if(!ids.length)return null;
  const item=priority.variants[key][ids.join(',')];
  if(!item)throw new Error('Missing Q2 priority intersection for '+key);
  return pathContractDetails(key,{...item,configs:base.configs,contributions:ids.map(id=>sources.get(id))});
 }
 // Hold the path and all other explicit device choices fixed. Only targets
 // with a contribution from this router belong in its branch comparison.
 function branchRanges(pathIndex,choices,router,configs){
  const others=new Map(choices);
  others.delete(router);
  const all=filter(pathIndex,others);
  const ids=[...all.included].filter(id=>contexts[id].verification_device===router);
  const branches=ids.map(id=>filter(pathIndex,new Map(others).set(router,id)));
  const current=choices.has(router)?branches[ids.indexOf(choices.get(router))]:all;
  const lines=[];
  for(const [dev,rows] of Object.entries(configs)){
   const owner=globalView.devices[dev];
   for(const row of rows){
    for(const key of [row.key,...row.fields]){
     const base=owner.lines[key]||owner.fields[key];
     if(!base?.configs.length||!ids.some(id=>targets.get(key).has(id)))continue;
     const range=state=>contract(key,base,state.included)?.summary??'Not represented';
     const intersection=range(all);
     // Keep every local command in the intersection, even for equal bounds.
     // Remote commands are relevant only if switching branches affects them.
     if(dev!==router&&!branches.some(state=>range(state)!==intersection))continue;
     lines.push({dev,number:row.number,command:row.text.trim(),range:range(current),intersection});
     break;
    }
   }
  }
  return {lines,count:ids.length};
 }
 return {contexts,globalView,filter,routeTables,contract,pathContractDetails,branchRanges};
}
