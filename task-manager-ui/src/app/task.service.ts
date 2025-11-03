import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { AuthService } from './auth.service';
import { Observable } from 'rxjs';

export interface TaskItem {
  id?: number;
  title: string;
  description?: string;
  isCompleted?: boolean;
  createdAt?: string;
  dueDate?: string | null;
}

@Injectable({ providedIn: 'root' })
export class TaskService {
  private base = 'http://localhost:62185/api/tasks';

  constructor(private http: HttpClient, private auth: AuthService) {}

  getAll(q?: string, sortBy?: string, asc: boolean = true): Observable<TaskItem[]> {
    let url = this.base + '?';
    if (q) url += `q=${encodeURIComponent(q)}&`;
    if (sortBy) url += `sortBy=${sortBy}&asc=${asc}&`;
    return this.http.get<TaskItem[]>(url, this.auth.getAuthHeaders()!);
  }

  get(id: number) { return this.http.get<TaskItem>(`${this.base}/${id}`, this.auth.getAuthHeaders()!); }
  create(item: TaskItem) { return this.http.post<TaskItem>(this.base, item, this.auth.getAuthHeaders()!); }
  update(item: TaskItem) { return this.http.put(`${this.base}/${item.id}`, item, this.auth.getAuthHeaders()!); }
  delete(id: number) { return this.http.delete(`${this.base}/${id}`, this.auth.getAuthHeaders()!); }
}
