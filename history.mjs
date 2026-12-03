const fields=['sets','reps','weight','duration','strokes'];
export function editSession(n,id,changes){const s=n.sessions.find(s=>s.id===id);if(!s)throw Error('Session not found');for(const [key,v] of Object.entries(changes)){if(!Object.hasOwn(s.entries,key)||!v||Object.entries(v).some(([f,x])=>!fields.includes(f)||typeof x!=='number'||!Number.isFinite(x)||x<0||(f!=='weight'&&!Number.isInteger(x))))throw Error('Invalid recorded values')}for(const [key,v] of Object.entries(changes))s.entries[key].values={...v};}
export function deleteSession(n,id){if(!n.sessions.some(s=>s.id===id))throw Error('Session not found');n.sessions=n.sessions.filter(s=>s.id!==id)}
export function clearHistory(n){n.sessions=[]}
