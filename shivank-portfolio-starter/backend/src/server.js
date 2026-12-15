import 'dotenv/config';
import { app } from './app.js';
if (!process.env.DATABASE_URL) throw new Error('Set DATABASE_URL in backend/.env');
app.listen(Number(process.env.PORT || 5000),()=>console.log('Portfolio API listening'));
