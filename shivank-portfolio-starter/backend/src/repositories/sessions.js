export const createSession=(db,s)=>db.query('INSERT INTO admin_sessions(token_hash,csrf_token,expires_at) VALUES($1,$2,$3)',[s.tokenHash,s.csrfToken,s.expiresAt]);
export const findSession=(db,tokenHash)=>db.query('SELECT id,csrf_token AS "csrfToken",expires_at AS "expiresAt" FROM admin_sessions WHERE token_hash=$1 AND revoked_at IS NULL AND expires_at>now()',[tokenHash]).then(r=>r.rows[0]);
export const revokeSession=(db,tokenHash)=>db.query('UPDATE admin_sessions SET revoked_at=now() WHERE token_hash=$1 AND revoked_at IS NULL',[tokenHash]);
export const cleanSessions=db=>db.query('DELETE FROM admin_sessions WHERE expires_at<now() OR revoked_at IS NOT NULL AND revoked_at<now()-interval \'7 days\'');
