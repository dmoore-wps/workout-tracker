import {check} from './validation.mjs';
import {assignRefs} from './upgrade.mjs';
export const fields=['sets','reps','weight','duration','strokes'];
export function putExercise(n,id,d,mediaChange){
 if(n.active)throw Error('Finish or cancel the active session before editing the library.');
 const old=n.library[id];if(!old&&(n.refs?.[id]||n.deleted?.[id]))throw Error('Exercise identifier already reserved');
 const name=d.name.trim(),category=d.category.trim(),regions=d.body_regions.map(x=>x.trim().toLowerCase()).filter(Boolean);
 if(!name||!category||!regions.length||!d.tracking_fields.length)throw Error('Name, category, body region and measurement type are required.');
 const e={...old,id,name,category,body_regions:[...new Set(regions)],tracking_fields:d.tracking_fields,instructions:d.instructions,form_cues:d.form_cues,cautions:d.cautions,revision:(old?.revision||0)+1,manual_edit:true,review:{status:'manual',issues:[]},sources:d.sources,media:old?.media||[]};
 const media={...n.media};if(mediaChange!==undefined){e.media=[];if(mediaChange){const path=`media/${id}/manual-${e.revision}.webp`;media[path]=mediaChange;e.media=[{path,kind:'reference'}]}}
 check({[id]:e},media);for(const [k,v] of Object.entries(d.defaults||{}))if(!fields.includes(k)||!Number.isFinite(v)||v<0||(k!=='weight'&&!Number.isSafeInteger(v)))throw Error('Invalid personal default');
 n.library[id]=e;n.media=media;n.defaults[id]={...n.defaults[id],...d.defaults};for(const f of e.tracking_fields)if(!Object.hasOwn(d.defaults||{},f))delete n.defaults[id][f];
 const used=new Set(Object.values(n.library).flatMap(x=>x.media.map(m=>m.path)));for(const m of old?.media||[])if(!used.has(m.path))delete n.media[m.path];assignRefs(n);return e;
}
