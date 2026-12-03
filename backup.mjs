export function backupFilename(now=new Date()) { const p=n=>String(n).padStart(2,'0'); return `workout-backup-${now.getFullYear()}-${p(now.getMonth()+1)}-${p(now.getDate())}_${p(now.getHours())}-${p(now.getMinutes())}-${p(now.getSeconds())}-${String(now.getMilliseconds()).padStart(3,'0')}.txt`; }
export function makeBackup(state,now=new Date()){return new File([JSON.stringify(state)],backupFilename(now),{type:'text/plain'});}
export function canShareBackup(nav,file){try{return typeof nav.share==='function'&&typeof nav.canShare==='function'&&nav.canShare({files:[file]})}catch{return false}}
