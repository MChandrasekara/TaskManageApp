import { Component, EventEmitter, Output } from '@angular/core';
import { AuthService } from './auth.service';

@Component({
  selector: 'app-login',
  template: `
  <div class="login">
    <h2>Login</h2>
    <form (ngSubmit)="submit()">
      <input [(ngModel)]="username" name="username" placeholder="Username" required />
      <input [(ngModel)]="password" name="password" placeholder="Password" type="password" required />
      <button type="submit">Login</button>
    </form>
    <p *ngIf="error">{{ error }}</p>
  </div>
  `
})
export class LoginComponent {
  @Output() onLogin = new EventEmitter<void>();
  username = '';
  password = '';
  error?: string;
  constructor(private auth: AuthService) {}

  submit() {
    this.auth.login(this.username, this.password);
    this.onLogin.emit();
  }
}
