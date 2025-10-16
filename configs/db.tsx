import { drizzle } from 'drizzle-orm/neon-http';
import { neon } from '@neondatabase/serverless';
import type { NeonHttpDatabase } from 'drizzle-orm/neon-http';

// Check if database connection string exists and is valid
const connectionString = process.env.NEXT_PUBLIC_NEON_DB_CONNECTION_STRING;

let db: NeonHttpDatabase<any> | null = null;

if (!connectionString || connectionString.includes('your_') || connectionString.includes('username:password')) {
    console.warn('NEXT_PUBLIC_NEON_DB_CONNECTION_STRING is not properly configured. Using mock data mode.');
} else {
    try {
        const sql = neon(connectionString);
        db = drizzle(sql);
    } catch (error) {
        console.warn('Invalid database connection string. Using mock data mode.');
    }
}

export { db };