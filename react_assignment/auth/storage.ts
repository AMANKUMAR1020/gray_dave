// auth/storage.ts
import { User } from './types';

export interface UserStore {
  findByEmail(email: string): Promise<User | null>;
  findByProvider(providerId: string, provider: User['provider']): Promise<User | null>;
  findById(id: string): Promise<User | null>;
  create(user: User): Promise<User>;
  update(id: string, patch: Partial<User>): Promise<User>;
}

// In-memory store — swap for DB (Postgres, Mongo, etc.) in production
export class MemoryUserStore implements UserStore {
  private users = new Map<string, User>();

  async findByEmail(email: string) {
    return [...this.users.values()].find(u => u.email === email) ?? null;
  }
  async findByProvider(providerId: string, provider: User['provider']) {
    return [...this.users.values()].find(
      u => u.provider === provider && u.providerId === providerId
    ) ?? null;
  }
  async findById(id: string) {
    return this.users.get(id) ?? null;
  }
  async create(user: User) {
    this.users.set(user.id, user);
    return user;
  }
  async update(id: string, patch: Partial<User>) {
    const u = this.users.get(id);
    if (!u) throw new Error('User not found');
    const updated = { ...u, ...patch, updatedAt: new Date() };
    this.users.set(id, updated);
    return updated;
  }
}