import { Component, EventEmitter, Output, OnInit } from '@angular/core';
import { TaskService, TaskItem } from './task.service';

@Component({
  selector: 'app-task-list',
  template: `
  <div class="task-list">
    <div class="controls">
      <input [(ngModel)]="q" placeholder="Search..." (input)="load()" />
      <select [(ngModel)]="sortBy" (change)="load()">
        <option value="">Sort</option>
        <option value="title">Title</option>
        <option value="createdat">Created</option>
        <option value="duedate">Due Date</option>
      </select>
      <button (click)="toggleAsc()">{{ asc ? 'Asc' : 'Desc' }}</button>
    </div>

    <ul>
      <li *ngFor="let t of tasks">
        <input type="checkbox" [checked]="t.isCompleted" (change)="toggleComplete(t)" />
        <span [class.completed]="t.isCompleted">{{ t.title }}</span>
        <button (click)="edit(t)">Edit</button>
        <button (click)="remove(t)">Delete</button>
      </li>
    </ul>
  </div>
  `
})
export class TaskListComponent implements OnInit {
  tasks: TaskItem[] = [];
  q = '';
  sortBy = 'createdat';
  asc = true;

  @Output() editTask = new EventEmitter<TaskItem>();

  constructor(private svc: TaskService) {}

  ngOnInit() { this.load(); }

  load() {
    this.svc.getAll(this.q, this.sortBy, this.asc).subscribe(r => this.tasks = r);
  }

  toggleAsc() { this.asc = !this.asc; this.load(); }

  edit(t: TaskItem) { this.editTask.emit(t); }

  remove(t: TaskItem) {
    if (!confirm('Delete task?')) return;
    this.svc.delete(t.id!).subscribe(() => this.load());
  }

  toggleComplete(t: TaskItem) {
    t.isCompleted = !t.isCompleted;
    this.svc.update(t).subscribe(() => this.load());
  }
}
