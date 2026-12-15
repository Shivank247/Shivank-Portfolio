const fields='slug,title,summary,description,role,stack,github_url AS "githubUrl",live_url AS "liveUrl",featured';
const adminFields=`${fields},published,sort_order AS "sortOrder",created_at AS "createdAt",updated_at AS "updatedAt"`;
export const publicProjects=db=>db.query(`SELECT ${fields} FROM projects WHERE published=true ORDER BY sort_order,slug`).then(r=>r.rows);
export const publicProject=(db,slug)=>db.query(`SELECT ${fields} FROM projects WHERE slug=$1 AND published=true`,[slug]).then(r=>r.rows[0]);
export const adminProjects=db=>db.query(`SELECT ${adminFields} FROM projects ORDER BY sort_order,slug`).then(r=>r.rows);
export const createProject=(db,p)=>db.query(`INSERT INTO projects(slug,title,summary,description,role,stack,github_url,live_url,featured,published,sort_order) VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11) RETURNING ${adminFields}`,[p.slug,p.title,p.summary,p.description,p.role,p.stack,p.githubUrl,p.liveUrl,p.featured,p.published,p.sortOrder]).then(r=>r.rows[0]);
export const updateProject=(db,slug,p)=>db.query(`UPDATE projects SET title=$2,summary=$3,description=$4,role=$5,stack=$6,github_url=$7,live_url=$8,featured=$9,published=$10,sort_order=$11,updated_at=now() WHERE slug=$1 RETURNING ${adminFields}`,[slug,p.title,p.summary,p.description,p.role,p.stack,p.githubUrl,p.liveUrl,p.featured,p.published,p.sortOrder]).then(r=>r.rows[0]);
export const deleteProject=(db,slug)=>db.query('DELETE FROM projects WHERE slug=$1',[slug]).then(r=>r.rowCount);
