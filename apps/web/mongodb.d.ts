// Type declarations for externalized mongodb module
declare module 'mongodb' {
  export class MongoClient {
    constructor(uri: string);
    connect(): Promise<MongoClient>;
    close(): Promise<void>;
    db(name?: string): any;
    static connect(uri: string): Promise<MongoClient>;
  }
  export class ObjectId {
    constructor(id?: string);
    toString(): string;
  }
  export type Collection<T = any> = any;
}

declare module 'mongodb-memory-server' {
  export class MongoMemoryServer {
    static create(options?: any): Promise<MongoMemoryServer>;
    getUri(): string;
    stop(): Promise<void>;
  }
}
