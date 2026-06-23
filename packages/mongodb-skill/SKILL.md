---
name: mongodb
description: >
  Full-stack MongoDB integration for web applications. Handles connection management,
  schema design, CRUD operations, indexing, aggregation pipelines, and in-memory
  MongoDB server for development. Use when setting up or working with MongoDB
  databases in any project, migrating from SQLite/Prisma to MongoDB, or needing
  a self-contained database solution that auto-starts without external dependencies.
---

# MongoDB Skill — Database Integration

Provides a complete MongoDB setup that works out of the box with zero configuration.
Uses `mongodb-memory-server` in development and connects to external MongoDB Atlas/production
instances when `MONGODB_URI` is set.

## Quick Start

```typescript
import { getDB, initDB } from '@/lib/mongodb';

// Auto-initializes (starts in-memory server if no external URI)
await initDB();
const db = await getDB();

// Use like any MongoDB driver
const users = db.collection('users');
const user = await users.findOne({ email: 'test@test.com' });
```

## Architecture

```
┌──────────────────────────────────────────────┐
│              MongoDB Connection Manager       │
├──────────────────────────────────────────────┤
│  MONGODB_URI set?                             │
│  ├── Yes → Connect to external MongoDB/A      │
│  └── No  → Start MongoMemoryServer            │
│              └── Auto-downloads mongod binary │
│              └── Creates in-memory instance    │
│              └── WiredTiger storage engine     │
├──────────────────────────────────────────────┤
│  Collections (auto-created)                   │
│  ├── users      (email unique, username unique)│
│  ├── projects   (userId indexed, slug unique) │
│  └── sessions   (sessionToken unique)         │
└──────────────────────────────────────────────┘
```

## Models

### User
```typescript
{
  _id: ObjectId,
  username: string,        // unique
  email: string,           // unique
  password: string,        // bcrypt hashed
  name?: string,
  plan: 'free' | 'pro' | 'business',
  stripeCustomerId?: string,
  aiGenerationsUsed: number,
  createdAt: Date,
  updatedAt: Date
}
```

### Project
```typescript
{
  _id: ObjectId,
  userId: string,
  title: string,
  sceneConfig: string,     // JSON string of 3D scene
  publishedSlug?: string,  // unique
  publishedUrl?: string,
  createdAt: Date,
  updatedAt: Date
}
```

## API Reference

### Connection
```typescript
import { connectDB, getDB, closeDB, initDB } from '@/lib/mongodb';

await initDB();           // One-time init with indexes
const db = await getDB(); // Get current database handle
await closeDB();          // Clean shutdown
```

### Auth (Username/Password)
```typescript
import { 
  createUser,          // username + email + password → AuthUser
  authenticateUser,    // identifier (username/email) + password → AuthUser | null
  getUserById,         // id → AuthUser | null
  updateUserPlan,      // id + plan → void
  incrementAIGenerations // id → void
} from '@/lib/mongodb-auth';
```

### Authentication Flow
1. User creates account → `POST /api/auth/signup`
2. User logs in with username or email → credentials provider
3. NextAuth JWT session with user data
4. Protected routes via `getServerSession(authOptions)`

## Environment Variables

| Variable | Purpose | Default |
|---|---|---|
| `MONGODB_URI` | External MongoDB connection string | In-memory server |
| `MONGODB_DB` | Database name | `forge3d` |
| `NEXTAUTH_SECRET` | JWT signing secret | Required |

## Connection Fallback Logic

```
Startup →
  Try MONGODB_URI →
    Success → Connect to external DB
    Fail → Log warning, start MongoMemoryServer
```

This means the app works **with zero configuration** in development while being
production-ready with `MONGODB_URI`.

## Scripts

- `scripts/migrate-from-prisma.py` — Migrates SQLite/Prisma data to MongoDB
- `scripts/seed-db.py` — Seeds development data

## References

- `references/mongodb-cheatsheet.md` — Common MongoDB operations
- `references/migration-guide.md` — SQLite to MongoDB migration steps
