export class HttpError extends Error{constructor(status,message){super(message);this.status=status;}}
export const asyncRoute=fn=>(req,res,next)=>Promise.resolve(fn(req,res,next)).catch(next);
export function validationError(error){return new HttpError(400,error.issues?.[0]?.message||'Invalid request');}
