// src/app/core/services/user.service.ts
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { User } from 'src/app/state/store/user/user.models';

const USERS_KEY = 'sv_users';

@Injectable({
  providedIn: 'root'
})
export class UsersService {
  private usersSubject: BehaviorSubject<User[]>;
  public users$: Observable<User[]>;

  constructor() {
    const initial = this.loadUsers();
    this.usersSubject = new BehaviorSubject<User[]>(initial);
    this.users$ = this.usersSubject.asObservable();
  }

  private loadUsers(): User[] {
    try {
      const raw = localStorage.getItem(USERS_KEY) || '[]';
      const parsed = JSON.parse(raw) as any[] | null;

      const normalized: User[] = (parsed || []).map((p: any): User => {
        const id = String(p?.id ?? '');
        const name = p?.name ?? p?.fullName ?? p?.displayName ?? '';
        const email = p?.email ?? '';
        const roleValue = typeof p?.role === 'string' ? p.role.toLowerCase() : '';
        const role: 'admin' | 'user' = roleValue === 'admin' ? 'admin' : 'user';
        return { id, name, email, role };
      });

      return normalized;
    } catch {
      return [];
    }
  }

  private saveUsers(users: User[]): void {
    const toSave = users.map(u => ({
      id: String(u.id),
      name: u.name ?? '',
      email: u.email ?? '',
      role: u.role === 'admin' ? 'admin' : 'user'
    }));
    localStorage.setItem(USERS_KEY, JSON.stringify(toSave));
    this.usersSubject.next(toSave as User[]);
  }

  getUsers(): Observable<User[]> {
    return this.users$;
  }

  getSnapshot(): User[] {
    return this.usersSubject.value ?? [];
  }

  toggleAdmin(id: string): void {
    const updated = this.getSnapshot().map((u): User => {
      if (u.id !== id) return u;
      const newRole: 'admin' | 'user' = u.role === 'admin' ? 'user' : 'admin';
      return { ...u, role: newRole };
    }) as User[];
    this.saveUsers(updated);
  }

  deleteUser(id: string): void {
    const updated = this.getSnapshot().filter(u => u.id !== id) as User[];
    this.saveUsers(updated);
  }

  addOrUpdateUser(u: User): void {
    const users = [...this.getSnapshot()];
    const idx = users.findIndex(x => x.id === u.id);
    if (idx === -1) {
      users.unshift(u);
    } else {
      users[idx] = { ...users[idx], ...u };
    }
    this.saveUsers(users as User[]);
  }
}
