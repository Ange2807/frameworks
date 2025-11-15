import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  standalone: true,
  selector: 'app-register',
  imports: [CommonModule, FormsModule],
  template: `
    <div class="auth">
      <h3>Registrarse</h3>
      <form (ngSubmit)="submit()">
        <label>Usuario <input [(ngModel)]="username" name="username" required /></label>
        <label>Contraseña <input type="password" [(ngModel)]="password" name="password" required /></label>
        <button type="submit">Crear cuenta</button>
      </form>
      <p class="error" *ngIf="error">{{ error }}</p>
    </div>
  `,
  styles: [
    `.auth{max-width:420px;margin:60px auto;padding:16px;border-radius:8px} label{display:block;margin:8px 0} .error{color:#b00}`,
  ],
})
export class Register {
  username = '';
  password = '';
  error = '';

  constructor(private auth: AuthService, private router: Router) {}

  submit() {
    this.error = '';
    const ok = this.auth.register(this.username, this.password);
    if (ok) {
      this.router.navigate(['/dashboard']);
    } else {
      this.error = 'Usuario ya existe';
    }
  }
}
