import type { ContactMessage, ID, Project, Service, Skill, WithTimestamps } from "@/types";
import { projectsSeed, skillsSeed, servicesSeed } from "@/data/seed";

/**
 * A tiny in-memory "database".
 * GENERICS: Collection<T> works for projects, skills, messages... anything with an `id`.
 * (Data resets when the server restarts — it is only a demo database.)
 */
export class Collection<T extends { id: ID }> {
  private items: T[];

  constructor(initial: T[] = []) {
    this.items = [...initial];
  }

  findAll(): T[] {
    return [...this.items];
  }

  // FUNCTION with a return type that may be undefined
  findById(id: ID): T | undefined {
    return this.items.find((item) => String(item.id) === String(id));
  }

  // Generic filter: pass any condition
  where(predicate: (item: T) => boolean): T[] {
    return this.items.filter(predicate);
  }

  insert(item: T): T {
    this.items.unshift(item);
    return item;
  }

  count(): number {
    return this.items.length;
  }
}

const now = new Date().toISOString();

// Add timestamps to every seed record (INTERSECTION type: T & Timestamps)
function withTimestamps<T>(rows: T[]): WithTimestamps<T>[] {
  return rows.map((row) => ({ ...row, createdAt: now }));
}

// Keep one instance alive between hot reloads in dev
const globalForDb = globalThis as unknown as {
  // TYPE ASSERTION: tell TS what we store on globalThis
  __db?: {
    projects: Collection<WithTimestamps<Project>>;
    skills: Collection<Skill>;
    services: Collection<Service>;
    messages: Collection<ContactMessage>;
  };
};

export const db =
  globalForDb.__db ??
  (globalForDb.__db = {
    projects: new Collection(withTimestamps(projectsSeed)),
    skills: new Collection(skillsSeed),
    services: new Collection(servicesSeed),
    messages: new Collection<ContactMessage>(),
  });
