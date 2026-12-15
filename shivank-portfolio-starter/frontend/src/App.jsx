import { useEffect, useState } from 'react';
import { api } from './lib/api.js';
export default function App() {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  useEffect(() => { let active = true; Promise.all([api('/profile'), api('/projects')]).then(([profile, projects]) => { if (active) setData({profile, projects}); }).catch(e => {if(active) setError(e.message);}); return () => {active = false;}; }, []);
  return <main><p className="eyebrow">PORTFOLIO / DEVELOPMENT STARTER</p><h1>Shivank Singh</h1><p>Full-stack developer · AI & ML student</p>{error ? <p role="alert">{error}. Check the API and database setup.</p> : !data ? <p role="status">Loading portfolio…</p> : <><p>{data.profile.summary}</p><a href={data.profile.links.github}>GitHub</a><h2>Projects from PostgreSQL</h2>{data.projects.length ? data.projects.map(p => <article key={p.slug}><h3>{p.title}</h3><p>{p.summary}</p>{p.githubUrl && <a href={p.githubUrl}>Source code</a>}</article>) : <p>No published projects yet.</p>}</>}</main>;
}
