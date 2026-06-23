// Lightweight JSON file store — fallback when MongoDB isn't available
// In production, set MONGODB_URI to use real MongoDB
// This fallback uses flat files for development/testing

import fs from 'fs';
import path from 'path';

const DATA_DIR = process.env.DATA_DIR || path.join(process.cwd(), '.data');
let collections: Record<string, any[]> = {};
let loaded = false;

function ensureDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function loadCollection(name: string): any[] {
  const filePath = path.join(DATA_DIR, `${name}.json`);
  if (fs.existsSync(filePath)) {
    try {
      return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
    } catch { return []; }
  }
  return [];
}

function saveCollection(name: string) {
  ensureDir();
  fs.writeFileSync(path.join(DATA_DIR, `${name}.json`), JSON.stringify(collections[name] || [], null, 2));
}


class Cursor {
  private data: any[];
  private fields?: Record<string, number>;
  private sortKey?: string;
  private sortDir: number = 1;

  constructor(data: any[]) { this.data = data; }

  project(fields: Record<string, number>): this {
    this.fields = fields;
    return this;
  }

  sort(sortObj: Record<string, number>): this {
    const [key, dir] = Object.entries(sortObj)[0];
    this.sortKey = key;
    this.sortDir = dir;
    return this;
  }

  limit(n: number): this {
    this.data = this.data.slice(0, n);
    return this;
  }

  skip(n: number): this {
    this.data = this.data.slice(n);
    return this;
  }

  toArray(): any[] {
    let result = [...this.data];
    // Sort
    if (this.sortKey) {
      result.sort((a, b) => {
        if (a[this.sortKey!] < b[this.sortKey!]) return -this.sortDir;
        if (a[this.sortKey!] > b[this.sortKey!]) return this.sortDir;
        return 0;
      });
    }
    // Project
    if (this.fields) {
      result = result.map(item => {
        const projected: Record<string, any> = {};
        for (const key of Object.keys(this.fields!)) {
          if (item[key] !== undefined) projected[key] = item[key];
        }
        return projected;
      });
    }
    return result;
  }
}


export class FileDB {
  private name: string;

  constructor(name: string) {
    this.name = name;
    if (!collections[name]) {
      collections[name] = loadCollection(name);
    }
  }

  find(query: Record<string, any> = {}): Cursor {
    const items = collections[this.name] || [];
    let filtered = Object.keys(query).length === 0 ? [...items] : items.filter(item => this.matches(item, query));
    return new Cursor(filtered);
  }

  async findOne(query: Record<string, any>): Promise<any | null> {
    const items = collections[this.name] || [];
    return items.find(item => this.matches(item, query)) || null;
  }

  async insertOne(doc: any): Promise<{ insertedId: string }> {
    const id = doc._id || `id_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
    doc._id = id;
    collections[this.name] = collections[this.name] || [];
    collections[this.name].push(doc);
    saveCollection(this.name);
    return { insertedId: id };
  }

  async updateOne(query: Record<string, any>, update: Record<string, any>): Promise<void> {
    const items = collections[this.name] || [];
    const idx = items.findIndex(item => this.matches(item, query));
    if (idx !== -1) {
      if (update.$set) {
        Object.assign(items[idx], update.$set);
      } else if (update.$inc) {
        for (const [key, val] of Object.entries(update.$inc)) {
          items[idx][key] = (items[idx][key] || 0) + (val as number);
        }
      } else {
        Object.assign(items[idx], update);
      }
      saveCollection(this.name);
    }
  }

  async deleteOne(query: Record<string, any>): Promise<void> {
    const items = collections[this.name] || [];
    const idx = items.findIndex(item => this.matches(item, query));
    if (idx !== -1) {
      items.splice(idx, 1);
      saveCollection(this.name);
    }
  }

  async countDocuments(query: Record<string, any> = {}): Promise<number> {
    return (await this.find(query)).length;
  }

  async createIndex(field: string, options?: any): Promise<void> {
    // No-op for file-based store
  }

  async distinct(field: string): Promise<any[]> {
    const items = collections[this.name] || [];
    return [...new Set(items.map(i => i[field]).filter(Boolean))];
  }

  async aggregate(pipeline: any[]): Promise<any[]> {
    let items = [...(collections[this.name] || [])];
    for (const stage of pipeline) {
      if (stage.$group) {
        const groups: Record<string, any> = {};
        for (const item of items) {
          const key = stage.$group._id instanceof Object 
            ? Object.entries(stage.$group._id).map(([k, v]) => `${k}:${item[v as string]}`).join('|')
            : item[stage.$group._id as string];
          if (!groups[key]) groups[key] = { _id: key, ...Object.fromEntries(
            Object.entries(stage.$group).filter(([k]) => k !== '_id').map(([k, v]) => [k, 0])
          )};
          for (const [key, val] of Object.entries(stage.$group)) {
            if (key === '_id') continue;
            if ((val as any).$sum) groups[key][key] += 1;
            if ((val as any).$first) groups[key][key] = item[(val as any).$first as string];
          }
        }
        items = Object.values(groups);
      }
      if (stage.$sort) {
        const [key, dir] = Object.entries(stage.$sort)[0];
        items.sort((a: any, b: any) => (a[key] < b[key] ? -1 : 1) * (dir as number));
      }
      if (stage.$limit) items = items.slice(0, stage.$limit);
    }
    return items;
  }

  async project(fields: Record<string, number>): Promise<any[]> {
    const items = collections[this.name] || [];
    return items.map(item => {
      const result: Record<string, any> = {};
      for (const [key] of Object.entries(fields)) {
        if (item[key] !== undefined) result[key] = item[key];
      }
      return result;
    });
  }

  async sort(sortObj: Record<string, number>): Promise<any[]> {
    const items = [...(collections[this.name] || [])];
    const [key, dir] = Object.entries(sortObj)[0];
    items.sort((a, b) => (a[key] < b[key] ? -1 : a[key] > b[key] ? 1 : 0) * dir);
    return items;
  }

  toArray(): any[] {
    return [...(collections[this.name] || [])];
  }

  private matches(item: any, query: Record<string, any>): boolean {
    for (const [key, val] of Object.entries(query)) {
      if (key === '$or') {
        if (!(val as any[]).some(sub => this.matches(item, sub))) return false;
        continue;
      }
      if (key === '$and') {
        if (!(val as any[]).every(sub => this.matches(item, sub))) return false;
        continue;
      }
      if (typeof val === 'object' && val !== null && '$regex' in val) {
        const regex = new RegExp(val.$regex, val.$options || '');
        if (!regex.test(String(item[key]))) return false;
        continue;
      }
      if (item[key] !== val) return false;
    }
    return true;
  }
}


// Cursor class for method chaining (compatible with MongoDB cursor API)