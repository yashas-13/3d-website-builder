// MongoDB Connection Manager
// Uses MongoDB when MONGODB_URI is set, otherwise falls back to file-based store
// For production: set MONGODB_URI to your MongoDB connection string

import { FileDB } from './file-db';

let mongoMode = false;
let client: any = null;
let mongod: any = null;
let initialized = false;

export async function getMongoClient() {
  if (client) return client;

  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.log('[DB] No MONGODB_URI set, using file-based store');
    mongoMode = false;
    return null;
  }

  try {
    const { MongoClient } = await import('mongodb');
    client = new MongoClient(uri);
    await client.connect();
    console.log('[DB] Connected to MongoDB at:', uri.slice(0, 30) + '...');
    mongoMode = true;
    return client;
  } catch (e) {
    console.log('[DB] MongoDB connection failed, using file-based store:', e);
    mongoMode = false;
    return null;
  }
}

export async function getDB() {
  const c = await getMongoClient();
  if (c) {
    return c.db(process.env.MONGODB_DB || 'forge3d');
  }
  // File-based fallback — returns a proxy that mimics MongoDB collection API
  return {
    collection: (name: string) => new FileDB(name),
  };
}

export async function initDB() {
  if (initialized) return;
  
  if (process.env.MONGODB_URI) {
    await getMongoClient();
  }
  
  // Initialize file-based store collections
  if (!mongoMode) {
    ['users', 'projects', 'sessions'].forEach(name => {
      new FileDB(name);
    });
    console.log('[DB] File-based store ready');
  }
  
  initialized = true;
}

export async function closeDB() {
  if (client) await client.close();
}

export async function getObjectId(id: string) {
  return id; // FileDB uses string IDs directly
}

export function isMongoDB() {
  return mongoMode;
}
