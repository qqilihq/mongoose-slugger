import { MongoMemoryReplSet } from 'mongodb-memory-server-global';
import type { TestProject } from 'vitest/node';

declare module 'vitest' {
  export interface ProvidedContext {
    MONGO_BASE_URI: string;
  }
}

let mongod: MongoMemoryReplSet;

export async function setup(project: TestProject) {
  // a (single node) replica set, as transactions are not available on a standalone server
  mongod = await MongoMemoryReplSet.create({
    replSet: {
      count: 1,
      storageEngine: 'wiredTiger'
    }
  });
  project.provide('MONGO_BASE_URI', mongod.getUri());
}

export async function teardown() {
  if (mongod) {
    await mongod.stop();
    console.log('MongoDB Memory Server stopped');
  }
}
