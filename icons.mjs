const icons={
 rowing:['#64748b','<path d="M2 27h28M5 27v3m22-3v3M3 23l4-9 5 11M19 10l-5 10 9 1 5 6M19 11l-7 5-5-2M14 20l5 6"/><circle cx="20" cy="5" r="3"/>'],
 arms:['#2563eb','<path d="M7 24c-4-4-3-9 0-14l4-6 6 2 1 4-5 2-2-2-2 8c5-5 12-4 15 1 4 8-8 12-17 5Z"/>'],
 shoulders:['#0891b2','<circle cx="16" cy="8" r="5"/><path d="M3 28v-5c0-6 5-9 10-9h6c5 0 10 3 10 9v5Z"/>'],
 torso:['#4f46e5','<path d="m10 4-8 6 5 7 4-3v14h10V14l4 3 5-7-8-6c-2 5-10 5-12 0Z"/>'],
 core:['#9333ea','<path d="M7 3h18c-1 7-5 9-4 15l5 11H6l5-11C12 12 8 10 7 3Z"/>'],
 hips:['#ea580c','<path d="M6 5h20l3 23H19l-3-10-3 10H3Z"/><path d="M6 10h20"/>'],
 legs:['#15803d','<path d="M9 3h14l-2 12 4 13h-6l-3-13-3 13H7l4-13Z"/>'],
 full:['#64748b','<circle cx="16" cy="5" r="3"/><path d="M16 10v10M5 12l11 2 11-2M9 29l7-9 7 9"/>'],
 chair:['#15803d','<path d="M8 3v17h17v-7H8M8 20v9m17-9v9"/>']
};
const regions={arms:'arms',shoulders:'shoulders',chest:'torso',back:'torso',core:'core',spine:'core',abdominals:'core',hips:'hips',glutes:'hips',legs:'legs',knees:'legs',calves:'legs',feet:'legs','full body':'full','full-body':'full'};
export function iconKey(e){if(e.id==='3db94c1a-4f3e-4c90-9f64-125b07a88e40')return 'rowing';const primary=String(e.body_regions?.[0]||'').trim().toLowerCase();const key=regions[primary]||'full';return key==='legs'&&/\bchair squat\b/i.test(e.name||'')?'chair':key;}
export function exerciseIcon(e){return iconMarkup(iconKey(e));}
export function iconMarkup(key){const [color,path]=icons[key]||icons.full;return `<span class="thumb region-icon" style="background:${color}" aria-hidden="true"><svg viewBox="0 0 32 32" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">${path}</svg></span>`;}

export const legendItems=Object.entries({arms:"Arms",shoulders:"Shoulders",torso:"Chest & back",core:"Core & spine",hips:"Hips & glutes",legs:"Legs",full:"Full body / other",chair:"Chair exercise (legs)",rowing:"Rowing"});
