import 'dotenv/config';
import {createApp} from './app.js';
import {config} from './config/env.js';
import {createPool} from './config/db.js';
const settings=config();const db=createPool(settings.databaseUrl);const server=createApp({db,settings}).listen(settings.port,()=>console.log(`Portfolio API listening on ${settings.port}`));
const stop=()=>server.close(async()=>{await db.end();process.exit(0);});process.once('SIGINT',stop);process.once('SIGTERM',stop);
