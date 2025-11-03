import { Component, Input, Output, EventEmitter, OnChanges, SimpleChanges } from '@angular/core';
import { TaskItem, TaskService } from './task.service';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-task-form',
  template: `
  <div class="task-form">
    <h3>{{ task?.id ? 'Edit Task' : 'Add Task' }}</h3>
    <form #f="ngForm" (ngSubmit)="save(f)">
      <input name="title" [(ngModel)]="model.title" placeholder="Title" required maxlength="200" />
      <textarea name="description" [(ngModel)]="model.description" placeholder="Description"></textarea>
      <input type="date" name="dueDate" [(ngModel)]="model.dueDate" />
      <label>
        <input type="checkbox" name="isCompleted" [(ngModel)]="model.isCompleted" />
        Completed
      </label>

      <button type="submit">{{ task?.id ? 'Update' : 'Create' }}</button>
      <button type="button" (click)="clear()">Clear</button>
    </form>
    <p *ngIf="message">{{ message }}</p>
  </div>
  `
})
export class TaskFormComponent implements OnChanges {
  @Input() task?: TaskItem;
  @Output() saved = new EventEmitter<void>();
  model: TaskItem = { title: '', description: '', isCompleted: false };
  message?: string;

  constructor(private svc: TaskService) {}

  ngOnChanges(changes: SimpleChanges) {
    if (this.task) this.model = { ...this.task };
    else this.clear();
  }

  save(form: NgForm) {
    if (this.model.id) {
      this.svc.update(this.model).subscribe(() => { this.message = 'Updated'; this.saved.emit(); });
    } else {
      this.svc.create(this.model).subscribe(() => { this.message = 'Created'; this.saved.emit(); });
    }
  }

  clear() {
    this.model = { title: '', description: '', isCompleted: false };
    this.message = undefined;
  }
}
