import {ArrowUpRight,RefreshCw} from 'lucide-react';
import {safeUrl} from '../lib/content.js';
export function External({href,children,className='button secondary'}){const url=safeUrl(href);return url?<a className={className} href={url} target="_blank" rel="noopener noreferrer">{children}<ArrowUpRight size={16} aria-hidden="true"/></a>:null;}
export function SectionTitle({number,kicker,title,children}){return <div className="section-title"><span className="eyebrow">{number} / {kicker}</span><h2>{title}</h2>{children&&<p>{children}</p>}</div>;}
export function ResourceState({resource,empty=false,children}){if(resource.loading)return <div className="state" role="status"><span className="loading-dot"/> Loading content…</div>;if(resource.error)return <div className="state" role="alert"><p>{resource.error}</p><button className="button secondary" onClick={resource.reload}><RefreshCw size={16}/> Try again</button></div>;if(empty)return <div className="state">No matching content.</div>;return children;}
export function TechTags({stack=[]}){return <div className="tags">{stack.map(t=><span key={t}>{t}</span>)}</div>;}
