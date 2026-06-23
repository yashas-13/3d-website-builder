# MongoDB Cheatsheet

## Common Operations

### Connect
```typescript
import { getDB } from '@/lib/mongodb';
const db = await getDB();
```

### Create
```typescript
const result = await db.collection('users').insertOne({ username: 'test', email: 'test@test.com' });
console.log('Inserted ID:', result.insertedId);
```

### Read
```typescript
// Find one
const user = await db.collection('users').findOne({ email: 'test@test.com' });

// Find many with projection and sort
const projects = await db.collection('projects')
  .find({ userId: 'abc123' })
  .project({ title: 1, createdAt: 1 })
  .sort({ createdAt: -1 })
  .toArray();
```

### Update
```typescript
await db.collection('users').updateOne(
  { _id: new ObjectId(id) },
  { $set: { plan: 'pro' }, $inc: { aiGenerationsUsed: 1 } }
);
```

### Delete
```typescript
await db.collection('projects').deleteOne({ _id: new ObjectId(id), userId: 'abc123' });
```

### Aggregation
```typescript
const stats = await db.collection('projects').aggregate([
  { $group: { _id: '$userId', count: { $sum: 1 } } },
  { $sort: { count: -1 } },
]).toArray();
```

### Indexes
```typescript
await db.collection('users').createIndex({ email: 1 }, { unique: true });
await db.collection('users').createIndex({ username: 1 }, { unique: true });
await db.collection('projects').createIndex({ userId: 1 });
```

### ObjectId
```typescript
import { ObjectId } from 'mongodb';
const doc = await db.collection('users').findOne({ _id: new ObjectId('...') });
```
