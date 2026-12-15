const base = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');
export class ApiError extends Error { constructor(message,status){super(message);this.status=status;} }
export async function api(path, {body, headers, ...options} = {}) {
  const response = await fetch(`${base}/api${path}`, {credentials:'include', ...options, headers:{Accept:'application/json', ...(body !== undefined ? {'Content-Type':'application/json'} : {}), ...headers}, ...(body !== undefined ? {body:JSON.stringify(body)} : {})});
  if(response.status===204) return null;
  const data = await response.json().catch(()=>null);
  if(!response.ok) throw new ApiError(typeof data?.error==='string' ? data.error : `Request failed (${response.status})`,response.status);
  if(data===null) throw new ApiError('Unexpected API response',response.status);
  return data;
}
export function readableError(e){return e?.status===404||e?.status===501?'This endpoint is not available yet.':e?.status===429?'Too many requests. Please try again later.':e?.status===401?'Authentication required.':e?.status===403?'Access denied.':e?.status>=500?'Server unavailable. Please try again.':e?.message==='Failed to fetch'?'Cannot reach the API. Check your connection.':e?.message||'Something went wrong.';}
