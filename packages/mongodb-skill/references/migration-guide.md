# SQLite/Prisma → MongoDB Migration Guide

## Steps

### 1. Install MongoDB
```bash
pnpm add mongodb-memory-server mongoose
pnpm approve-builds mongodb-memory-server
```

### 2. Update Connection
Replace `lib/prisma.ts` with `lib/mongodb.ts`:
- Auto-starts in-memory MongoDB if `MONGODB_URI` is empty
- Connects to external MongoDB if `MONGODB_URI` is set

### 3. Update Models
Replace Prisma schema with MongoDB collections:
- `User` → `users` collection
- `Project` → `projects` collection
- `Session` → `sessions` collection

### 4. Update Queries
Replace Prisma queries with MongoDB driver queries:
```typescript
// Before (Prisma)
const user = await prisma.user.findUnique({ where: { email } });

// After (MongoDB)
const db = await getDB();
const user = await db.collection('users').findOne({ email });
```

### 5. Auth Changes
Replace `@auth/prisma-adapter` with custom MongoDB auth:
- `createUser(username, email, password)` → creates user with bcrypt password
- `authenticateUser(identifier, password)` → finds by username or email
- JWT sessions instead of database sessions

### 6. Migration Existing Data
```bash
python3 scripts/migrate-from-prisma.py path/to/dev.db
```
