export const clean = value => String(value??'').trim().toLowerCase();
export const techKey = value => {const s=clean(value);return ({'react.js':'react','node':'node.js','express.js':'express','jwt authentication':'jwt','postgres':'postgresql','postgresql database':'postgresql'})[s]||s;};
export const matchesTech = (project,skill) => (project.stack||[]).some(t=>techKey(t)===techKey(skill));
export function filterProjects(projects,query='',tech='',featured=false){const q=clean(query);return projects.filter(p=>(!featured||p.featured)&&(!tech||matchesTech(p,tech))&&(!q||[p.title,p.summary,p.description,p.role,...(p.stack||[])].some(x=>clean(x).includes(q))));}
export function safeUrl(value){try{const u=new URL(value);return ['https:','http:'].includes(u.protocol)?u.href:null;}catch{return null;}}
export const categories = projects => [...new Set(projects.flatMap(p=>p.stack||[]))].sort((a,b)=>a.localeCompare(b));
export const slugOk = value => /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value);
export const contactErrors = data => {const e={};if(data.name.trim().length<2||data.name.length>100)e.name='Enter 2–100 characters.';if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)||data.email.length>254)e.email='Enter a valid email.';if(data.subject.trim().length<3||data.subject.length>150)e.subject='Enter 3–150 characters.';if(data.message.trim().length<10||data.message.length>3000)e.message='Enter 10–3000 characters.';return e;};
