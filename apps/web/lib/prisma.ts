// Prisma has been replaced by MongoDB
// See lib/mongodb.ts for database connection
import { initDB } from './mongodb';

// Initialize MongoDB on import
initDB().catch(console.error);

export { getDB, getMongoClient } from './mongodb';
