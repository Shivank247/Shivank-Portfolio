import crypto from 'node:crypto';
export const cookieName='portfolio_session';
export const hashToken=(token,secret)=>crypto.createHmac('sha256',secret).update(token).digest('hex');
export function newSession(secret,ttlHours){const token=crypto.randomBytes(32).toString('base64url');return {token,tokenHash:hashToken(token,secret),csrfToken:crypto.randomBytes(32).toString('base64url'),expiresAt:new Date(Date.now()+ttlHours*3600_000)};}
export const cookieOptions=production=>({httpOnly:true,secure:production,sameSite:'lax',path:'/',maxAge:24*3600*1000});
