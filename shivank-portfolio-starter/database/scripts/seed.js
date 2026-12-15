import {pool} from './db.js';
import {readFile} from 'node:fs/promises';
const rows=JSON.parse(await readFile(new URL('../seeds/projects.json',import.meta.url),'utf8'));
const client=await pool.connect();try{await client.query('BEGIN');for(const p of rows) await client.query(`INSERT INTO projects(slug,title,summary,description,role,stack,github_url,live_url,featured,published,sort_order) VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9,true,$10) ON CONFLICT(slug) DO NOTHING`,[p.slug,p.title,p.summary,p.description,p.role,p.stack,p.githubUrl,p.liveUrl,p.featured,p.sortOrder]);await client.query('COMMIT');console.log('Project seeds inserted (existing records preserved)');}catch(e){await client.query('ROLLBACK');throw e;}finally{client.release();await pool.end();}
