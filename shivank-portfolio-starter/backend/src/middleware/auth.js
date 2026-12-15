import {hashToken,cookieName} from '../services/session.js';
import {findSession} from '../repositories/sessions.js';
import {HttpError} from '../utils/http.js';
export const originGuard=origin=>(req,res,next)=>{if(['POST','PATCH','DELETE'].includes(req.method)&&req.get('Origin')!==origin)return next(new HttpError(403,'Untrusted request origin'));next();};
export const requireAuth=(db,secret)=>async(req,res,next)=>{try{const token=req.cookies?.[cookieName];if(!token)throw new HttpError(401,'Authentication required.');const session=await findSession(db,hashToken(token,secret));if(!session)throw new HttpError(401,'Authentication required.');req.session=session;req.sessionToken=token;next();}catch(e){next(e);}};
export const requireCsrf=(req,res,next)=>req.get('X-CSRF-Token')===req.session?.csrfToken?next():next(new HttpError(403,'Invalid CSRF token'));
