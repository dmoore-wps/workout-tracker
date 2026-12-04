export function activeExercises(n){return Object.values(n.library).filter(e=>!n.archived?.[e.id])}
export function changeExercise(n,id,action){
 if(!Object.hasOwn(n.library,id))throw Error('Exercise not found');
 n.archived??={};n.deleted??={};
 if(action==='archive'){n.archived[id]=true;return}
 if(action==='reactivate'){delete n.archived[id];return}
 if(action!=='delete')throw Error('Unknown action');
 if(n.active)throw Error('Finish or cancel the active session before deleting exercises.');
 const e=n.library[id];n.deleted[id]=true;delete n.library[id];delete n.archived[id];delete n.defaults[id];
 const used=new Set(Object.values(n.library).flatMap(x=>x.media.map(m=>m.path)));
 for(const m of e.media)if(!used.has(m.path))delete n.media[m.path];
}
export function statisticalExercises(n){const rows=new Map(Object.values(n.library).map(e=>[e.id,e]));for(const s of n.sessions)for(const e of Object.values(s.entries))if(!rows.has(e.id))rows.set(e.id,e);return [...rows.values()]}
