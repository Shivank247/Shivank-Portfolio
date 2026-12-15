import dotenv from 'dotenv';
import pg from 'pg';
import { fileURLToPath } from 'node:url';
dotenv.config({path:fileURLToPath(new URL('../../backend/.env',import.meta.url))});
if (!process.env.DATABASE_URL) throw new Error('Set DATABASE_URL in backend/.env');
export const pool = new pg.Pool({connectionString:process.env.DATABASE_URL});
