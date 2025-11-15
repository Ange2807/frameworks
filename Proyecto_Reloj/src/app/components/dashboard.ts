import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ClockVisualizer } from './clock-visualizer';
import { TimeService } from '../services/time.service';
import { AuthService } from '../services/auth.service';

@Component({
  standalone: true,
  selector: 'app-dashboard',
  imports: [CommonModule, FormsModule, ClockVisualizer],
  template: `
    <div class="dashboard">
      <header>
        <h2>Visualizadores de Tiempo</h2>
        <div class="user">Usuario: {{ auth.currentUser()?.username || '—' }}
          <button (click)="logout()" *ngIf="auth.isAuthenticated()">Cerrar sesión</button>
        </div>
      </header>

      <section class="controls">
        <label>Visualizador:
          <select [(ngModel)]="selected">
            <option *ngFor="let v of visualizers" [value]="v.id">{{ v.name }}</option>
          </select>
        </label>

        <label>Offset (segundos): {{ offset }}
          <input type="range" min="-86400" max="86400" [(ngModel)]="offset" (change)="applyOffset()" />
        </label>

        <button (click)="toggle()">{{ paused ? 'Play' : 'Pausa' }}</button>
      </section>

      <section class="viewer">
        <clock-visualizer [type]="selected"></clock-visualizer>
      </section>
    </div>
  `,
  styles: [
    `
    .dashboard{max-width:900px;margin:auto;padding:16px}
    header{display:flex;justify-content:space-between;align-items:center}
    .controls{display:flex;gap:12px;align-items:center;margin:12px 0}
    .viewer{display:flex;justify-content:center;padding:16px}
  `,
  ],
})
export class Dashboard {
  visualizers = [
    { id: 'digital', name: 'Digital clásico' },
    { id: 'analog', name: 'Analógico (manecillas)' },
    { id: 'binary', name: 'Binario H/M/S' },
    { id: 'bars', name: 'Barras H/M/S' },
    { id: 'rings', name: 'Anillos de color' },
    { id: 'text', name: 'Texto completo' },
    { id: 'segments', name: 'Segmentos (monospace)' },
    { id: 'color', name: 'Color por hora' },
    { id: 'pie', name: 'Pie de segundos' },
    { id: 'digital', name: 'Digital grande (alternate)' },
    { id: 'analog', name: 'Analógico pequeño' },
  ];

  selected = 'digital';
  offset = 0;
  paused = false;

  constructor(public time: TimeService, public auth: AuthService, private router: Router) {
    if (!this.auth.isAuthenticated()) {
      this.router.navigate(['/login']);
    }
    this.offset = this.time.offsetSeconds();
    this.paused = this.time.paused();
  }

  applyOffset() {
    this.time.setOffsetSeconds(Number(this.offset));
  }

  toggle() {
    this.time.togglePaused();
    this.paused = this.time.paused();
  }

  logout() {
    this.auth.logout();
  }
}
