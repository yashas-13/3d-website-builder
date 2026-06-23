// MongoDB-based Auth with Username + Password
import bcrypt from 'bcryptjs';
import { getDB, getObjectId } from './mongodb';

export interface AuthUser {
  id: string;
  username: string;
  email: string;
  name: string | null;
  plan: string;
}

export async function createUser(username: string, email: string, password: string): Promise<AuthUser> {
  const db = await getDB();
  const users = db.collection('users');
  
  // Check if username or email exists
  const existing = await users.findOne({ $or: [{ email }, { username }] });
  if (existing) {
    if (existing.username === username) throw new Error('Username already taken');
    if (existing.email === email) throw new Error('Email already registered');
  }
  
  const hashedPassword = await bcrypt.hash(password, 12);
  
  const result = await users.insertOne({
    username,
    email,
    password: hashedPassword,
    name: username,
    plan: 'free',
    aiGenerationsUsed: 0,
    createdAt: new Date(),
    updatedAt: new Date(),
  });

  return {
    id: result.insertedId.toString(),
    username,
    email,
    name: username,
    plan: 'free',
  };
}

export async function authenticateUser(identifier: string, password: string): Promise<AuthUser | null> {
  const db = await getDB();
  const users = db.collection('users');
  
  // Find by username OR email
  const user = await users.findOne({
    $or: [{ username: identifier }, { email: identifier }],
  });
  
  if (!user) return null;
  
  const valid = await bcrypt.compare(password, user.password);
  if (!valid) return null;
  
  return {
    id: user._id!.toString(),
    username: user.username,
    email: user.email,
    name: user.name || user.username,
    plan: user.plan,
  };
}

export async function getUserById(id: string): Promise<AuthUser | null> {
  const db = await getDB();
  const users = db.collection('users');
  
  const user = await users.findOne({ _id: await getObjectId(id) });
  if (!user) return null;
  
  return {
    id: user._id!.toString(),
    username: user.username,
    email: user.email,
    name: user.name || user.username,
    plan: user.plan,
  };
}

export async function updateUserPlan(id: string, plan: string): Promise<void> {
  const db = await getDB();
  const users = db.collection('users');
  
  await users.updateOne(
    { _id: await getObjectId(id) },
    { $set: { plan, updatedAt: new Date() } }
  );
}

export async function incrementAIGenerations(id: string): Promise<void> {
  const db = await getDB();
  const users = db.collection('users');
  
  await users.updateOne(
    { _id: await getObjectId(id) },
    { $inc: { aiGenerationsUsed: 1 }, $set: { updatedAt: new Date() } }
  );
}
