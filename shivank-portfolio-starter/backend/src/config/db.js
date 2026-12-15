import pg from 'pg';
export function createPool(connectionString){const isLocal=/localhost|127\.0\.0\.1/.test(connectionString);return new pg.Pool({connectionString,ssl:isLocal?false:{rejectUnauthorized:true},max:10,idleTimeoutMillis:30_000});}
