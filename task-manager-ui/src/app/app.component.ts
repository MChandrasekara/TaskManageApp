import { Component } from '@angular/core';
import { AuthService } from './auth.service';
import { TaskItem } from './task.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html'
})
export class AppComponent {
  selectedTask?: TaskItem;
  constructor(public auth: AuthService) {}

  onEdit(task: TaskItem) { this.selectedTask = task; }
  onSaved() { this.selectedTask = undefined; }
  onLoggedIn() {}
  logout() { this.auth.logout(); window.location.reload(); }
}
