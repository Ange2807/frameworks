import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  standalone: true,
  selector: 'app-login',
  imports: [CommonModule, FormsModule],
  template: `
    <div class="auth">
      <h3>Iniciar sesión</h3>
      <form (ngSubmit)="submit()">
        <label>Usuario <input [(ngModel)]="username" name="username" required /></label>
        <label>Contraseña <input type="password" [(ngModel)]="password" name="password" required /></label>
        <button type="submit">Entrar</button>
      </form>
      <p>¿No tienes cuenta? <a (click)="gotoRegister()">Regístrate</a></p>
      <p class="error" *ngIf="error">{{ error }}</p>
    </div>
  `,
  styles: [
    `
    .auth{max-width:420px;margin:60px auto;padding:16px;border-radius:8px}
    label{display:block;margin:8px 0}
    .error{color:#b00}
  `,
  ],
})
export class Login {
  username = '';
  password = '';
  error = '';

  constructor(private auth: AuthService, private router: Router) {}

  submit() {
    this.error = '';
    if (this.auth.login(this.username, this.password)) {
      this.router.navigate(['/dashboard']);
    } else {
      this.error = 'Credenciales incorrectas';
    }
  }

  gotoRegister() {
    this.router.navigate(['/register']);
  }
}
