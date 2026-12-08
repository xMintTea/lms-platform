import { drizzle } from 'drizzle-orm/pglite';
import { PGlite } from '@electric-sql/pglite';
import * as schema from './schema';

export const pgClient = new PGlite('./pglite-data');
export const db = drizzle(pgClient, { schema });
