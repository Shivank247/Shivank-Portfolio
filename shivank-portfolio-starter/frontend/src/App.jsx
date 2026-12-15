import {lazy,Suspense,useEffect} from 'react';
import {Link,Route,Routes,useLocation} from 'react-router-dom';
import {useResource} from './hooks/useResource.js';
import {useTheme} from './hooks/useTheme.js';
import {Nav} from './components/Nav.jsx';
import {Home,CaseStudy,Recruiter,NotFound} from './pages/Public.jsx';
const Admin=lazy(()=>import('./features/admin/Admin.jsx'));
function ScrollManager(){const {pathname,hash,key}=useLocation();useEffect(()=>{if(hash){let frame=requestAnimationFrame(()=>document.getElementById(hash.slice(1))?.scrollIntoView({block:'start'}));return()=>cancelAnimationFrame(frame);}window.scrollTo(0,0);},[pathname,hash,key]);return null;}
function Footer(){return <footer className="footer container"><div><Link className="brand-mark" to="/">S<span>.</span></Link><p>Shivank Singh / Engineering portfolio</p></div><div className="inline"><Link to="/recruiter">Recruiter mode</Link><Link to="/admin">Owner access</Link><a href="#top" onClick={e=>{e.preventDefault();window.scrollTo({top:0,behavior:'auto'});}}>Back to top ↑</a></div></footer>;}
export default function App(){const profile=useResource('/profile'),projects=useResource('/projects');const {theme,toggle}=useTheme();return <><a href="#main-content" className="skip-link">Skip to content</a><ScrollManager/><Nav theme={theme} toggle={toggle} projects={projects.data||[]}/><Suspense fallback={<main className="container page" role="status">Loading workspace…</main>}><Routes><Route path="/" element={<Home profile={profile} projects={projects}/>}/><Route path="/projects/:slug" element={<CaseStudy projects={projects}/>}/><Route path="/recruiter" element={<Recruiter profile={profile} projects={projects}/>}/><Route path="/admin" element={<Admin onChange={projects.reload}/>}/><Route path="*" element={<NotFound/>}/></Routes></Suspense><Footer/></>;}
