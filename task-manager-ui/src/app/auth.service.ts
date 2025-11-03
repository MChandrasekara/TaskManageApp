import { Injectable } from '@angular/core';
import { HttpHeaders } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private storageKey = 'taskManagerAuth';
  constructor() {}

  login(username: string, password: string) {
    const token = btoa(`${username}:${password}`);
    localStorage.setItem(this.storageKey, JSON.stringify({ username, token }));
  }

  logout() {
    localStorage.removeItem(this.storageKey);
  }

  getAuthHeaders(): { headers: HttpHeaders } | null {
    const raw = localStorage.getItem(this.storageKey);
    if (!raw) return null;
    const { token } = JSON.parse(raw);
    const headers = new HttpHeaders({
      'Authorization': `Basic ${token}`,
      'Content-Type': 'application/json'
    });
    return { headers };
  }

  isLoggedIn() {
    return !!localStorage.getItem(this.storageKey);
  }
}
