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
        <button type="submit" class="btn btn-primary">Entrar</button>
      </form>
      <p>¿No tienes cuenta? <a (click)="gotoRegister()">Regístrate</a></p>
      <p class="error" *ngIf="error">{{ error }}</p>
    </div>
  `,
  styles: [
    `
    .auth{max-width:460px;margin:48px auto;padding:20px;border-radius:12px;background:linear-gradient(180deg,rgba(255,255,255,0.02),transparent);border:1px solid rgba(255,255,255,0.03);box-shadow:0 18px 40px rgba(0,0,0,0.6)}
    label{display:block;margin:6px 0;color:var(--muted);font-weight:600}
    input{width:100%;padding:10px;border-radius:10px;border:1px solid rgba(255,255,255,0.04);background:transparent;color:var(--text)}
    button{margin-top:6px}
    .error{color:#ff6b6b;margin-top:8px}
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
