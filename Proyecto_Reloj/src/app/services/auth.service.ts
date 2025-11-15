import { Injectable, signal, Signal } from '@angular/core';
import { Router } from '@angular/router';

export interface UserRecord {
  username: string;
  password: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private _currentUser = signal<UserRecord | null>(null);
  readonly currentUser: Signal<UserRecord | null> = this._currentUser;

  constructor(private router: Router) {
    const raw = localStorage.getItem('pr_current_user');
    if (raw) {
      try { this._currentUser.set(JSON.parse(raw)); } catch {}
    }
    // Ensure there's at least one user for first-run convenience
    const users = this.getUsers();
    if (users.length === 0) {
      const defaultUser: UserRecord = { username: 'admin', password: 'admin' };
      users.push(defaultUser);
      localStorage.setItem('pr_users', JSON.stringify(users));
    }
  }

  register(username: string, password: string): boolean {
    const users = this.getUsers();
    if (users.find((u) => u.username === username)) return false;
    users.push({ username, password });
    localStorage.setItem('pr_users', JSON.stringify(users));
    this.login(username, password);
    return true;
  }

  login(username: string, password: string): boolean {
    const users = this.getUsers();
    const found = users.find((u) => u.username === username && u.password === password);
    if (!found) return false;
    this._currentUser.set(found);
    localStorage.setItem('pr_current_user', JSON.stringify(found));
    return true;
  }

  logout() {
    this._currentUser.set(null);
    localStorage.removeItem('pr_current_user');
    this.router.navigate(['/login']);
  }

  isAuthenticated(): boolean {
    return !!this._currentUser();
  }

  private getUsers(): UserRecord[] {
    const raw = localStorage.getItem('pr_users');
    if (!raw) return [];
    try { return JSON.parse(raw) as UserRecord[]; } catch { return []; }
  }
}
