import {z} from 'zod';
const text=(label,min,max)=>z.string().trim().min(min,`${label} is required`).max(max,`${label} is too long`);
const url=z.union([z.string().url().refine(v=>/^https?:\/\//.test(v),{message:'URL must use HTTP or HTTPS'}),z.null()]);
export const loginSchema=z.object({email:z.string().trim().email().max(254),password:z.string().min(1).max(256)}).strict();
export const contactSchema=z.object({name:text('Name',2,100),email:z.string().trim().email().max(254),subject:text('Subject',3,150),message:text('Message',10,3000)}).strict();
export const projectSchema=z.object({slug:z.string().trim().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/,'Slug must be lowercase URL-safe').max(120),title:text('Title',1,180),summary:text('Summary',1,500),description:text('Description',1,5000),role:text('Role',1,500),stack:z.array(z.string().trim().min(1).max(80)).min(1).max(24).transform(v=>[...new Set(v)]),githubUrl:url,liveUrl:url,featured:z.boolean(),published:z.boolean(),sortOrder:z.number().int().min(0).max(10000)}).strict();
export const messagePatchSchema=z.object({isRead:z.boolean()}).strict();
